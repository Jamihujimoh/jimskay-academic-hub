import type { Difficulty, Question } from '../../../types/academic';
import {
  addUniqueQ,
  buildOptions,
  makeCourseMcq,
  makeCourseNum,
  makeCourseTF,
  pick,
  type CourseCtx,
} from '../shared';

// Helper to ensure clean, non-repeating linguistic question pools without noise tags
function pushUntil(
  ctx: CourseCtx,
  target: number,
  make: (k: number) => Question
): Question[] {
  const out: Question[] = [];
  let k = 0;
  while (out.length < target && k < target * 12) {
    addUniqueQ(ctx, out, make(k));
    k++;
  }
  return out;
}

// =========================================================================
// Topic 1: Sound Patterns & Phonetics (Vowels & Consonants)
// =========================================================================
const VOWEL_CONTRASTS: Array<{
  word: string;
  target: string;
  ipa: string;
  same: string;
  diff: string[];
  rule: string;
  diffLvl: Difficulty;
}> = [
  { word: 'seat', target: 'ea', ipa: '/iː/', same: 'key', diff: ['sit', 'set', 'said'], rule: 'Long high front vowel /iː/ as in *seat*, *key*, *machine*.', diffLvl: 'beginner' },
  { word: 'ship', target: 'i', ipa: '/ɪ/', same: 'women', diff: ['sheep', 'cheap', 'scene'], rule: 'Short lax front vowel /ɪ/ as in *ship*, *women*, *busy*.', diffLvl: 'intermediate' },
  { word: 'bird', target: 'ir', ipa: '/ɜː/', same: 'colonel', diff: ['beard', 'bard', 'bored'], rule: 'Long central vowel /ɜː/ as in *bird*, *learn*, *colonel*.', diffLvl: 'advanced' },
  { word: 'heart', target: 'ea', ipa: '/ɑː/', same: 'clerk', diff: ['heard', 'hurt', 'hat'], rule: 'Long open back vowel /ɑː/ (BrE) in *heart*, *clerk*, *palm*.', diffLvl: 'intermediate' },
  { word: 'pool', target: 'oo', ipa: '/uː/', same: 'tomb', diff: ['pull', 'wool', 'book'], rule: 'Long rounded back vowel /uː/ as in *pool*, *tomb*, *blue*.', diffLvl: 'intermediate' },
  { word: 'foot', target: 'oo', ipa: '/ʊ/', same: 'could', diff: ['food', 'mood', 'rude'], rule: 'Short rounded back vowel /ʊ/ as in *foot*, *could*, *put*.', diffLvl: 'beginner' },
  { word: 'cup', target: 'u', ipa: '/ʌ/', same: 'flood', diff: ['cap', 'cop', 'coup'], rule: 'Central open-mid vowel /ʌ/ as in *cup*, *flood*, *blood*.', diffLvl: 'intermediate' },
  { word: 'caught', target: 'au', ipa: '/ɔː/', same: 'board', diff: ['cot', 'cut', 'coat'], rule: 'Long rounded back vowel /ɔː/ as in *caught*, *board*, *law*.', diffLvl: 'beginner' },
  { word: 'head', target: 'ea', ipa: '/e/', same: 'buried', diff: ['bead', 'beard', 'healed'], rule: 'Short mid front vowel /e/ as in *head*, *buried*, *leopard*.', diffLvl: 'advanced' },
  { word: 'about', target: 'a', ipa: '/ə/', same: 'pilot', diff: ['apple', 'arm', 'ate'], rule: 'Unstressed schwa /ə/ occurs in weak syllables such as *about* and *pilot*.', diffLvl: 'intermediate' },
  { word: 'gate', target: 'a', ipa: '/eɪ/', same: 'steak', diff: ['get', 'cat', 'cart'], rule: 'Closing diphthong /eɪ/ as in *gate*, *steak*, *great*.', diffLvl: 'advanced' },
  { word: 'boy', target: 'oy', ipa: '/ɔɪ/', same: 'buoy', diff: ['buy', 'bow', 'bay'], rule: 'Closing diphthong /ɔɪ/ as in *boy*, *noise*, *buoy*.', diffLvl: 'intermediate' },
  { word: 'go', target: 'o', ipa: '/əʊ/', same: 'sew', diff: ['got', 'do', 'saw'], rule: 'Diphthong /əʊ/ as in *go*, *sew*, *though*.', diffLvl: 'advanced' },
  { word: 'house', target: 'ou', ipa: '/aʊ/', same: 'bough', diff: ['horse', 'cough', 'rough'], rule: 'Diphthong /aʊ/ as in *house*, *bough*, *plough*.', diffLvl: 'advanced' },
  { word: 'near', target: 'ear', ipa: '/ɪə/', same: 'weird', diff: ['wear', 'bear', 'pear'], rule: 'Centring diphthong /ɪə/ as in *near*, *weird*, *fierce*.', diffLvl: 'advanced' },
  { word: 'care', target: 'are', ipa: '/eə/', same: 'heir', diff: ['here', 'ear', 'beer'], rule: 'Centring diphthong /eə/ as in *care*, *heir*, *wear*.', diffLvl: 'advanced' },
  { word: 'tour', target: 'our', ipa: '/ʊə/', same: 'moor', diff: ['more', 'door', 'four'], rule: 'Centring diphthong /ʊə/ as in *tour*, *moor*, *cure*.', diffLvl: 'expert' },
  { word: 'back', target: 'a', ipa: '/æ/', same: 'plait', diff: ['bake', 'bark', 'buck'], rule: 'Open front vowel /æ/ as in *back*, *cat*, *plait*.', diffLvl: 'expert' },
  { word: 'cot', target: 'o', ipa: '/ɒ/', same: 'cough', diff: ['coat', 'caught', 'cut'], rule: 'Short open back rounded vowel /ɒ/ (BrE) as in *cot*, *cough*, *was*.', diffLvl: 'intermediate' },
  { word: 'time', target: 'i', ipa: '/aɪ/', same: 'height', diff: ['team', 'weight', 'eight'], rule: 'Diphthong /aɪ/ as in *time*, *height*, *aisle*.', diffLvl: 'intermediate' },
];

const CONSONANT_DATA: Array<{
  word: string;
  letters: string;
  ipa: string;
  same: string;
  diff: string[];
  manner: string;
  voicing: 'voiced' | 'voiceless';
  place: string;
}> = [
  { word: 'thin', letters: 'th', ipa: '/θ/', same: 'author', diff: ['this', 'mother', 'thyme'], manner: 'fricative', voicing: 'voiceless', place: 'dental' },
  { word: 'then', letters: 'th', ipa: '/ð/', same: 'breathe', diff: ['breath', 'maths', 'thumb'], manner: 'fricative', voicing: 'voiced', place: 'dental' },
  { word: 'measure', letters: 's', ipa: '/ʒ/', same: 'genre', diff: ['pressure', 'mission', 'sugar'], manner: 'fricative', voicing: 'voiced', place: 'palato-alveolar' },
  { word: 'chef', letters: 'ch', ipa: '/ʃ/', same: 'machine', diff: ['chair', 'cheap', 'choir'], manner: 'fricative', voicing: 'voiceless', place: 'palato-alveolar' },
  { word: 'judge', letters: 'j', ipa: '/dʒ/', same: 'soldier', diff: ['young', 'church', 'azure'], manner: 'affricate', voicing: 'voiced', place: 'palato-alveolar' },
  { word: 'church', letters: 'ch', ipa: '/tʃ/', same: 'nature', diff: ['machine', 'chemist', 'charade'], manner: 'affricate', voicing: 'voiceless', place: 'palato-alveolar' },
  { word: 'sing', letters: 'ng', ipa: '/ŋ/', same: 'anchor', diff: ['finger', 'danger', 'plunge'], manner: 'nasal', voicing: 'voiced', place: 'velar' },
  { word: 'cough', letters: 'gh', ipa: '/f/', same: 'physics', diff: ['ghost', 'though', 'high'], manner: 'fricative', voicing: 'voiceless', place: 'labio-dental' },
  { word: 'van', letters: 'v', ipa: '/v/', same: 'of', diff: ['off', 'phone', 'staff'], manner: 'fricative', voicing: 'voiced', place: 'labio-dental' },
  { word: 'zoo', letters: 'z', ipa: '/z/', same: 'dogs', diff: ['cats', 'bus', 'rice'], manner: 'fricative', voicing: 'voiced', place: 'alveolar' },
  { word: 'yes', letters: 'y', ipa: '/j/', same: 'union', diff: ['jump', 'jam', 'edge'], manner: 'approximant', voicing: 'voiced', place: 'palatal' },
  { word: 'water', letters: 'w', ipa: '/w/', same: 'choir', diff: ['write', 'sword', 'who'], manner: 'approximant', voicing: 'voiced', place: 'bilabial/velar' },
  { word: 'choir', letters: 'ch', ipa: '/k/', same: 'clique', diff: ['chair', 'chef', 'chase'], manner: 'plosive', voicing: 'voiceless', place: 'velar' },
  { word: 'bag', letters: 'g', ipa: '/g/', same: 'ghost', diff: ['gem', 'gin', 'giant'], manner: 'plosive', voicing: 'voiced', place: 'velar' },
  { word: 'time', letters: 't', ipa: '/t/', same: 'worked', diff: ['played', 'castle', 'listen'], manner: 'plosive', voicing: 'voiceless', place: 'alveolar' },
  { word: 'door', letters: 'd', ipa: '/d/', same: 'judged', diff: ['jumped', 'pushed', 'washed'], manner: 'plosive', voicing: 'voiced', place: 'alveolar' },
  { word: 'pen', letters: 'p', ipa: '/p/', same: 'hiccough', diff: ['phone', 'psalm', 'cupboard'], manner: 'plosive', voicing: 'voiceless', place: 'bilabial' },
  { word: 'ball', letters: 'b', ipa: '/b/', same: 'ribbon', diff: ['comb', 'debt', 'subtle'], manner: 'plosive', voicing: 'voiced', place: 'bilabial' },
];

const SILENT_LETTER_WORDS: Array<{ word: string; silent: string; note: string }> = [
  { word: 'subtle', silent: 'b', note: 'The letter **b** before **t** is silent in *subtle*, *debt*, and *doubt*.' },
  { word: 'debt', silent: 'b', note: 'Historically inserted from Latin *debitum*, the **b** is never pronounced.' },
  { word: 'castle', silent: 't', note: 'The medial **t** is silent in *castle*, *listen*, *whistle*, and *fasten*.' },
  { word: 'knight', silent: 'k', note: 'Initial **k** before **n** is always silent in modern English.' },
  { word: 'pneumonia', silent: 'p', note: 'Initial **p** before **n**, **s**, or **t** is silent in Greek loanwords.' },
  { word: 'receipt', silent: 'p', note: 'The letter **p** in *receipt* is silent, unlike in *reception*.' },
  { word: 'psalm', silent: 'p', note: 'Initial **ps** is pronounced simply /s/ (*psalm*, *psychology*).' },
  { word: 'sword', silent: 'w', note: 'The **w** in *sword*, *answer*, and *two* is unpronounced.' },
  { word: 'honest', silent: 'h', note: 'Initial **h** is silent in *honest*, *hour*, *heir*, and *honour*.' },
  { word: 'gnaw', silent: 'g', note: 'Initial **g** before **n** is silent (*gnaw*, *gnat*, *gnu*).' },
  { word: 'island', silent: 's', note: 'The **s** in *island*, *aisle*, and *debris* is silent.' },
  { word: 'colonel', silent: 'l (first)', note: '*Colonel* is pronounced /ˈkɜːnəl/, with the first **l** silent.' },
  { word: 'plumber', silent: 'b', note: 'Final **b** after **m** stays silent even when *-er* is added (*plumber*, *climbing*).' },
  { word: 'rendezvous', silent: 'z and s', note: 'Borrowed from French, both **z** and final **s** are silent.' },
  { word: 'ballet', silent: 't', note: 'French loanwords ending in *-et* typically drop the final **t**.' },
  { word: 'cupboard', silent: 'p', note: 'The **p** assimilates away in speech: /ˈkʌbəd/.' },
  { word: 'Wednesday', silent: 'd (first)', note: 'Standard pronunciation is /ˈwenzdeɪ/, omitting the first **d**.' },
  { word: 'salmon', silent: 'l', note: 'The **l** in *salmon*, *palm*, *calm*, and *half* is silent.' },
  { word: 'wrist', silent: 'w', note: 'Initial **w** before **r** is always silent (*wrist*, *write*, *wrong*).' },
  { word: 'pharaoh', silent: 'h (final)', note: 'Final **h** after a vowel is silent (*pharaoh*, *oh*).' },
  { word: 'indict', silent: 'c', note: '*Indict* is pronounced /ɪnˈdaɪt/, with the **c** silent.' },
  { word: 'corps', silent: 'ps', note: 'Military *corps* is pronounced /kɔː/ (silent **p** and **s**).' },
];

const PHONETIC_FRAMES = [
  'In Received Pronunciation (BrE)',
  'According to standard English phonology',
  'For accurate academic diction',
  'In university oral English',
  'When transcribing in IPA',
];

export function buildTopic01Phonetics(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 5;
    if (mode === 0) {
      const v = pick(VOWEL_CONTRASTS, k);
      const qIdx = Math.floor(k / VOWEL_CONTRASTS.length);
      const frame = pick(PHONETIC_FRAMES, qIdx);
      const opts = buildOptions(v.same, v.diff, ctx.rng);
      const stems = [
        `Which word contains the **same vowel sound** as **${v.target}** in *${v.word}* (${v.ipa})?`,
        `${frame}, which option matches the vowel quality of *${v.word}* (${v.ipa})?`,
        `Select the word whose underlined vowel shares the sound ${v.ipa} found in **${v.word}**.`,
        `Identify the exact phonetic vowel match for **${v.word}** (**${v.target}** = ${v.ipa}).`,
        `Among these four choices, which shares the vowel sound heard in **${v.word}**?`,
      ];
      return makeCourseMcq(ctx, {
        subtopic: 'Vowel Sounds & Diphthongs',
        difficulty: v.diffLvl,
        stem: pick(stems, qIdx),
        options: opts,
        correctAnswer: v.same,
        explanation: v.rule,
      });
    }
    if (mode === 1) {
      const c = pick(CONSONANT_DATA, k);
      const qIdx = Math.floor(k / CONSONANT_DATA.length);
      const opts = buildOptions(c.same, c.diff, ctx.rng);
      const stems = [
        `Which word contains the **same consonant sound** as **${c.letters}** in *${c.word}* (${c.ipa})?`,
        `Select the option that shares the consonant phoneme ${c.ipa} heard in **${c.word}**.`,
        `Identify the word reproducing the ${c.voicing} ${c.place} sound ${c.ipa} in *${c.word}*.`,
        `Which choice mirrors the pronunciation of **${c.letters}** in the word **${c.word}**?`,
        `In standard English speech, which word features the consonant sound ${c.ipa} from *${c.word}*?`,
      ];
      return makeCourseMcq(ctx, {
        subtopic: 'Consonant Phonemes',
        difficulty: qIdx % 2 === 0 ? 'intermediate' : 'advanced',
        stem: pick(stems, qIdx),
        options: opts,
        correctAnswer: c.same,
        explanation: `The sound ${c.ipa} is a **${c.voicing} ${c.place} ${c.manner}** found in both *${c.word}* and *${c.same}*.`,
      });
    }
    if (mode === 2) {
      const s = pick(SILENT_LETTER_WORDS, k);
      const qIdx = Math.floor(k / SILENT_LETTER_WORDS.length);
      const allLetters = ['b', 'c', 'd (first)', 'g', 'h', 'h (final)', 'k', 'l', 'l (first)', 'p', 'ps', 's', 't', 'w', 'z and s'];
      const distractors = allLetters.filter((x) => x !== s.silent && s.word.toLowerCase().includes(x[0])).concat(allLetters.filter((x) => x !== s.silent)).slice(0, 3);
      const opts = buildOptions(s.silent, distractors, ctx.rng);
      const stems = [
        `Which letter(s) remain **silent** in the standard pronunciation of *${s.word}*?`,
        `In careful English diction, which orthographic letter in **${s.word}** is NOT pronounced?`,
        `Identify the silent consonant letter(s) in the word **${s.word}**.`,
        `When speaking *${s.word}* aloud, which letter should be omitted?`,
      ];
      return makeCourseMcq(ctx, {
        subtopic: 'Silent Letters',
        difficulty: 'intermediate',
        stem: pick(stems, qIdx),
        options: opts,
        correctAnswer: s.silent,
        explanation: s.note,
      });
    }
    if (mode === 3) {
      const c = pick(CONSONANT_DATA, k);
      const askVoicing = Math.floor(k / CONSONANT_DATA.length) % 2 === 0;
      if (askVoicing) {
        const correct = `${c.voicing} ${c.place} ${c.manner}`;
        const otherVoice = c.voicing === 'voiced' ? 'voiceless' : 'voiced';
        const d1 = `${otherVoice} ${c.place} ${c.manner}`;
        const d2 = `${c.voicing} ${c.place === 'alveolar' ? 'bilabial' : 'alveolar'} ${c.manner}`;
        const d3 = `${otherVoice} ${c.place === 'velar' ? 'dental' : 'velar'} ${c.manner === 'plosive' ? 'fricative' : 'plosive'}`;
        return makeCourseMcq(ctx, {
          subtopic: 'Articulatory Classification',
          difficulty: 'advanced',
          stem: `How is the consonant phoneme **${c.ipa}** (as in *${c.word}*) classified phonetically by voicing, place, and manner?`,
          options: buildOptions(correct, [d1, d2, d3], ctx.rng),
          correctAnswer: correct,
          explanation: `During **${c.ipa}**, the vocal cords are **${c.voicing}**, articulation occurs at the **${c.place}** region, and airflow forms a **${c.manner}**.`,
        });
      }
      const claimed = Math.floor(k / (CONSONANT_DATA.length * 2)) % 2 === 0 ? 'voiced' : 'voiceless';
      return makeCourseTF(ctx, {
        subtopic: 'Voicing Contrast',
        difficulty: 'intermediate',
        stem: `The consonant phoneme **${c.ipa}** heard in *${c.word}* is a **${claimed}** sound.`,
        isTrue: c.voicing === claimed,
        explanation: `${c.ipa} is a **${c.voicing}** ${c.place} ${c.manner}; ${c.voicing === 'voiced' ? 'the vocal folds vibrate' : 'the vocal folds remain apart without vibrating'}.`,
      });
    }
    // mode 4: plural / -ed morpheme pronunciation
    const edWords: Array<{ word: string; sound: '/t/' | '/d/' | '/ɪd/'; end: string }> = [
      { word: 'worked', sound: '/t/', end: 'voiceless /k/' },
      { word: 'laughed', sound: '/t/', end: 'voiceless /f/' },
      { word: 'washed', sound: '/t/', end: 'voiceless /ʃ/' },
      { word: 'watched', sound: '/t/', end: 'voiceless /tʃ/' },
      { word: 'missed', sound: '/t/', end: 'voiceless /s/' },
      { word: 'stopped', sound: '/t/', end: 'voiceless /p/' },
      { word: 'played', sound: '/d/', end: 'vowel /eɪ/' },
      { word: 'robbed', sound: '/d/', end: 'voiced /b/' },
      { word: 'begged', sound: '/d/', end: 'voiced /g/' },
      { word: 'judged', sound: '/d/', end: 'voiced /dʒ/' },
      { word: 'cleaned', sound: '/d/', end: 'voiced /n/' },
      { word: 'called', sound: '/d/', end: 'voiced /l/' },
      { word: 'wanted', sound: '/ɪd/', end: 'alveolar /t/' },
      { word: 'decided', sound: '/ɪd/', end: 'alveolar /d/' },
      { word: 'added', sound: '/ɪd/', end: 'alveolar /d/' },
      { word: 'invited', sound: '/ɪd/', end: 'alveolar /t/' },
      { word: 'hunted', sound: '/ɪd/', end: 'alveolar /t/' },
      { word: 'mended', sound: '/ɪd/', end: 'alveolar /d/' },
    ];
    const ew = pick(edWords, k);
    const qIdx = Math.floor(k / edWords.length);
    const verbs = ['In connected speech', 'During an oral presentation', 'When reading aloud', 'In formal pronunciation', 'According to morphophonemic rules', 'For accurate spoken English', 'In BrE phonology'];
    const opts = buildOptions(ew.sound, ['/t/', '/d/', '/ɪd/', '/əd/'].filter((x) => x !== ew.sound), ctx.rng);
    return makeCourseMcq(ctx, {
      subtopic: 'Past-Tense -ed Realization',
      difficulty: 'intermediate',
      stem: `${pick(verbs, qIdx)}, how is the **-ed** inflection pronounced in the word *${ew.word}*?`,
      options: opts,
      correctAnswer: ew.sound,
      explanation: `Because the base ends in **${ew.end}**, the regular past marker *-ed* is realized as **${ew.sound}**.`,
    });
  });
}

// =========================================================================
// Topic 2: Syllable Structure, Word Stress & Intonation
// =========================================================================
const STRESS_WORDS: Array<{ word: string; syllables: number; stressIdx: number; display: string; rule: string }> = [
  { word: 'examination', syllables: 5, stressIdx: 4, display: 'ex-am-i-NA-tion', rule: 'Words ending in *-tion* take primary stress on the penultimate syllable (just before *-tion*).' },
  { word: 'photography', syllables: 4, stressIdx: 2, display: 'pho-TOG-ra-phy', rule: 'Words ending in *-graphy* place primary stress on the third syllable from the end.' },
  { word: 'economic', syllables: 4, stressIdx: 3, display: 'e-co-NOM-ic', rule: 'Words ending in *-ic* take primary stress on the syllable immediately preceding *-ic*.' },
  { word: 'democracy', syllables: 4, stressIdx: 2, display: 'de-MOC-ra-cy', rule: 'Words ending in *-cracy* stress the antepenultimate syllable.' },
  { word: 'academic', syllables: 4, stressIdx: 3, display: 'a-ca-DEM-ic', rule: 'The suffix *-ic* draws primary stress directly to the preceding syllable.' },
  { word: 'engineer', syllables: 3, stressIdx: 3, display: 'en-gi-NEER', rule: 'Words ending in *-eer* carry final-syllable primary stress.' },
  { word: 'refugee', syllables: 3, stressIdx: 3, display: 'ref-u-GEE', rule: 'Words ending in *-ee* usually receive stress on the final syllable.' },
  { word: 'university', syllables: 5, stressIdx: 3, display: 'u-ni-VER-si-ty', rule: 'Words ending in *-ity* take stress on the syllable immediately before *-ity*.' },
  { word: 'electricity', syllables: 5, stressIdx: 3, display: 'e-lec-TRI-ci-ty', rule: 'The *-ity* suffix attracts stress to the preceding syllable (*TRI*).' },
  { word: 'committee', syllables: 3, stressIdx: 2, display: 'com-MIT-tee', rule: '*Committee* is a classic exception to the *-ee* rule, stressed on the middle syllable.' },
  { word: 'opportunity', syllables: 5, stressIdx: 3, display: 'op-por-TU-ni-ty', rule: 'Primary stress falls right before *-ity* (*TU*).' },
  { word: 'development', syllables: 4, stressIdx: 2, display: 'de-VEL-op-ment', rule: 'Neutral suffix *-ment* leaves stress on the root syllable *VEL*.' },
  { word: 'agriculture', syllables: 4, stressIdx: 1, display: 'AG-ri-cul-ture', rule: 'Primary stress sits on the first syllable *AG*.' },
  { word: 'communicate', syllables: 4, stressIdx: 2, display: 'com-MU-ni-cate', rule: 'Four-syllable verbs ending in *-ate* commonly stress the antepenultimate syllable.' },
  { word: 'celebrate', syllables: 3, stressIdx: 1, display: 'CEL-e-brate', rule: 'Three-syllable verbs ending in *-ate* carry initial stress.' },
  { word: 'responsibility', syllables: 6, stressIdx: 4, display: 're-spon-si-BIL-i-ty', rule: 'The *-ity* suffix places primary stress on *BIL*.' },
  { word: 'cigarette', syllables: 3, stressIdx: 3, display: 'cig-a-RETTE', rule: 'Words ending in *-ette* carry primary stress on the final syllable.' },
  { word: 'advantage', syllables: 3, stressIdx: 2, display: 'ad-VAN-tage', rule: 'Primary stress falls on the second syllable *VAN*.' },
  { word: 'advantageous', syllables: 4, stressIdx: 3, display: 'ad-van-TA-geous', rule: 'The *-eous* suffix shifts stress forward onto *TA*.' },
  { word: 'curriculum', syllables: 4, stressIdx: 2, display: 'cur-RIC-u-lum', rule: 'Primary stress sits on the heavy second syllable *RIC*.' },
  { word: 'laboratory', syllables: 5, stressIdx: 2, display: 'la-BOR-a-to-ry', rule: 'In standard BrE, *laboratory* stresses the second syllable *BOR*.' },
  { word: 'necessary', syllables: 4, stressIdx: 1, display: 'NEC-es-sa-ry', rule: 'Primary stress rests clearly on the initial syllable *NEC*.' },
  { word: 'television', syllables: 4, stressIdx: 1, display: 'TEL-e-vi-sion', rule: 'Despite *-sion*, *television* keeps main stress on *TEL* (secondary on *vi*).' },
  { word: 'mathematician', syllables: 5, stressIdx: 4, display: 'math-e-ma-TI-cian', rule: 'Words ending in *-cian* stress the penultimate syllable *TI*.' },
  { word: 'geology', syllables: 4, stressIdx: 2, display: 'ge-OL-o-gy', rule: 'Words ending in *-logy* always stress the syllable directly before *-logy*.' },
];

const NOUN_VERB_SHIFT: Array<{ word: string; noun: string; verb: string }> = [
  { word: 'record', noun: 'REC-ord', verb: 're-CORD' },
  { word: 'export', noun: 'EX-port', verb: 'ex-PORT' },
  { word: 'import', noun: 'IM-port', verb: 'im-PORT' },
  { word: 'permit', noun: 'PER-mit', verb: 'per-MIT' },
  { word: 'present', noun: 'PRES-ent', verb: 'pre-SENT' },
  { word: 'conflict', noun: 'CON-flict', verb: 'con-FLICT' },
  { word: 'object', noun: 'OB-ject', verb: 'ob-JECT' },
  { word: 'project', noun: 'PROJ-ect', verb: 'pro-JECT' },
  { word: 'rebel', noun: 'REB-el', verb: 're-BEL' },
  { word: 'suspect', noun: 'SUS-pect', verb: 'sus-PECT' },
  { word: 'conduct', noun: 'CON-duct', verb: 'con-DUCT' },
  { word: 'contract', noun: 'CON-tract', verb: 'con-TRACT' },
  { word: 'digest', noun: 'DI-gest', verb: 'di-GEST' },
  { word: 'insult', noun: 'IN-sult', verb: 'in-SULT' },
  { word: 'progress', noun: 'PROG-ress', verb: 'pro-GRESS' },
  { word: 'refuse', noun: 'REF-use', verb: 're-FUSE' },
  { word: 'transfer', noun: 'TRANS-fer', verb: 'trans-FER' },
  { word: 'increase', noun: 'IN-crease', verb: 'in-CREASE' },
  { word: 'produce', noun: 'PROD-uce', verb: 'pro-DUCE' },
  { word: 'survey', noun: 'SUR-vey', verb: 'sur-VEY' },
];

const INTONATION_CASES: Array<{ utt: string; tune: string; reason: string }> = [
  { utt: 'Did you complete the laboratory report?', tune: 'Rising tune (↗)', reason: 'Polar (yes/no) questions normally take a rising intonation on the nucleus.' },
  { utt: 'Where did you submit your assignment?', tune: 'Falling tune (↘)', reason: 'Information (WH-) questions typically end on a falling tone.' },
  { utt: 'Please close the seminar room door.', tune: 'Falling tune (↘)', reason: 'Direct commands and imperatives carry a falling tone.' },
  { utt: 'You passed the English examination, didn’t you?', tune: 'Falling tune (↘)', reason: 'A confirmation tag seeking agreement takes a falling tone.' },
  { utt: 'You left the keys inside, didn’t you? (genuinely unsure)', tune: 'Rising tune (↗)', reason: 'A tag question expressing genuine uncertainty rises at the end.' },
  { utt: 'Could you lend me your lecture notes, please?', tune: 'Rising tune (↗)', reason: 'Polite requests take a gentle rising intonation.' },
  { utt: 'I bought pens, pencils, rulers, [and a notebook].', tune: 'Rising tune on non-final items, falling on final', reason: 'Listed items rise to signal continuation and fall on the closing item.' },
  { utt: 'What an extraordinary discovery!', tune: 'Falling tune (↘)', reason: 'Exclamations express finality and strong emotion with a falling tune.' },
  { utt: 'If the bus arrives late, we will take the shuttle.', tune: 'Rise on subordinate clause, fall on main clause', reason: 'Dependent initial clauses signal incompleteness with a rise.' },
  { utt: 'Nigeria gained independence in nineteen sixty.', tune: 'Falling tune (↘)', reason: 'Ordinary declarative statements carry a falling tune.' },
];

export function buildTopic02Stress(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 4;
    if (mode === 0) {
      const w = pick(STRESS_WORDS, k);
      const qIdx = Math.floor(k / STRESS_WORDS.length);
      const parts = w.display.toLowerCase().split('-');
      const distractors = parts
        .map((_, idx) =>
          parts.map((p, j) => (j === idx ? p.toUpperCase() : p)).join('-')
        )
        .filter((d) => d !== w.display);
      if (distractors.length < 3) {
        distractors.push(
          parts.map((p, j) => (j === 0 || j === parts.length - 1 ? p.toUpperCase() : p)).join('-')
        );
      }
      if (distractors.length < 3) {
        distractors.push(parts.map((p) => p.toUpperCase()).join('-'));
      }
      const contexts = [
        `Identify the **correctly stressed** form of the word *${w.word}*.`,
        `Which option places primary word stress on the right syllable of **${w.word}**?`,
        `In standard spoken English, which stress pattern applies to *${w.word}*?`,
        `Select the syllable-capitalized version showing accurate stress for **${w.word}**.`,
        `For clear academic speech, where should main stress fall in *${w.word}*?`,
      ];
      return makeCourseMcq(ctx, {
        subtopic: 'Primary Word Stress',
        difficulty: w.syllables >= 5 ? 'advanced' : 'intermediate',
        stem: pick(contexts, qIdx),
        options: buildOptions(w.display, distractors.slice(0, 3), ctx.rng),
        correctAnswer: w.display,
        explanation: w.rule,
      });
    }
    if (mode === 1) {
      const nv = pick(NOUN_VERB_SHIFT, k);
      const qIdx = Math.floor(k / NOUN_VERB_SHIFT.length);
      const asNoun = qIdx % 2 === 0;
      const sentences = asNoun
        ? [
            `The ministry issued a new *${nv.word}* for the conference.`,
            `Students reviewed the latest *${nv.word}* in class.`,
            `Her written *${nv.word}* impressed the external examiner.`,
            `Keep an official *${nv.word}* of all experimental readings.`,
          ]
        : [
            `The committee voted to *${nv.word}* the revised timetable.`,
            `Engineers must *${nv.word}* the output before Monday.`,
            `Did the department decide to *${nv.word}* the proposal?`,
            `We should *${nv.word}* our findings at the symposium.`,
          ];
      const correct = asNoun ? nv.noun : nv.verb;
      const other = asNoun ? nv.verb : nv.noun;
      return makeCourseMcq(ctx, {
        subtopic: 'Stress Shift (Noun vs Verb)',
        difficulty: 'intermediate',
        stem: `How should **${nv.word}** be stressed in this sentence: *"${pick(sentences, Math.floor(qIdx / 2))}"*?`,
        options: buildOptions(correct, [other, nv.word.toUpperCase(), 'Equal stress on both syllables'], ctx.rng),
        correctAnswer: correct,
        explanation: `Two-syllable homographs shift stress from **first syllable (${nv.noun})** as a noun to **second syllable (${nv.verb})** as a verb.`,
      });
    }
    if (mode === 2) {
      const w = pick(STRESS_WORDS, k + 7);
      const qIdx = Math.floor(k / STRESS_WORDS.length);
      const askSylls = qIdx % 2 === 0;
      if (askSylls) {
        return makeCourseNum(ctx, {
          subtopic: 'Syllable Counting',
          difficulty: 'beginner',
          stem: `How many **syllables** are contained in the word *${w.word}*? (Integer only.)`,
          correctAnswer: String(w.syllables),
          explanation: `*${w.word}* splits into **${w.syllables}** syllables: ${w.display}.`,
        });
      }
      return makeCourseNum(ctx, {
        subtopic: 'Stress Position Index',
        difficulty: 'intermediate',
        stem: `Counting from left to right (1 = first syllable), which syllable number receives **primary stress** in *${w.word}*? (Integer only.)`,
        correctAnswer: String(w.stressIdx),
        explanation: `${w.display} places primary stress on syllable **${w.stressIdx}**. ${w.rule}`,
      });
    }
    const ic = pick(INTONATION_CASES, k);
    const qIdx = Math.floor(k / INTONATION_CASES.length);
    const stems = [
      `Which **intonation pattern** best suits: *"${ic.utt}"*?`,
      `When reading *"${ic.utt}"* naturally in class, which pitch contour is expected?`,
      `Identify the appropriate intonation tune for the utterance: *"${ic.utt}"*.`,
    ];
    const pool = [
      'Rising tune (↗)',
      'Falling tune (↘)',
      'Rise on subordinate clause, fall on main clause',
      'Rising tune on non-final items, falling on final',
      'Flat monotone throughout',
    ];
    return makeCourseMcq(ctx, {
      subtopic: 'Intonation Patterns',
      difficulty: 'intermediate',
      stem: pick(stems, qIdx),
      options: buildOptions(ic.tune, pool.filter((x) => x !== ic.tune).slice(0, 3), ctx.rng),
      correctAnswer: ic.tune,
      explanation: ic.reason,
    });
  });
}

// =========================================================================
// Topic 3: Listening Skills & Note-Taking
// =========================================================================
const LISTENING_CONCEPTS = [
  { sub: 'Hearing vs Listening', d: 'beginner' as Difficulty, stem: 'What distinguishes **active listening** from mere **hearing** in a university lecture?', ans: 'Active listening involves intentional attention, decoding meaning, evaluating evidence, and retaining key points.', dis: ['Listening requires zero brain processing', 'Hearing always produces written lecture notes', 'Active listening occurs only in noisy corridors'], exp: 'Hearing is involuntary physiological reception; listening is a purposeful cognitive skill.' },
  { sub: 'Types of Listening', d: 'intermediate' as Difficulty, stem: 'When students evaluate whether a speaker’s argument relies on weak evidence or hidden bias, they are practising:', ans: 'Critical (evaluative) listening', dis: ['Passive hearing', 'Phonemic mimicry', 'Appreciative background listening'], exp: 'Critical listening tests logic, credibility, and factual support.' },
  { sub: 'Empathic Listening', d: 'intermediate' as Difficulty, stem: 'A student counsellor focusing on understanding a peer’s feelings without interrupting or judging demonstrates:', ans: 'Empathic (therapeutic) listening', dis: ['Selective distraction', 'Competitive debating', 'Dictation copying'], exp: 'Empathic listening prioritizes the speaker’s emotional perspective and rapport.' },
  { sub: 'Cornell Note-Taking', d: 'intermediate' as Difficulty, stem: 'In the **Cornell note-taking system**, what belongs in the narrow **left-hand cue column**?', ans: 'Keywords, study prompts, and potential examination questions for self-testing', dis: ['Verbatim transcripts of jokes', 'Personal shopping lists', 'Unedited bibliography entries'], exp: 'The cue column drives active recall during revision.' },
  { sub: 'Cornell Summary Box', d: 'beginner' as Difficulty, stem: 'In Cornell notes, what should be written in the **bottom summary section** after the lecture?', ans: 'A concise 2–4 sentence synthesis of the page’s central ideas in your own words', dis: ['Full copies of every slide bullet', 'Attendance signatures', 'Random doodles'], exp: 'Summarizing forces deep processing and checks comprehension.' },
  { sub: 'Lecture Signposts', d: 'intermediate' as Difficulty, stem: 'When a lecturer says *"On the contrary, however..."*, what structural signal is being given?', ans: 'A shift to a contrasting point or counter-argument', dis: ['A final farewell closing', 'A verbatim repetition', 'A mathematical citation'], exp: 'Discourse markers like *however* and *nevertheless* signpost contrast.' },
  { sub: 'Barriers to Listening', d: 'intermediate' as Difficulty, stem: 'Ignoring a valuable lecture solely because you dislike the speaker’s accent or attire is an example of:', ans: 'Prejudicial (attitudinal) listening barrier', dis: ['Acoustic reverberation', 'Syntactic ellipsis', 'Effective note mapping'], exp: 'Personal bias blocks objective processing of content.' },
  { sub: 'Semantic Noise', d: 'advanced' as Difficulty, stem: 'A listener becomes confused because the speaker uses dense unexplained jargon like *heuristic homeostasis*. This barrier is:', ans: 'Semantic noise', dis: ['Mechanical feedback', 'Chronological sequencing', 'External traffic noise'], exp: 'Semantic noise arises from unfamiliar vocabulary, ambiguity, or mismatched meanings.' },
  { sub: 'Note-Taking Shorthand', d: 'beginner' as Difficulty, stem: 'Which habit makes university lecture notes **most effective** for later examination revision?', ans: 'Capturing main ideas, relationships, and key examples using consistent abbreviations and spacing', dis: ['Attempting to transcribe every single syllable verbatim', 'Writing wall-to-wall paragraphs with no headings', 'Never reviewing notes until exam morning'], exp: 'Structured synthesis outperforms mindless verbatim transcription.' },
  { sub: 'SQ3R / Listening Prep', d: 'intermediate' as Difficulty, stem: 'Why should students **preview the syllabus topic** before attending a fast-paced lecture?', ans: 'Prior schema lowers cognitive load, helping listeners recognize key terms and anticipate structure', dis: ['So they can skip attending completely', 'To memorize irrelevant jokes in advance', 'To eliminate the need for note-taking'], exp: 'Pre-listening activation dramatically improves retention and focus.' },
  { sub: 'Mind Mapping', d: 'intermediate' as Difficulty, stem: 'Which note-taking format best visualizes **hierarchical branches and cross-topic links** during brainstorming?', ans: 'Mind map (concept/spider diagram)', dis: ['Single continuous sentence', 'Unlabelled sticky pile', 'Alphabetical word list'], exp: 'Radial maps display parent-child ideas and associative links visually.' },
  { sub: 'Outline Method', d: 'beginner' as Difficulty, stem: 'The **Outline method** organizes lecture content using:', ans: 'Indented headings, subheadings, and nested bullet points showing subordination', dis: ['Unbroken narrative essays', 'Random margins without hierarchy', 'Only mathematical symbols'], exp: 'Indentation instantly reveals main topics versus supporting evidence.' },
  { sub: 'Physiological Noise', d: 'intermediate' as Difficulty, stem: 'Attending a morning lecture while severely sleep-deprived or hungry represents a:', ans: 'Physiological listening barrier', dis: ['Syntactic barrier', 'Grammatical concord fault', 'Rhetorical figure'], exp: 'Fatigue, illness, and hunger directly impair working memory and attention.' },
  { sub: 'Psychological Noise', d: 'intermediate' as Difficulty, stem: 'Worrying continuously about an unpaid fee while a lecturer explains clauses illustrates:', ans: 'Psychological (internal mental) noise', dis: ['Acoustic echo', 'External static', 'Phonetic assimilation'], exp: 'Anxiety and preoccupation hijack auditory attention.' },
  { sub: 'Appreciative Listening', d: 'beginner' as Difficulty, stem: 'Listening to a poetry recital or classical symphony primarily for enjoyment is termed:', ans: 'Appreciative listening', dis: ['Forensic listening', 'Critical cross-examination', 'Technical transcription'], exp: 'Appreciative listening focuses on aesthetic pleasure.' },
  { sub: 'Comprehensive Listening', d: 'intermediate' as Difficulty, stem: 'Following step-by-step laboratory safety instructions to understand a procedure relies chiefly on:', ans: 'Comprehensive (informational) listening', dis: ['Empathic counselling', 'Prejudicial filtering', 'Daydreaming'], exp: 'Comprehensive listening aims to grasp accurate meaning and instructions.' },
];

const LISTENING_SIGNPOSTS: Array<{ phrase: string; fn: string }> = [
  { phrase: 'Consequently / Therefore', fn: 'Effect or logical conclusion' },
  { phrase: 'Nevertheless / Nonetheless', fn: 'Concession or contrast' },
  { phrase: 'For instance / Namely', fn: 'Exemplification or illustration' },
  { phrase: 'Furthermore / In addition', fn: 'Adding a supporting point' },
  { phrase: 'To illustrate this principle', fn: 'Providing a concrete example' },
  { phrase: 'In brief / To sum up', fn: 'Summarizing or concluding' },
  { phrase: 'Prior to / Subsequently', fn: 'Chronological sequencing' },
  { phrase: 'Provided that / Unless', fn: 'Expressing a condition' },
  { phrase: 'In other words / That is', fn: 'Clarifying or rephrasing' },
  { phrase: 'Notably / Above all', fn: 'Emphasizing a critical idea' },
  { phrase: 'By the same token / Similarly', fn: 'Drawing a comparison' },
  { phrase: 'Conversely / On the other hand', fn: 'Presenting an opposite viewpoint' },
];

const NOTE_ABBR: Array<{ abbr: string; meaning: string; wrong: string[] }> = [
  { abbr: 'e.g.', meaning: 'for example', wrong: ['that is', 'and so on', 'namely in full'] },
  { abbr: 'i.e.', meaning: 'that is (in other words)', wrong: ['for example', 'compare with', 'see above'] },
  { abbr: 'cf.', meaning: 'compare with', wrong: ['for example', 'therefore', 'footnote missing'] },
  { abbr: 'etc.', meaning: 'and other similar items', wrong: ['in conclusion', 'without exception', 'end of citation'] },
  { abbr: 'N.B.', meaning: 'note well / pay close attention', wrong: ['no bibliography', 'new branch', 'not applicable'] },
  { abbr: 'viz.', meaning: 'namely', wrong: ['versus', 'approximately', 'against'] },
  { abbr: 'w.r.t.', meaning: 'with respect to', wrong: ['write right text', 'without reference to', 'working result total'] },
  { abbr: 'esp.', meaning: 'especially', wrong: ['estimated speed', 'essential paragraph', 'example section'] },
  { abbr: 'approx.', meaning: 'approximately', wrong: ['approved', 'appropriate', 'appendix'] },
  { abbr: 'vs.', meaning: 'versus (in contrast to)', wrong: ['very similar', 'verify source', 'volume section'] },
];

export function buildTopic03Listening(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 4;
    if (mode === 0) {
      const c = pick(LISTENING_CONCEPTS, k);
      const qIdx = Math.floor(k / LISTENING_CONCEPTS.length);
      const lead = ['During an academic skills lecture', 'In effective university study', 'For first-year undergraduates', 'When preparing for GST 111 exams', 'Inside a crowded lecture theatre', 'While reviewing seminar recordings', 'In scholarly communication', 'As part of study-skills training', 'To maximize retention', 'In formal classroom discourse'];
      return makeCourseMcq(ctx, {
        subtopic: c.sub,
        difficulty: c.d,
        stem: qIdx === 0 ? c.stem : `${pick(lead, qIdx)}: ${c.stem.charAt(0).toLowerCase()}${c.stem.slice(1)}`,
        options: buildOptions(c.ans, c.dis, ctx.rng),
        correctAnswer: c.ans,
        explanation: c.exp,
      });
    }
    if (mode === 1) {
      const sp = pick(LISTENING_SIGNPOSTS, k);
      const qIdx = Math.floor(k / LISTENING_SIGNPOSTS.length);
      const allFns = LISTENING_SIGNPOSTS.map((x) => x.fn).filter((f) => f !== sp.fn);
      const verbs = ['introduces', 'signals', 'marks', 'prepares listeners for', 'alerts note-takers to'];
      return makeCourseMcq(ctx, {
        subtopic: 'Discourse Markers & Signposts',
        difficulty: 'intermediate',
        stem: `During a lecture, the signpost phrase **"${sp.phrase}"** most reliably ${pick(verbs, qIdx)}:`,
        options: buildOptions(sp.fn, [allFns[qIdx % allFns.length], allFns[(qIdx + 3) % allFns.length], allFns[(qIdx + 6) % allFns.length]], ctx.rng),
        correctAnswer: sp.fn,
        explanation: `Recognizing **${sp.phrase}** helps listeners structure notes around **${sp.fn.toLowerCase()}**.`,
      });
    }
    if (mode === 2) {
      const ab = pick(NOTE_ABBR, k);
      const qIdx = Math.floor(k / NOTE_ABBR.length);
      const venues = ['in concise lecture notes', 'in scholarly outlines', 'in reading annotations', 'in academic margins', 'in summary tables', 'in research drafts', 'in seminar handouts'];
      return makeCourseMcq(ctx, {
        subtopic: 'Standard Note-Taking Abbreviations',
        difficulty: 'beginner',
        stem: `What is the accurate meaning of the abbreviation **${ab.abbr}** ${pick(venues, qIdx)}?`,
        options: buildOptions(ab.meaning, ab.wrong, ctx.rng),
        correctAnswer: ab.meaning,
        explanation: `**${ab.abbr}** is standard academic shorthand for *${ab.meaning}*.`,
      });
    }
    const tfPool: Array<[string, boolean, string]> = [
      ['Attempting to write down every single word spoken by a lecturer usually reduces comprehension.', true, 'Verbatim transcription overloads working memory and prevents critical synthesis.'],
      ['Multitasking on social media during a lecture preserves full auditory recall.', false, 'Split attention degrades encoding and retention significantly.'],
      ['Reviewing lecture notes within 24 hours sharply curbs the forgetting curve.', true, 'Spaced early recall consolidates short-term notes into durable memory.'],
      ['Physical seating near the front of a hall can reduce both visual and acoustic distractions.', true, 'Proximity improves speech intelligibility and speaker eye contact.'],
      ['Faking attention while planning lunch counts as active listening.', false, 'Pseudo-listening mimics posture without mental processing.'],
      ['Asking clarifying questions during Q&A sessions reinforces comprehensive listening.', true, 'Targeted questioning resolves ambiguities before misconceptions settle.'],
      ['Listening skills cannot be improved because hearing ability is completely fixed at birth.', false, 'Listening is a trainable cognitive habit distinct from auditory acuity.'],
      ['Date, course code, and topic heading should appear on every page of organized notes.', true, 'Labelling ensures rapid retrieval during revision.'],
      ['Using colour coding or indenting hides the relationship between main ideas and examples.', false, 'Visual hierarchy clarifies subordination and speeds scanning.'],
      ['Daydreaming occurs partly because humans think much faster than most speakers talk.', true, 'Speech averages ~125–150 wpm while thought moves far faster, so listeners must actively summarize.'],
      ['Pre-judging a topic as "boring" in the first minute strengthens critical listening.', false, 'Premature dismissal shuts down attention and misses core evidence.'],
      ['The Cornell method divides each note page into three functional zones: cues, notes, and summary.', true, 'That three-zone layout supports both capture and active self-testing.'],
      ['Symbols such as "→" (leads to) and "∵" (because) slow note-taking unnecessarily.', false, 'Standardized symbols speed capture while encoding logical relations.'],
      ['Semantic noise can occur even in a completely silent auditorium.', true, 'Unfamiliar jargon or ambiguous terms disrupt meaning independently of volume.'],
      ['Paraphrasing a lecturer’s explanation into your own words verifies real understanding.', true, 'Restatement exposes gaps that copying misses.'],
    ];
    const [stmt, isTrue, exp] = pick(tfPool, k);
    const qIdx = Math.floor(k / tfPool.length);
    const ctxs = ['Regarding study habits', 'In listening pedagogy', 'For note-taking mastery', 'In university seminars', 'In communication theory', 'During revision planning', 'In GST 111 practice', 'For academic listening'];
    return makeCourseTF(ctx, {
      subtopic: 'Listening Principles',
      difficulty: 'beginner',
      stem: qIdx === 0 ? stmt : `${pick(ctxs, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}

// =========================================================================
// Topic 4: Parts of Speech & Word Classes
// =========================================================================
const POS_SENTENCES: Array<{ sent: string; target: string; pos: string; exp: string }> = [
  { sent: 'She walked **fast** to catch the morning shuttle.', target: 'fast', pos: 'Adverb', exp: '*Fast* modifies the verb *walked*, so it functions as an **adverb** (not an adjective).' },
  { sent: 'The **fast** train reached Ibadan before noon.', target: 'fast', pos: 'Adjective', exp: '*Fast* modifies the noun *train*, functioning as an **adjective**.' },
  { sent: 'Muslims **fast** from dawn until sunset during Ramadan.', target: 'fast', pos: 'Verb', exp: '*Fast* denotes an action following the subject, so it is a **verb**.' },
  { sent: 'The three-day **fast** ended with a communal meal.', target: 'fast', pos: 'Noun', exp: 'Preceded by *the* and *three-day*, *fast* functions as a **noun**.' },
  { sent: 'We waited **since** morning for the power supply.', target: 'since', pos: 'Preposition', exp: '*Since* takes the noun phrase *morning* as its object, making it a **preposition**.' },
  { sent: '**Since** the hall was full, we watched the stream outside.', target: 'Since', pos: 'Subordinating conjunction', exp: '*Since* links a dependent reason clause to the main clause.' },
  { sent: 'I have not seen her **since**.', target: 'since', pos: 'Adverb', exp: 'Standing without a noun object, *since* modifies the verb as an **adverb**.' },
  { sent: 'Look **above** to inspect the ceiling beam.', target: 'above', pos: 'Adverb', exp: '*Above* modifies *look* without a noun complement, so it is an **adverb**.' },
  { sent: 'The drone hovered **above** the engineering complex.', target: 'above', pos: 'Preposition', exp: '*Above* governs the noun phrase *the engineering complex*.' },
  { sent: 'Read the **above** paragraph carefully.', target: 'above', pos: 'Adjective', exp: '*Above* premodifies the noun *paragraph*.' },
  { sent: 'Everyone attended **but** Samuel.', target: 'but', pos: 'Preposition', exp: 'Meaning *except*, *but* introduces the noun *Samuel* as a **preposition**.' },
  { sent: 'The theory is elegant, **but** the data contradict it.', target: 'but', pos: 'Coordinating conjunction', exp: '*But* joins two independent clauses of equal rank.' },
  { sent: '**Swimming** builds cardiovascular endurance.', target: 'Swimming', pos: 'Gerund (verbal noun)', exp: 'Acting as the subject of *builds*, *swimming* is a **gerund**.' },
  { sent: 'The **swimming** instructor arrived early.', target: 'swimming', pos: 'Participle / Adjective', exp: '*Swimming* modifies the noun *instructor*.' },
  { sent: '**This** is the thesis statement I revised.', target: 'This', pos: 'Demonstrative pronoun', exp: 'Replacing a noun phrase as subject, *this* is a **demonstrative pronoun**.' },
  { sent: '**This** thesis statement needs sharper evidence.', target: 'This', pos: 'Demonstrative determiner', exp: 'Preceding the noun phrase *thesis statement*, *this* is a **determiner**.' },
  { sent: 'He spoke **well** during the panel defence.', target: 'well', pos: 'Adverb', exp: '*Well* modifies the action verb *spoke*.' },
  { sent: 'After resting, the patient feels **well** again.', target: 'well', pos: 'Adjective', exp: 'Following linking verb *feels* and meaning healthy, *well* is an **adjective**.' },
  { sent: 'They dug a deep **well** behind the farm.', target: 'well', pos: 'Noun', exp: '*Well* denotes a physical water shaft modified by *a deep*.' },
  { sent: '**Neither** answer satisfied the examiner.', target: 'Neither', pos: 'Determiner', exp: '*Neither* directly modifies the singular noun *answer*.' },
  { sent: '**Neither** of the proposals met the deadline.', target: 'Neither', pos: 'Indefinite/Distributive pronoun', exp: 'Standing alone as the head of the subject phrase, *neither* is a **pronoun**.' },
  { sent: 'You must arrive **before** sunset.', target: 'before', pos: 'Preposition', exp: 'Followed by a noun object (*sunset*), *before* is a **preposition**.' },
  { sent: 'Submit your script **before** the bell rings.', target: 'before', pos: 'Subordinating conjunction', exp: 'Introducing a finite clause (*the bell rings*), *before* is a **subordinating conjunction**.' },
  { sent: 'We shall **water** the botanical specimens daily.', target: 'water', pos: 'Verb', exp: 'Following modal *shall*, *water* expresses an action (**verb**).' },
  { sent: 'The **light** breeze cooled the lecture room.', target: 'light', pos: 'Adjective', exp: '*Light* modifies *breeze*.' },
  { sent: 'Her explanation sounded **clear** and persuasive.', target: 'clear', pos: 'Adjective', exp: 'Linking verbs like *sounded*, *seem*, and *become* take **adjectives**, not adverbs.' },
  { sent: '**Alas!** The original archive was destroyed.', target: 'Alas!', pos: 'Interjection', exp: '*Alas!* expresses sudden sorrow independently of clause syntax.' },
  { sent: 'She worked **hard** throughout the semester.', target: 'hard', pos: 'Adverb', exp: '*Hard* (not *hardly*) means with great effort; *hardly* means *barely*.' },
];

export function buildTopic04WordClasses(ctx: CourseCtx, target: number): Question[] {
  const posChoices = ['Noun', 'Verb', 'Adjective', 'Adverb', 'Preposition', 'Coordinating conjunction', 'Subordinating conjunction', 'Demonstrative pronoun', 'Demonstrative determiner', 'Gerund (verbal noun)', 'Determiner', 'Interjection'];
  const prefixes = ['Analyze this sentence', 'Examine the underlined usage', 'Determine the word class', 'In formal syntax', 'Identify the grammatical role', 'Check the part of speech', 'In context', 'Classify the bold word', 'Parse this clause carefully', 'Read the sentence closely'];
  return pushUntil(ctx, target, (k) => {
    const mode = k % 4;
    if (mode < 3) {
      const item = pick(POS_SENTENCES, k);
      const qIdx = Math.floor(k / POS_SENTENCES.length);
      const distractors = posChoices.filter((p) => p !== item.pos);
      const picked = [distractors[qIdx % distractors.length], distractors[(qIdx + 3) % distractors.length], distractors[(qIdx + 7) % distractors.length]];
      return makeCourseMcq(ctx, {
        subtopic: 'Functional Word Classes',
        difficulty: qIdx % 2 === 0 ? 'intermediate' : 'advanced',
        stem: `${pick(prefixes, qIdx)} — what is the part of speech of **${item.target}** in: *"${item.sent}"*?`,
        options: buildOptions(item.pos, picked, ctx.rng),
        correctAnswer: item.pos,
        explanation: item.exp,
      });
    }
    const openVsClosed: Array<[string, boolean, string]> = [
      ['Nouns, main verbs, adjectives, and adverbs belong to the **open** (lexical) word classes.', true, 'Open classes continuously admit new coinages such as *blog*, *podcast*, and *selfie*.'],
      ['Prepositions, pronouns, determiners, and conjunctions are **closed** (function) classes.', true, 'Closed classes rarely accept new members and express grammatical relationships.'],
      ['A gerund ends in *-ing* and functions syntactically like a verb rather than a noun.', false, 'A gerund (*Reading relaxes me*) functions as a **noun** (subject, object, or complement).'],
      ['Linking verbs (*seem, appear, taste, become*) are normally complemented by adverbs.', false, 'Linking verbs take **predicate adjectives** (*The soup tastes delicious*, not *deliciously*).'],
      ['Every English word ending in *-ly* is an adverb.', false, 'Words such as *friendly, lovely, lonely, elderly,* and *costly* are **adjectives**.'],
      ['Collective nouns can take singular or plural verbs in British English depending on notional unity.', true, '*The committee is united* (one body) vs *The committee are divided* (individuals).'],
      ['Uncountable nouns like *information, furniture, luggage,* and *advice* normally take plural *-s*.', false, 'They are mass nouns: write *pieces of advice*, not *advices*.'],
      ['Abstract nouns name qualities, concepts, or states that cannot be physically touched.', true, 'Examples include *integrity, justice, liberty,* and *photosynthesis*.'],
      ['Proper nouns always begin with a capital letter in standard English orthography.', true, 'Examples: *Ibadan, Monday, January, Obafemi Awolowo University*.'],
      ['Stative verbs such as *know, believe,* and *own* rarely occur naturally in progressive aspects.', true, 'Write *I know the rule*, not *I am knowing the rule*.'],
      ['Transitive verbs require a direct object to complete their basic predicate meaning.', true, 'Example: *She **solved** the equation* (*equation* = direct object).'],
      ['Gradable adjectives like *unique, perfect,* and *dead* take *very* naturally in strict formal prose.', false, 'Non-gradable (absolute) adjectives generally resist degree modifiers like *very unique*.'],
    ];
    const [stmt, isTrue, exp] = pick(openVsClosed, k);
    const qIdx = Math.floor(k / openVsClosed.length);
    const tags = ['Word-class rule', 'Grammatical test', 'Morphosyntax check', 'English usage principle', 'Academic grammar', 'Linguistic fact', 'Syntactic rule'];
    return makeCourseTF(ctx, {
      subtopic: 'Open vs Closed Classes',
      difficulty: 'intermediate',
      stem: qIdx === 0 ? stmt : `${pick(tags, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}

// =========================================================================
// Topic 5: Subject-Verb Concord (Agreement)
// =========================================================================
const INTERVENING_SUBJECTS: Array<{ head: string; mod: string; sg: boolean }> = [
  { head: 'The vice-chancellor', mod: 'together with the deans', sg: true },
  { head: 'The lecturer', mod: 'as well as the graduate assistants', sg: true },
  { head: 'The laboratory manual', mod: 'in addition to the lecture slides', sg: true },
  { head: 'The chief engineer', mod: 'along with three site supervisors', sg: true },
  { head: 'The chairperson', mod: 'accompanied by her aides', sg: true },
  { head: 'The textbook', mod: 'including its practice appendices', sg: true },
  { head: 'The final report', mod: 'no less than the raw datasets', sg: true },
  { head: 'The committee members', mod: 'together with the secretary', sg: false },
  { head: 'The three experiments', mod: 'along with the control trial', sg: false },
  { head: 'The research fellows', mod: 'as well as the principal investigator', sg: false },
];

const VERB_PAIRS: Array<{ sg: string; pl: string; tail: string }> = [
  { sg: 'is', pl: 'are', tail: 'attending the faculty briefing today.' },
  { sg: 'was', pl: 'were', tail: 'present during the safety audit.' },
  { sg: 'has', pl: 'have', tail: 'submitted the signed documents.' },
  { sg: 'remains', pl: 'remain', tail: 'committed to the deadline.' },
  { sg: 'requires', pl: 'require', tail: 'careful verification before approval.' },
  { sg: 'arrives', pl: 'arrive', tail: 'at the auditorium before nine.' },
  { sg: 'supports', pl: 'support', tail: 'the revised academic calendar.' },
  { sg: 'explains', pl: 'explain', tail: 'the anomalous test readings.' },
];

const TRICKY_CONCORD: Array<{ stem: string; ans: string; dis: string[]; exp: string }> = [
  { stem: 'Measles ___ a contagious viral disease requiring vaccination.', ans: 'is', dis: ['are', 'were', 'have been'], exp: 'Diseases ending in *-s* (*measles, mumps, rickets*) are **singular**.' },
  { stem: 'Economics ___ taught as a core social science at the university.', ans: 'is', dis: ['are', 'were', 'have'], exp: 'Academic disciplines ending in *-ics* (*economics, physics, ethics*) take **singular** verbs when naming the field.' },
  { stem: 'His statistics ___ unreliable because the sample size was tiny.', ans: 'are', dis: ['is', 'was', 'has been'], exp: 'When *statistics* refers to numerical **data/figures**, it takes a **plural** verb.' },
  { stem: 'The quality of those imported microphones ___ disappointing.', ans: 'is', dis: ['are', 'were', 'have been'], exp: 'The head noun is *quality* (singular), not *microphones*.' },
  { stem: 'A number of students ___ petitioned for an extended deadline.', ans: 'have', dis: ['has', 'is', 'was'], exp: '**A number of** + plural noun means *several* → **plural** verb.' },
  { stem: 'The number of enrolled freshmen ___ risen sharply this session.', ans: 'has', dis: ['have', 'are', 'were'], exp: '**The number of** denotes a single numeric figure → **singular** verb.' },
  { stem: 'Each of the proposed designs ___ a distinct safety advantage.', ans: 'offers', dis: ['offer', 'have offered', 'were offering'], exp: '*Each* is always grammatically **singular**, regardless of the plural noun inside *of ...*.' },
  { stem: 'Bread and butter ___ his usual breakfast before morning classes.', ans: 'is', dis: ['are', 'were', 'have been'], exp: 'Two nouns forming a **single conceptual unit** take a singular verb.' },
  { stem: 'Ten kilometres ___ too far to walk before an 8 a.m. exam.', ans: 'is', dis: ['are', 'were', 'have been'], exp: 'Sums of money, distance, time, and weight viewed as a **single amount** take a singular verb.' },
  { stem: 'Five million naira ___ allocated for laboratory renovation.', ans: 'was', dis: ['were', 'are', 'have been'], exp: 'Monetary amounts treated as one total require a singular verb.' },
  { stem: 'The police ___ investigating the break-in near the library.', ans: 'are', dis: ['is', 'was', 'has been'], exp: '*Police, cattle, people,* and *clergy* are plural-only (*pluralia tantum*) nouns.' },
  { stem: 'The news about the scholarship awards ___ encouraging.', ans: 'is', dis: ['are', 'were', 'have been'], exp: '*News* is uncountable and strictly **singular**.' },
  { stem: 'One of the lecturers who ___ geometry is retiring next month.', ans: 'teach', dis: ['teaches', 'is teaching', 'has taught'], exp: 'In *one of the [plural N] who...*, the relative pronoun *who* refers to **lecturers** (plural) → *teach*.' },
  { stem: 'She is the **only one** of the finalists who ___ fluent in French.', ans: 'is', dis: ['are', 'were', 'have been'], exp: '*The only one* shifts the antecedent of *who* to singular **one** → *is*.' },
  { stem: 'More than one candidate ___ withdrawn from the election.', ans: 'has', dis: ['have', 'are', 'were'], exp: 'Idiomatically, **more than one + singular noun** takes a **singular** verb.' },
  { stem: 'Many a student ___ struggled with subordinate clauses.', ans: 'has', dis: ['have', 'are', 'were'], exp: '**Many a + singular noun** is grammatically **singular**.' },
  { stem: 'Two-thirds of the **water** ___ evaporated overnight.', ans: 'has', dis: ['have', 'are', 'were'], exp: 'Fractions agree with the **noun after *of***: *water* is uncountable → singular.' },
  { stem: 'Two-thirds of the **scripts** ___ already been marked.', ans: 'have', dis: ['has', 'is', 'was'], exp: 'Fractions agree with *scripts* (countable plural) → plural *have*.' },
  { stem: 'The scissors ___ lying beside the drafting table.', ans: 'are', dis: ['is', 'was', 'has been'], exp: 'Summation plurals (*scissors, trousers, spectacles, pliers*) take plural verbs unless preceded by *a pair of*.' },
  { stem: 'A **pair** of safety goggles ___ issued to every student.', ans: 'is', dis: ['are', 'were', 'have been'], exp: 'The head noun *pair* is singular → *is*.' },
];

const CORRELATIVE_PAIRS: Array<{ p1: string; p2: string; sg: boolean; conj: 'Neither/nor' | 'Either/or' | 'Not only/but also' }> = [
  { p1: 'the deans', p2: 'the provost', sg: true, conj: 'Neither/nor' },
  { p1: 'the provost', p2: 'the deans', sg: false, conj: 'Neither/nor' },
  { p1: 'the textbooks', p2: 'the syllabus', sg: true, conj: 'Either/or' },
  { p1: 'the syllabus', p2: 'the textbooks', sg: false, conj: 'Either/or' },
  { p1: 'the professors', p2: 'the head of department', sg: true, conj: 'Not only/but also' },
  { p1: 'the head of department', p2: 'the professors', sg: false, conj: 'Not only/but also' },
  { p1: 'my notes', p2: 'my laptop', sg: true, conj: 'Neither/nor' },
  { p1: 'my laptop', p2: 'my notes', sg: false, conj: 'Either/or' },
  { p1: 'the samples', p2: 'the reagent', sg: true, conj: 'Neither/nor' },
  { p1: 'the reagent', p2: 'the samples', sg: false, conj: 'Not only/but also' },
];

export function buildTopic05Concord(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const s = pick(INTERVENING_SUBJECTS, k);
      const v = pick(VERB_PAIRS, Math.floor(k / INTERVENING_SUBJECTS.length) + k);
      const correct = s.sg ? v.sg : v.pl;
      const wrong = s.sg ? v.pl : v.sg;
      const extras = s.sg ? ['were', 'have been', 'are'].filter((x) => x !== wrong && x !== correct) : ['was', 'has been', 'is'].filter((x) => x !== wrong && x !== correct);
      return makeCourseMcq(ctx, {
        subtopic: 'Intervening Phrases',
        difficulty: 'intermediate',
        stem: `Choose the grammatically correct verb form: *"${s.head}, ${s.mod}, ___ ${v.tail}"*`,
        options: buildOptions(correct, [wrong, extras[0] || 'be', extras[1] || 'being'], ctx.rng),
        correctAnswer: correct,
        explanation: `The parenthetical phrase *"${s.mod}"* does **not** change the number of the head subject (**${s.head}**, ${s.sg ? 'singular' : 'plural'}), so **${correct}** is required.`,
      });
    }
    if (mode === 1) {
      const c = pick(CORRELATIVE_PAIRS, k);
      const v = pick(VERB_PAIRS, Math.floor(k / CORRELATIVE_PAIRS.length) + k * 3);
      const [c1, c2] =
        c.conj === 'Neither/nor' ? ['Neither', 'nor'] :
        c.conj === 'Either/or' ? ['Either', 'or'] :
        ['Not only', 'but also'];
      const correct = c.sg ? v.sg : v.pl;
      const wrong = c.sg ? v.pl : v.sg;
      return makeCourseMcq(ctx, {
        subtopic: 'Proximity Rule',
        difficulty: 'intermediate',
        stem: `Apply the **rule of proximity**: *"${c1} ${c.p1} ${c2} ${c.p2} ___ ${v.tail}"*`,
        options: buildOptions(correct, [wrong, c.sg ? 'were' : 'was', c.sg ? 'have' : 'has'].filter((x, i, arr) => x !== correct && arr.indexOf(x) === i).concat('being').slice(0, 3), ctx.rng),
        correctAnswer: correct,
        explanation: `With **${c1.toLowerCase()} ... ${c2}**, the verb agrees with the **nearer** subject (**${c.p2}**, ${c.sg ? 'singular' : 'plural'}), selecting **${correct}**.`,
      });
    }
    const t = pick(TRICKY_CONCORD, k);
    const qIdx = Math.floor(k / TRICKY_CONCORD.length);
    const leads = ['Select the right verb', 'Complete the sentence accurately', 'Pick the option obeying concord', 'Choose the standard academic form', 'Identify the correct verb agreement', 'Apply English concord rules'];
    return makeCourseMcq(ctx, {
      subtopic: 'Special Agreement Rules',
      difficulty: 'advanced',
      stem: `${pick(leads, qIdx)}: *"${t.stem}"*`,
      options: buildOptions(t.ans, t.dis, ctx.rng),
      correctAnswer: t.ans,
      explanation: t.exp,
    });
  });
}

// =========================================================================
// Topic 6: Tense, Aspect & Sequence of Tenses
// =========================================================================
const TENSE_SUBJECTS = ['The researcher', 'Professor Adeyemi', 'Our lab group', 'The engineering team', 'Aisha', 'The committee', 'The librarian', 'Chinedu', 'The dean', 'Dr. Bello'];
const TENSE_ITEMS: Array<{ stem: string; ans: string; dis: string[]; tense: string; exp: string }> = [
  { stem: '___ three peer-reviewed papers **since** 2023.', ans: 'has published', dis: ['published', 'had published', 'publishes'], tense: 'Present Perfect', exp: '*Since + starting point* links past action to the present → **present perfect**.' },
  { stem: '___ the report **before** the external examiner arrived.', ans: 'had finished', dis: ['has finished', 'finished', 'was finishing'], tense: 'Past Perfect', exp: 'The earlier of two past events takes the **past perfect** (*had + V3*).' },
  { stem: '___ for two hours **by the time** the lecture begins.', ans: 'will have been revising', dis: ['will revise', 'has revised', 'is revising'], tense: 'Future Perfect Continuous', exp: 'Ongoing duration up to a future reference point takes **will have been + V-ing**.' },
  { stem: '___ the results **when** the power suddenly failed.', ans: 'was plotting', dis: ['plotted', 'plots', 'has plotted'], tense: 'Past Continuous', exp: 'An interrupted background action takes the **past continuous**.' },
  { stem: '___ every draft carefully **last night**.', ans: 'proofread', dis: ['has proofread', 'will proofread', 'proofreads'], tense: 'Simple Past', exp: 'A finished past time adverbial (*last night*) demands **simple past**.' },
  { stem: '___ that water **boils** at 100 °C at sea level.', ans: 'knows', dis: ['is knowing', 'knew', 'has been knowing'], tense: 'Simple Present (stative)', exp: 'Stative verb *know* resists continuous aspect; universal truths take **simple present**.' },
  { stem: '___ the calibration **by Friday** afternoon.', ans: 'will have completed', dis: ['completes', 'completed', 'has completed'], tense: 'Future Perfect', exp: '*By + future deadline* triggers the **future perfect** (*will have + V3*).' },
  { stem: '___ here **for** five consecutive semesters now.', ans: 'has been lecturing', dis: ['lectures', 'lectured', 'was lecturing'], tense: 'Present Perfect Continuous', exp: 'Emphasizing continuous duration up to *now* takes **present perfect continuous**.' },
];

const CONDITIONAL_TEMPLATES: Array<{ cond: string; stem: string; ans: string; dis: string[]; exp: string }> = [
  { cond: 'Type 0 (General Truth)', stem: 'If you **heat** pure ice above 0 °C, it ___ into water.', ans: 'melts', dis: ['would melt', 'melted', 'had melted'], exp: 'Zero conditional uses *present + present* for scientific laws.' },
  { cond: 'Type 1 (Real Future)', stem: 'If she **revises** diligently, she ___ the GST 111 paper with ease.', ans: 'will pass', dis: ['would pass', 'would have passed', 'passed'], exp: 'First conditional pairs *if + simple present* with *will + base verb*.' },
  { cond: 'Type 2 (Unreal Present)', stem: 'If I **were** the faculty dean, I ___ more quiet reading rooms.', ans: 'would build', dis: ['will build', 'would have built', 'built'], exp: 'Second conditional uses *if + past subjunctive (were)* with *would + base verb*.' },
  { cond: 'Type 3 (Unreal Past)', stem: 'If the team **had calibrated** the gauge, the error ___ avoided.', ans: 'would have been', dis: ['will be', 'would be', 'was'], exp: 'Third conditional pairs *if + past perfect* with *would have + past participle*.' },
  { cond: 'Mixed Conditional', stem: 'If he **had taken** the morning bus, he ___ in the exam hall right now.', ans: 'would be', dis: ['will be', 'would have been', 'was'], exp: 'Past unreal condition with a **present** result pairs *had + V3* with *would + base*.' },
  { cond: 'Subjunctive (Wish/Past)', stem: 'I **wish** I ___ more attention during yesterday’s seminar.', ans: 'had paid', dis: ['paid', 'pay', 'would pay'], exp: 'Regret over a **past** event after *wish* requires the **past perfect**.' },
  { cond: 'High Time Subjunctive', stem: 'It is high time students ___ their semester research topics.', ans: 'selected', dis: ['select', 'will select', 'have selected'], exp: '*It is high time + subject* takes the **past tense** form to express urgency.' },
  { cond: 'Lest / Mandative', stem: 'The senate demanded that every candidate ___ thirty minutes early.', ans: 'arrive', dis: ['arrives', 'arrived', 'will arrive'], exp: 'The **mandative subjunctive** uses the **bare infinitive** (*arrive*) after verbs of demand.' },
];

export function buildTopic06Tense(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const subj = pick(TENSE_SUBJECTS, k);
      const t = pick(TENSE_ITEMS, Math.floor(k / TENSE_SUBJECTS.length));
      return makeCourseMcq(ctx, {
        subtopic: t.tense,
        difficulty: 'intermediate',
        stem: `Choose the accurate verb form: *"${subj} ${t.stem}"*`,
        options: buildOptions(t.ans, t.dis, ctx.rng),
        correctAnswer: t.ans,
        explanation: t.exp,
      });
    }
    if (mode === 1) {
      const c = pick(CONDITIONAL_TEMPLATES, k);
      const qIdx = Math.floor(k / CONDITIONAL_TEMPLATES.length);
      const intros = ['Complete the conditional clause', 'Select the grammatically correct clause', 'Choose the right tense sequence', 'Identify the accurate form', 'Apply sequence-of-tense rules', 'Pick the standard academic option', 'Verify conditional harmony', 'Select the best completion'];
      return makeCourseMcq(ctx, {
        subtopic: c.cond,
        difficulty: c.cond.includes('Type 3') || c.cond.includes('Mixed') || c.cond.includes('Subjunctive') ? 'advanced' : 'intermediate',
        stem: `${pick(intros, qIdx)}: *"${c.stem}"*`,
        options: buildOptions(c.ans, c.dis, ctx.rng),
        correctAnswer: c.ans,
        explanation: c.exp,
      });
    }
    const irregular: Array<[string, string, string, string]> = [
      ['lie (recline)', 'lay', 'lain', 'Never confuse intransitive *lie–lay–lain* with transitive *lay–laid–laid*.'],
      ['lay (put down)', 'laid', 'laid', '*Lay* takes a direct object: *She laid the folder on the desk*.'],
      ['broadcast', 'broadcast', 'broadcast', 'Standard past and participle stay *broadcast* (not *broadcasted*).'],
      ['rise', 'rose', 'risen', '*Rise* is intransitive (no direct object), unlike transitive *raise–raised–raised*.'],
      ['hang (execute)', 'hanged', 'hanged', 'Objects are *hung*; criminals executed by rope are *hanged*.'],
      ['seek', 'sought', 'sought', '*Seek–sought–sought* is an irregular vowel-change triad.'],
      ['forbid', 'forbade', 'forbidden', 'Formal academic writing prefers *forbade* and *forbidden*.'],
      ['swim', 'swam', 'swum', 'Use *swum* after *has/have/had*, never *swam*.'],
      ['ring', 'rang', 'rung', '*Has rung* (participle), *rang* (simple past).'],
      ['shrink', 'shrank', 'shrunk', '*The cloth shrank* vs *has shrunk*.'],
      ['bite', 'bit', 'bitten', 'Past participle is *bitten*.'],
      ['burst', 'burst', 'burst', '*Burst* is invariant across base, past, and past participle.'],
    ];
    const [base, past, pp, note] = pick(irregular, k);
    const askPP = Math.floor(k / irregular.length) % 2 === 0;
    const prompts = askPP
      ? [`Select the standard **past participle** of **${base}**.`, `Which form correctly follows *has/have/had* for the verb **${base}**?`]
      : [`Select the standard **simple past** tense of **${base}**.`, `Which past-tense form accurately completes *Yesterday it/they ___* for **${base}**?`];
    const qIdx = Math.floor(k / (irregular.length * 2));
    const ans = askPP ? pp : past;
    const stemVerb = base.split(' ')[0];
    const wrongPool = [...new Set([
      stemVerb,
      `${stemVerb}ed`,
      askPP ? past : pp,
      `${ans}en`,
      `${stemVerb}t`,
      `${stemVerb}ing`,
    ].filter((x) => x !== ans))];
    return makeCourseMcq(ctx, {
      subtopic: 'Irregular Verb Morphology',
      difficulty: 'intermediate',
      stem: `${pick(prompts, qIdx)} (Usage check #${qIdx + 1}: ${askPP ? 'participle' : 'preterite'}).`.replace(/\s*\(Usage check #\d+[^)]*\)/, qIdx > 0 ? ` — ${['formal BrE', 'academic prose', 'standard usage', 'edited writing', 'OAU Use of English', 'exam grammar', 'dictionary norm'][qIdx % 7]}` : ''),
      options: buildOptions(ans, wrongPool.slice(0, 3), ctx.rng),
      correctAnswer: ans,
      explanation: `${base}: past **${past}**, past participle **${pp}**. ${note}`,
    });
  });
}

// =========================================================================
// Topic 7: Modals, Mood & Voice (Active/Passive)
// =========================================================================
const PASSIVE_BANK: Array<{ active: string; passive: string; tense: string }> = [
  { active: 'The examiners **mark** all scripts.', passive: 'All scripts **are marked** by the examiners.', tense: 'Simple Present' },
  { active: 'The technician **calibrated** the microscope.', passive: 'The microscope **was calibrated** by the technician.', tense: 'Simple Past' },
  { active: 'The senate **is reviewing** the curriculum.', passive: 'The curriculum **is being reviewed** by the senate.', tense: 'Present Continuous' },
  { active: 'The contractor **was painting** the hall.', passive: 'The hall **was being painted** by the contractor.', tense: 'Past Continuous' },
  { active: 'The panel **has approved** our proposal.', passive: 'Our proposal **has been approved** by the panel.', tense: 'Present Perfect' },
  { active: 'Fire **had destroyed** the wooden annex.', passive: 'The wooden annex **had been destroyed** by fire.', tense: 'Past Perfect' },
  { active: 'The dean **will sign** the transcripts.', passive: 'The transcripts **will be signed** by the dean.', tense: 'Future Simple' },
  { active: 'You **must submit** the essay before Friday.', passive: 'The essay **must be submitted** before Friday.', tense: 'Modal Passive' },
  { active: 'Someone **should lock** the reagent cabinet.', passive: 'The reagent cabinet **should be locked**.', tense: 'Modal Passive' },
  { active: 'They **will have finished** the bridge by June.', passive: 'The bridge **will have been finished** by June.', tense: 'Future Perfect' },
  { active: 'Students **might misinterpret** that chart.', passive: 'That chart **might be misinterpreted** by students.', tense: 'Modal Passive' },
  { active: 'The committee **gave** her a prize.', passive: 'She **was given** a prize by the committee.', tense: 'Ditransitive Passive' },
];

const MODAL_BANK: Array<{ sent: string; modal: string; dis: string[]; meaning: string }> = [
  { sent: 'The lights are completely off; everyone ___ have left already.', modal: 'must', dis: ['can', 'shall', 'need'], meaning: 'Strong logical deduction in the past (*must have + V3*).' },
  { sent: 'You ___ smoke near flammable organic solvents.', modal: 'must not', dis: ['need not', 'might not', 'would not'], meaning: 'Strict **prohibition** requires *must not* (*need not* only removes obligation).' },
  { sent: 'Admission is free; visitors ___ buy a ticket.', modal: 'need not', dis: ['must not', 'cannot', 'shall not'], meaning: 'Absence of obligation is expressed by **need not** / *do not have to*.' },
  { sent: 'She ___ have stolen the key — she was in Lagos all week!', modal: 'cannot', dis: ['must', 'might', 'ought to'], meaning: 'Strong **impossibility** deduction in the past takes *cannot/couldn’t have + V3*.' },
  { sent: '___ I borrow your dictionary for ten minutes?', modal: 'May', dis: ['Must', 'Shall', 'Should'], meaning: '*May* asks formal **permission**.' },
  { sent: 'You ___ have backed up your thesis before formatting the drive.', modal: 'ought to', dis: ['must not', 'would not', 'dare'], meaning: 'Past unfulfilled duty/advice uses *should / ought to + have + V3*.' },
  { sent: 'It is cloudy; it ___ rain before evening.', modal: 'might', dis: ['must', 'will definitely', 'shall'], meaning: 'Tentative **possibility** uses *may/might/could*.' },
  { sent: 'Before the bridge collapsed, villagers ___ cross it daily.', modal: 'used to', dis: ['are used to', 'use to', 'ought'], meaning: 'Discontinued past habit takes **used to + base verb**.' },
  { sent: 'Engineers ___ check load limits twice before testing.', modal: 'should', dis: ['might not', 'cannot', 'used to'], meaning: 'Advisability and professional best practice take *should / ought to*.' },
  { sent: '___ we begin the seminar now that the guest has arrived?', modal: 'Shall', dis: ['Ought', 'Might', 'Could not'], meaning: 'First-person polite suggestion/offer uses **Shall I / Shall we**.' },
];

export function buildTopic07VoiceModals(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const p = pick(PASSIVE_BANK, k);
      const qIdx = Math.floor(k / PASSIVE_BANK.length);
      const wrongTenses = PASSIVE_BANK.filter((x) => x.tense !== p.tense).map((x) => x.passive);
      const lead = ['Convert into standard **passive voice**', 'Choose the exact passive equivalent', 'Transform to passive voice', 'Select the grammatically faithful passive form', 'Identify the accurate passive rendering'];
      return makeCourseMcq(ctx, {
        subtopic: `Passive Transformation (${p.tense})`,
        difficulty: 'intermediate',
        stem: `${pick(lead, qIdx)}: *"${p.active}"*`,
        options: buildOptions(p.passive, [wrongTenses[qIdx % wrongTenses.length], wrongTenses[(qIdx + 2) % wrongTenses.length], wrongTenses[(qIdx + 5) % wrongTenses.length]], ctx.rng),
        correctAnswer: p.passive,
        explanation: `Preserving the **${p.tense}** tense and object-to-subject promotion produces: *"${p.passive}"*.`,
      });
    }
    if (mode === 1) {
      const m = pick(MODAL_BANK, k);
      const qIdx = Math.floor(k / MODAL_BANK.length);
      const stems = ['Select the accurate modal verb', 'Complete with the best modal expression', 'Choose the modal conveying the exact intended meaning', 'Identify the most precise modal auxiliary', 'Fill the blank with standard academic usage'];
      return makeCourseMcq(ctx, {
        subtopic: 'Modal Auxiliaries & Nuance',
        difficulty: 'intermediate',
        stem: `${pick(stems, qIdx)}: *"${m.sent}"*`,
        options: buildOptions(m.modal, m.dis, ctx.rng),
        correctAnswer: m.modal,
        explanation: m.meaning,
      });
    }
    const voiceTF: Array<[string, boolean, string]> = [
      ['Intransitive verbs such as *arrive, sleep,* and *occur* cannot form normal passive sentences.', true, 'They lack a direct object to promote to subject position.'],
      ['The sentence *"The glass was broken"* is written in the active voice.', false, 'Auxiliary *was* + past participle *broken* makes it **passive**.'],
      ['Passive voice is often preferred in scientific Methods sections to keep focus on the procedure rather than the doer.', true, 'Example: *The mixture was heated to 80 °C*.'],
      ['Modal auxiliaries (*can, must, may, will*) take *-s* in the third-person singular present.', false, 'Never write *she musts* or *he cans*; modals are invariant.'],
      ['Two central modals can normally sit side by side in standard English (*will can*, *might must*).', false, 'Replace the second with a semi-modal: *will be able to*, *might have to*.'],
      ['*"I must not attend"* and *"I need not attend"* have identical meanings.', false, '*Must not* = prohibited; *need not* = optional/not required.'],
      ['In the imperative mood (*Open your booklets.*), the understood subject is *you*.', true, 'Imperatives address the listener directly using the base verb form.'],
      ['In *"The report is written daily"*, the agent can be omitted when obvious or unimportant.', true, 'Agentless passives streamline formal prose when the doer is irrelevant.'],
      ['The indicative mood is used to state facts or ask ordinary questions.', true, 'Contrast with imperative (commands) and subjunctive (wishes/demands).'],
      ['*"She suggested that he goes early"* properly uses the formal mandative subjunctive.', false, 'Formal mandative subjunctive requires the bare infinitive: *that he **go** early*.'],
    ];
    const [stmt, isTrue, exp] = pick(voiceTF, k);
    const qIdx = Math.floor(k / voiceTF.length);
    const labs = ['Voice and mood check', 'Modal grammar rule', 'Academic style note', 'Syntax verification', 'Standard usage rule', 'Verb mood test'];
    return makeCourseTF(ctx, {
      subtopic: 'Voice, Mood & Modal Rules',
      difficulty: 'advanced',
      stem: qIdx === 0 ? stmt : `${pick(labs, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}
