import { ALL_SURAHS, SurahMetadata } from '../data/surahs';

const ALQURAN_API_BASE = 'https://api.alquran.cloud/v1';

export interface TranslationEdition {
  id: string;
  label: string;
  language: string;
}

export interface ReciterEdition {
  id: string;
  label: string;
}

export const TRANSLATION_EDITIONS: TranslationEdition[] = [
  { id: 'en.sahih', label: 'English — Saheeh International', language: 'English' },
  { id: 'en.asad', label: 'English — Muhammad Asad', language: 'English' },
  { id: 'en.pickthall', label: 'English — Marmaduke Pickthall', language: 'English' },
  { id: 'fr.hamidullah', label: 'French — Muhammad Hamidullah', language: 'Français' },
  { id: 'ur.jalandhry', label: 'Urdu — Fateh Muhammad Jalandhry', language: 'اردو' },
  { id: 'id.indonesian', label: 'Indonesian — Kemenag RI', language: 'Bahasa Indonesia' },
  { id: 'tr.diyanet', label: 'Turkish — Diyanet İşleri', language: 'Türkçe' },
  { id: 'none', label: 'Arabic Text Only', language: 'Arabic' },
];

export const RECITER_EDITIONS: ReciterEdition[] = [
  { id: 'ar.alafasy', label: 'Mishary Rashid Alafasy' },
  { id: 'ar.abdulbasitmurattal', label: 'Abdul Basit (Murattal)' },
  { id: 'ar.husary', label: 'Mahmoud Khalil Al-Husary' },
  { id: 'ar.minshawi', label: 'Mohamed Siddiq El-Minshawi' },
];

export interface AyahContent {
  numberInSurah: number;
  globalNumber: number;
  arabicText: string;
  translationText: string | null;
  audioUrl: string | null;
  juz: number;
  page: number;
}

export interface SurahDetail {
  number: number;
  name: string;
  arabicName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  translationLabel: string | null;
  reciterLabel: string;
  ayahs: AyahContent[];
}

export interface DailyVerseData {
  surahNumber: number;
  surahName: string;
  surahArabicName: string;
  numberInSurah: number;
  arabicText: string;
  translationText: string;
  translationSource: string;
}

interface RawApiAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  audio?: string;
}

interface RawApiEditionSurah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  edition: {
    identifier: string;
    englishName: string;
    name: string;
  };
  ayahs: RawApiAyah[];
}

interface RawApiSurahSummary {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

const surahMetadataCacheKey = 'noor_surah_metadata_v1';
const surahDetailMemoryCache = new Map<string, SurahDetail>();

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 12000): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Quran data request failed (${response.status})`);
    }
    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function fetchAllSurahMetadata(): Promise<SurahMetadata[]> {
  try {
    const cached = sessionStorage.getItem(surahMetadataCacheKey);
    if (cached) {
      const parsed = JSON.parse(cached) as SurahMetadata[];
      if (Array.isArray(parsed) && parsed.length === 114) {
        return parsed;
      }
    }
  } catch {
    // Ignore sessionStorage errors
  }

  const payload = await fetchJsonWithTimeout<{ code: number; data: RawApiSurahSummary[] }>(
    `${ALQURAN_API_BASE}/surah`,
  );

  if (!payload?.data || payload.data.length !== 114) {
    throw new Error('Verified Surah catalog is incomplete.');
  }

  const merged: SurahMetadata[] = ALL_SURAHS.map((canonical) => {
    const apiItem = payload.data.find((item) => item.number === canonical.number);
    return {
      number: canonical.number,
      name: canonical.name,
      arabicName: apiItem?.name,
      englishNameTranslation: apiItem?.englishNameTranslation,
      numberOfAyahs: apiItem?.numberOfAyahs,
      revelationType: apiItem?.revelationType,
    };
  });

  try {
    sessionStorage.setItem(surahMetadataCacheKey, JSON.stringify(merged));
  } catch {
    // Ignore storage quota errors
  }

  return merged;
}

export async function fetchSurahDetail(
  surahNumber: number,
  translationId: string,
  reciterId: string,
): Promise<SurahDetail> {
  const cacheKey = `${surahNumber}|${translationId}|${reciterId}`;
  const cached = surahDetailMemoryCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const canonicalSurah = ALL_SURAHS.find((s) => s.number === surahNumber);
  if (!canonicalSurah) {
    throw new Error(`Invalid Surah number: ${surahNumber}`);
  }

  const editions = ['quran-uthmani'];
  if (translationId !== 'none') {
    editions.push(translationId);
  }
  editions.push(reciterId);

  const url = `${ALQURAN_API_BASE}/surah/${surahNumber}/editions/${editions.join(',')}`;
  const payload = await fetchJsonWithTimeout<{ code: number; data: RawApiEditionSurah[] }>(url);

  if (!payload?.data || !Array.isArray(payload.data) || payload.data.length < 2) {
    throw new Error('Unable to load verified Quran text for this Surah.');
  }

  const arabicEdition = payload.data.find((e) => e.edition.identifier === 'quran-uthmani');
  const translationEdition =
    translationId !== 'none'
      ? payload.data.find((e) => e.edition.identifier === translationId)
      : undefined;
  const audioEdition = payload.data.find((e) => e.edition.identifier === reciterId);

  if (!arabicEdition || !arabicEdition.ayahs?.length) {
    throw new Error('Verified Arabic text could not be retrieved.');
  }

  const ayahs: AyahContent[] = arabicEdition.ayahs.map((ayah, index) => ({
    numberInSurah: ayah.numberInSurah,
    globalNumber: ayah.number,
    arabicText: ayah.text,
    translationText: translationEdition?.ayahs?.[index]?.text ?? null,
    audioUrl: audioEdition?.ayahs?.[index]?.audio ?? null,
    juz: ayah.juz,
    page: ayah.page,
  }));

  const translationMeta = TRANSLATION_EDITIONS.find((t) => t.id === translationId);
  const reciterMeta = RECITER_EDITIONS.find((r) => r.id === reciterId);

  const detail: SurahDetail = {
    number: surahNumber,
    name: canonicalSurah.name,
    arabicName: arabicEdition.name,
    englishNameTranslation: arabicEdition.englishNameTranslation,
    revelationType: arabicEdition.revelationType,
    numberOfAyahs: arabicEdition.numberOfAyahs,
    translationLabel: translationId === 'none' ? null : (translationMeta?.label ?? translationEdition?.edition.englishName ?? null),
    reciterLabel: reciterMeta?.label ?? audioEdition?.edition.englishName ?? 'Verified Recitation',
    ayahs,
  };

  surahDetailMemoryCache.set(cacheKey, detail);
  return detail;
}

const CURATED_DAILY_AYAH_REFS: Array<[number, number]> = [
  [2, 286],
  [94, 5],
  [94, 6],
  [2, 152],
  [13, 28],
  [3, 139],
  [24, 35],
  [55, 13],
  [65, 3],
  [16, 97],
  [39, 53],
  [29, 69],
  [2, 255],
  [112, 1],
  [1, 5],
  [3, 173],
  [8, 46],
  [17, 80],
  [20, 114],
  [23, 118],
  [31, 17],
  [42, 30],
  [49, 13],
  [57, 4],
  [59, 22],
  [67, 2],
  [73, 8],
  [87, 1],
  [93, 3],
  [103, 1],
];

export function getDailyVerseReference(offset = 0): { surah: number; ayah: number } {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  const index = (dayOfYear + offset) % CURATED_DAILY_AYAH_REFS.length;
  const [surah, ayah] = CURATED_DAILY_AYAH_REFS[index];
  return { surah, ayah };
}

interface RawSingleAyahResponse {
  number: number;
  text: string;
  numberInSurah: number;
  edition: {
    identifier: string;
    englishName: string;
  };
  surah: {
    number: number;
    name: string;
    englishName: string;
  };
}

export async function fetchVerifiedVerse(
  surahNumber: number,
  ayahNumber: number,
): Promise<DailyVerseData> {
  const url = `${ALQURAN_API_BASE}/ayah/${surahNumber}:${ayahNumber}/editions/quran-uthmani,en.sahih`;
  const payload = await fetchJsonWithTimeout<{ code: number; data: RawSingleAyahResponse[] }>(url);

  if (!payload?.data || payload.data.length < 2) {
    throw new Error('Daily verse data could not be verified.');
  }

  const arabic = payload.data.find((item) => item.edition.identifier === 'quran-uthmani');
  const translation = payload.data.find((item) => item.edition.identifier === 'en.sahih');

  if (!arabic || !translation) {
    throw new Error('Daily verse editions unavailable.');
  }

  const canonical = ALL_SURAHS.find((s) => s.number === arabic.surah.number);

  return {
    surahNumber: arabic.surah.number,
    surahName: canonical?.name ?? arabic.surah.englishName,
    surahArabicName: arabic.surah.name,
    numberInSurah: arabic.numberInSurah,
    arabicText: arabic.text,
    translationText: translation.text,
    translationSource: 'Saheeh International',
  };
}
