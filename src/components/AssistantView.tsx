import { useEffect, useRef, useState } from 'react';
import { Send, Square, AlertCircle } from 'lucide-react';
import { MathRichNotes, MathText } from './MathText';
import type { Course } from '../types/academic';

interface AssistantViewProps {
  courses: Course[];
  isSignedIn: boolean;
  getIdToken: () => Promise<string | null>;
  onSignInPrompt: () => void;
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  notice?: string;
  streaming?: boolean;
}

export function AssistantView({ courses, isSignedIn, getIdToken, onSignInPrompt }: AssistantViewProps) {
  const [courseId, setCourseId] = useState(courses[0]?.id || 'mth-101');
  const [topicTitle, setTopicTitle] = useState('');
  const [mode, setMode] = useState<'explain_simple' | 'explain_advanced' | 'worked_solution' | 'summarize' | 'study_plan'>('explain_simple');
  const [excerpt, setExcerpt] = useState('');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatItem[]>([]);

  const abortRef = useRef<AbortController | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pendingRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (pendingRafRef.current !== null) cancelAnimationFrame(pendingRafRef.current);
    };
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const handleStop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setMessages((prev) =>
      prev.map((m) => (m.streaming ? { ...m, streaming: false } : m))
    );
  };

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    if (!isSignedIn) {
      onSignInPrompt();
      return;
    }
    const token = await getIdToken();
    if (!token) return;

    const userPrompt = input.trim();
    const course = courses.find((c) => c.id === courseId);
    const userMsgId = `u-${Date.now()}`;
    const assistantMsgId = `a-${Date.now() + 1}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', text: userPrompt },
      { id: assistantMsgId, role: 'assistant', text: '', streaming: true },
    ]);
    setInput('');
    setLoading(true);
    setError(null);

    const controller = new AbortController();
    abortRef.current = controller;

    let accumulatedText = '';
    let finalNotice: string | undefined;

    const flushMessage = (streaming: boolean, notice?: string) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? { ...m, text: accumulatedText, streaming, ...(notice ? { notice } : {}) }
            : m
        )
      );
    };

    const scheduleFlush = () => {
      if (pendingRafRef.current !== null) return;
      pendingRafRef.current = requestAnimationFrame(() => {
        pendingRafRef.current = null;
        flushMessage(true);
      });
    };

    try {
      const resp = await fetch('/api/assistant/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question: userPrompt,
          courseCode: course?.code,
          courseTitle: course?.title,
          topicTitle: topicTitle.trim() || undefined,
          materialContext: excerpt.trim() || undefined,
          mode,
          stream: true,
        }),
        signal: controller.signal,
      });

      const contentType = resp.headers.get('content-type') || '';

      if (!resp.ok) {
        const errData = contentType.includes('application/json')
          ? await resp.json().catch(() => null)
          : null;
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
        if (errData?.error) {
          setError(errData.error);
        } else if (resp.status === 502 || resp.status === 504) {
          setError(
            `Study Assistant request timed out or failed on the server (${resp.status}). Try a shorter question or check Netlify Function logs.`
          );
        } else if (resp.status === 404) {
          setError(
            'The /api/assistant/ask backend route was not found on this deployment. Deploy via GitHub (not dist-only drag-and-drop) so Netlify Functions run.'
          );
        } else {
          setError(`Assistant could not respond right now (HTTP ${resp.status}).`);
        }
        return;
      }

      if (contentType.includes('text/event-stream') && resp.body) {
        const reader = resp.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let streamError: string | null = null;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const blocks = buffer.split('\n\n');
          buffer = blocks.pop() ?? '';

          for (const block of blocks) {
            if (!block.trim()) continue;
            let eventName = 'message';
            let dataLine = '';
            for (const line of block.split('\n')) {
              if (line.startsWith('event:')) {
                eventName = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                dataLine += line.slice(5).trim();
              }
            }
            if (!dataLine) continue;
            try {
              const payload = JSON.parse(dataLine) as { text?: string; notice?: string; error?: string };
              if (eventName === 'delta' && payload.text) {
                accumulatedText += payload.text;
                scheduleFlush();
              } else if (eventName === 'done') {
                finalNotice = payload.notice;
              } else if (eventName === 'error') {
                streamError = payload.error || 'Assistant could not complete the response.';
              }
            } catch {
              // Ignore malformed SSE chunk
            }
          }
        }

        if (pendingRafRef.current !== null) {
          cancelAnimationFrame(pendingRafRef.current);
          pendingRafRef.current = null;
        }

        if (streamError && !accumulatedText) {
          setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
          setError(streamError);
          return;
        }
        if (streamError) {
          setError(streamError);
        }
        flushMessage(false, finalNotice);
      } else if (contentType.includes('application/json')) {
        const data = await resp.json();
        accumulatedText = data.answer || '';
        flushMessage(false, data.notice);
      } else {
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
        setError(
          'The server returned a webpage instead of an API response. Make sure Netlify Functions are deployed (connect GitHub instead of uploading only dist/).'
        );
      }
    } catch (err) {
      if (pendingRafRef.current !== null) {
        cancelAnimationFrame(pendingRafRef.current);
        pendingRafRef.current = null;
      }
      if (err instanceof DOMException && err.name === 'AbortError') {
        if (!accumulatedText) {
          setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
        } else {
          flushMessage(false);
        }
        return;
      }
      if (!accumulatedText) {
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
      } else {
        flushMessage(false);
      }
      setError('Network error reaching the Academic Assistant.');
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Academic Study Assistant
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Optional tutoring helper for simplifying concepts, walking through worked steps, summarizing notes, and building study plans. Responses are distinct from official lecturer content.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Study Context</h2>
          <div>
            <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Course</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3 py-2 text-xs text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Topic Focus (optional)</label>
            <input
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              placeholder="e.g. Projectile Motion"
              className="w-full px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Response Style</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as typeof mode)}
              className="w-full px-3 py-2 text-xs text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            >
              <option value="explain_simple">Explain simply</option>
              <option value="explain_advanced">Rigorous / advanced explanation</option>
              <option value="worked_solution">Step-by-step worked solution</option>
              <option value="summarize">Summarize key points</option>
              <option value="study_plan">Create a revision plan</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Course Note Excerpt (optional)</label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={4}
              placeholder="Paste authorized lecture note text to ground the answer..."
              className="w-full px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col min-h-[460px]">
          <div ref={scrollContainerRef} className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[520px]">
            {messages.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Ask a concept question or paste a problem
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Example: "Walk me through solving a three-set Venn diagram problem step by step" or "Why is vertical velocity zero at peak projectile height?"
                </p>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`p-4 rounded-xl text-sm leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 ml-8'
                      : 'bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 mr-4'
                  }`}
                >
                  <div className="text-xs font-mono text-slate-400 mb-1">
                    {m.role === 'user' ? 'You' : 'Study Assistant'}
                  </div>
                  {m.role === 'assistant' ? (
                    m.text ? (
                      <>
                        <MathRichNotes text={m.text} />
                        {m.streaming && (
                          <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-amber-500 animate-pulse rounded-sm" />
                        )}
                      </>
                    ) : (
                      <div className="text-xs text-slate-500 animate-pulse">Drafting response...</div>
                    )
                  ) : (
                    <MathText text={m.text} />
                  )}
                  {m.notice && (
                    <div className="text-xs text-amber-700 dark:text-amber-400 mt-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                      {m.notice}
                    </div>
                  )}
                </div>
              ))
            )}
            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => void handleAsk(e)}
            className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isSignedIn ? 'Ask your academic question...' : 'Sign in to use the Study Assistant...'}
              className="flex-1 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
            {loading ? (
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg hover:opacity-90 whitespace-nowrap"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
