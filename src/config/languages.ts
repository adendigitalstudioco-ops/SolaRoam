export type LanguageOption = {
  id: string
  name: string
  native: string
  cc: string
}

export const LEARNING_LANGUAGES: LanguageOption[] = [
  { id: 'İngilizce', name: 'English', native: 'English', cc: 'gb' },
  { id: 'Japonca', name: 'Japanese', native: '日本語', cc: 'jp' },
  { id: 'Fransızca', name: 'French', native: 'Français', cc: 'fr' },
  { id: 'İspanyolca', name: 'Spanish', native: 'Español', cc: 'es' },
  { id: 'Almanca', name: 'German', native: 'Deutsch', cc: 'de' },
  { id: 'İtalyanca', name: 'Italian', native: 'Italiano', cc: 'it' },
  { id: 'Korece', name: 'Korean', native: '한국어', cc: 'kr' },
  { id: 'Çince', name: 'Chinese', native: '中文', cc: 'cn' },
  { id: 'Arapça', name: 'Arabic', native: 'العربية', cc: 'sa' },
  { id: 'Rusça', name: 'Russian', native: 'Русский', cc: 'ru' },
  { id: 'Portekizce', name: 'Portuguese', native: 'Português', cc: 'pt' },
  { id: 'Yunanca', name: 'Greek', native: 'Ελληνικά', cc: 'gr' },
]

export type LanguageStage = 1 | 2 | 3

export type LanguageStageOption = {
  stage: LanguageStage
  label: string
  title: string
  subtitle: string
}

export const LANGUAGE_STAGES: LanguageStageOption[] = [
  {
    stage: 1,
    label: 'Level 1',
    title: 'From Scratch',
    subtitle: 'I know nothing yet',
  },
  {
    stage: 2,
    label: 'Level 2',
    title: 'Beginner',
    subtitle: 'I know a little',
  },
  {
    stage: 3,
    label: 'Level 3',
    title: 'Intermediate',
    subtitle: 'I understand basic conversations',
  },
]

export type LanguageHeaderPattern =
  | 'union-jack'
  | 'seigaiha'
  | 'tricolor'
  | 'sun-rays'
  | 'german-bands'
  | 'italian-bands'
  | 'taegeuk'
  | 'chinese-lattice'
  | 'arabic-star'
  | 'russian-bands'
  | 'portuguese-orbits'
  | 'greek-key'
  | 'flag'

export type LanguageHeaderTheme = {
  background: string
  ink: string
  muted: string
  accent: string
  pattern: LanguageHeaderPattern
  patternColor: string
  ribbon: string[]
  onDark: boolean
  sun?: boolean
}

export const LANGUAGE_HEADER_THEMES: Record<string, LanguageHeaderTheme> = {
  İngilizce: {
    background: 'linear-gradient(135deg, #0b1f3a 0%, #123a63 55%, #1d4ed8 100%)',
    ink: '#ffffff',
    muted: 'rgba(255,255,255,0.72)',
    accent: '#fca5a5',
    pattern: 'union-jack',
    patternColor: '#ffffff',
    ribbon: ['#012169', '#ffffff', '#c8102e'],
    onDark: true,
  },
  Japonca: {
    background: 'linear-gradient(135deg, #fff8f6 0%, #ffe9e4 55%, #ffd8d0 100%)',
    ink: '#7f1d1d',
    muted: 'rgba(127,29,29,0.66)',
    accent: '#dc2626',
    pattern: 'seigaiha',
    patternColor: '#dc2626',
    ribbon: ['#ffffff', '#dc2626', '#ffffff'],
    onDark: false,
    sun: true,
  },
  Fransızca: {
    background: 'linear-gradient(135deg, #f8fbff 0%, #eef4ff 55%, #e2ecff 100%)',
    ink: '#1e3a8a',
    muted: 'rgba(30,58,138,0.64)',
    accent: '#dc2626',
    pattern: 'tricolor',
    patternColor: '#1d4ed8',
    ribbon: ['#1d4ed8', '#ffffff', '#dc2626'],
    onDark: false,
  },
  İspanyolca: {
    background: 'linear-gradient(135deg, #991b1b 0%, #dc2626 48%, #f59e0b 100%)',
    ink: '#fff7ed',
    muted: 'rgba(255,247,237,0.78)',
    accent: '#fde68a',
    pattern: 'sun-rays',
    patternColor: '#fde68a',
    ribbon: ['#aa151b', '#f1bf00', '#aa151b'],
    onDark: true,
  },
  Almanca: {
    background: 'linear-gradient(135deg, #0b0f14 0%, #1f2937 60%, #374151 100%)',
    ink: '#ffffff',
    muted: 'rgba(255,255,255,0.7)',
    accent: '#fbbf24',
    pattern: 'german-bands',
    patternColor: '#fbbf24',
    ribbon: ['#000000', '#dd0000', '#ffce00'],
    onDark: true,
  },
  İtalyanca: {
    background: 'linear-gradient(135deg, #f7fbf7 0%, #eef7ef 55%, #e3f2e5 100%)',
    ink: '#14532d',
    muted: 'rgba(20,83,45,0.64)',
    accent: '#b91c1c',
    pattern: 'italian-bands',
    patternColor: '#15803d',
    ribbon: ['#009246', '#ffffff', '#ce2b37'],
    onDark: false,
  },
  Korece: {
    background: 'linear-gradient(135deg, #f8fafc 0%, #eef4fb 55%, #e6eefb 100%)',
    ink: '#1e3a8a',
    muted: 'rgba(30,58,138,0.62)',
    accent: '#dc2626',
    pattern: 'taegeuk',
    patternColor: '#1d4ed8',
    ribbon: ['#ffffff', '#cd2e3a', '#0047a0'],
    onDark: false,
  },
  Çince: {
    background: 'linear-gradient(135deg, #7f1d1d 0%, #b91c1c 55%, #dc2626 100%)',
    ink: '#fff7ed',
    muted: 'rgba(255,247,237,0.76)',
    accent: '#fcd34d',
    pattern: 'chinese-lattice',
    patternColor: '#fcd34d',
    ribbon: ['#de2910', '#ffde00', '#de2910'],
    onDark: true,
  },
  Arapça: {
    background: 'linear-gradient(135deg, #052e16 0%, #065f46 55%, #0f766e 100%)',
    ink: '#f0fdf4',
    muted: 'rgba(240,253,244,0.74)',
    accent: '#fcd34d',
    pattern: 'arabic-star',
    patternColor: '#fcd34d',
    ribbon: ['#006c35', '#ffffff', '#006c35'],
    onDark: true,
  },
  Rusça: {
    background: 'linear-gradient(135deg, #f8fbff 0%, #eaf2ff 55%, #dbeafe 100%)',
    ink: '#1e3a8a',
    muted: 'rgba(30,58,138,0.62)',
    accent: '#dc2626',
    pattern: 'russian-bands',
    patternColor: '#1d4ed8',
    ribbon: ['#ffffff', '#0039a6', '#d52b1e'],
    onDark: false,
  },
  Portekizce: {
    background: 'linear-gradient(135deg, #052e16 0%, #166534 45%, #b91c1c 100%)',
    ink: '#fefce8',
    muted: 'rgba(254,252,232,0.75)',
    accent: '#fde047',
    pattern: 'portuguese-orbits',
    patternColor: '#fde047',
    ribbon: ['#046a38', '#da291c', '#046a38'],
    onDark: true,
  },
  Yunanca: {
    background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 55%, #bfdbfe 100%)',
    ink: '#1e3a8a',
    muted: 'rgba(30,58,138,0.62)',
    accent: '#0ea5e9',
    pattern: 'greek-key',
    patternColor: '#1d4ed8',
    ribbon: ['#0d5eaf', '#ffffff', '#0d5eaf'],
    onDark: false,
  },
}

export function findLanguage(id: string | null | undefined): LanguageOption | undefined {
  return LEARNING_LANGUAGES.find((language) => language.id === id)
}

export function resolveLanguage(id: string | null | undefined): LanguageOption {
  return (
    findLanguage(id) ?? {
      id: id ?? LEARNING_LANGUAGES[0].id,
      name: id ?? LEARNING_LANGUAGES[0].name,
      native: id ?? LEARNING_LANGUAGES[0].native,
      cc: LEARNING_LANGUAGES[0].cc,
    }
  )
}

export function getLanguageHeaderTheme(languageId: string): LanguageHeaderTheme {
  return (
    LANGUAGE_HEADER_THEMES[languageId] ?? {
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%)',
      ink: '#f8fafc',
      muted: 'rgba(248,250,252,0.72)',
      accent: '#fbbf24',
      pattern: 'flag',
      patternColor: '#ffffff',
      ribbon: ['#64748b', '#e2e8f0', '#64748b'],
      onDark: true,
    }
  )
}

export function getLanguageStage(stage: LanguageStage | null): LanguageStageOption {
  return LANGUAGE_STAGES.find((item) => item.stage === stage) ?? LANGUAGE_STAGES[0]
}
