export interface KeyEquation {
  label: string;
  expression: string;
  meaning: string;
}

export interface SlideTranscription {
  filePath: string;
  courseCode: string;
  originalFileName: string;
  title: string;
  topic: string;
  slideType: 'handwritten_note' | 'typed_slide' | 'timetable' | 'diagram' | 'portal_screenshot';
  isHandwritten: boolean;
  markdown: string;
  keyEquations: KeyEquation[];
  updatedAt: string;
  model: string;
}

export type TranscriptionMap = Record<string, SlideTranscription>;

const CACHE_KEY = 'jimskay_slide_transcriptions_v1';

let memoryCache: TranscriptionMap | null = null;
let inflightFetch: Promise<TranscriptionMap> | null = null;

function readLocalCache(): TranscriptionMap {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as TranscriptionMap;
  } catch {
    return {};
  }
}

function writeLocalCache(map: TranscriptionMap): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export async function fetchSlideTranscriptions(force = false): Promise<TranscriptionMap> {
  if (!force && memoryCache) return memoryCache;
  if (!force && inflightFetch) return inflightFetch;

  inflightFetch = (async () => {
    try {
      try {
        const resp = await fetch('/api/transcriptions', { headers: { Accept: 'application/json' } });
        const contentType = resp.headers.get('content-type') || '';
        if (resp.ok && contentType.includes('application/json')) {
          const data = (await resp.json()) as { transcriptions?: TranscriptionMap };
          const map = data.transcriptions || {};
          memoryCache = map;
          writeLocalCache(map);
          return map;
        }
      } catch {
        // fall through to static manifest
      }

      try {
        const staticResp = await fetch('/slide-transcriptions.json', {
          headers: { Accept: 'application/json' },
        });
        const contentType = staticResp.headers.get('content-type') || '';
        if (staticResp.ok && contentType.includes('application/json')) {
          const data = (await staticResp.json()) as { transcriptions?: TranscriptionMap };
          const map = { ...(data.transcriptions || {}), ...readLocalCache() };
          memoryCache = map;
          return map;
        }
      } catch {
        // fall through to localStorage cache
      }

      const fallback = readLocalCache();
      memoryCache = fallback;
      return fallback;
    } finally {
      inflightFetch = null;
    }
  })();

  return inflightFetch;
}

export async function convertSlideToTypeset(params: {
  filePath: string;
  courseCode?: string;
  titleHint?: string;
  imageBase64?: string;
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp';
  force?: boolean;
  idToken: string;
}): Promise<SlideTranscription> {
  const resp = await fetch('/api/transcriptions/convert', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${params.idToken}`,
    },
    body: JSON.stringify({
      filePath: params.filePath,
      courseCode: params.courseCode,
      titleHint: params.titleHint,
      imageBase64: params.imageBase64,
      mimeType: params.mimeType,
      force: params.force,
    }),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    transcription?: SlideTranscription;
    error?: string;
  };
  if (!resp.ok || !data.transcription) {
    throw new Error(data.error || 'Could not convert this slide right now.');
  }
  const next: TranscriptionMap = { ...(memoryCache || readLocalCache()), [params.filePath]: data.transcription };
  memoryCache = next;
  writeLocalCache(next);
  return data.transcription;
}
