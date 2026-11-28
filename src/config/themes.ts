export type LanguageTheme = {
  name: string
  flag: string
  primary: string
  secondary: string
  soft: string
  tagline: string
  emojis: string[]
}

export const LANGUAGE_ORDER = ['İtalyanca', 'İspanyolca', 'Fransızca', 'Japonca']

export const LANGUAGE_THEMES: Record<string, LanguageTheme> = {
  İtalyanca: {
    name: 'Italian',
    flag: '🇮🇹',
    primary: '#15803d',
    secondary: '#b91c1c',
    soft: '#f0fdf4',
    tagline: 'Speak with confidence on the streets of Rome',
    emojis: ['🍕', '🏛️', '🍝', '🍋'],
  },
  İspanyolca: {
    name: 'Spanish',
    flag: '🇪🇸',
    primary: '#dc2626',
    secondary: '#f59e0b',
    soft: '#fef2f2',
    tagline: 'Bring the rhythm of Madrid into your speech',
    emojis: ['💃', '🌶️', '🎸', '🥘'],
  },
  Fransızca: {
    name: 'French',
    flag: '🇫🇷',
    primary: '#1d4ed8',
    secondary: '#7f1d1d',
    soft: '#eff6ff',
    tagline: 'Craft elegant sentences in Paris cafes',
    emojis: ['🥐', '🗼', '🧀', '🎨'],
  },
  Japonca: {
    name: 'Japanese',
    flag: '🇯🇵',
    primary: '#dc2626',
    secondary: '#db2777',
    soft: '#fdf2f8',
    tagline: 'Speak politely and fluently in Kyoto',
    emojis: ['🌸', '⛩️', '🍣', '🎋'],
  },
}

export const DEFAULT_THEME = LANGUAGE_THEMES.İtalyanca
