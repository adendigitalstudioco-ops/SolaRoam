import type { Badge } from '../types'

export type LevelTestQuestion =
  | {
      id: string
      type: 'choice'
      prompt: string
      helper: string
      options: string[]
      answer: string
    }
  | {
      id: string
      type: 'order'
      prompt: string
      helper: string
      words: string[]
      answer: string[]
    }
  | {
      id: string
      type: 'listen'
      prompt: string
      helper: string
      transcript: string
      options: string[]
      answer: string
    }

export const LEVEL_TEST_QUESTIONS: LevelTestQuestion[] = [
  {
    id: 'q1',
    type: 'choice',
    prompt: 'What does “Grazie” mean?',
    helper: 'Vocabulary',
    options: ['Thank you', 'Hello', 'Goodbye', 'Please'],
    answer: 'Thank you',
  },
  {
    id: 'q2',
    type: 'order',
    prompt: 'Build the sentence “I would like a coffee, please”.',
    helper: 'Sentence building',
    words: ['un', 'Vorrei', 'per favore', 'caffè'],
    answer: ['Vorrei', 'un', 'caffè', 'per favore'],
  },
  {
    id: 'q3',
    type: 'listen',
    prompt: 'Listen and choose the sentence you hear.',
    helper: 'Listening simulation',
    transcript: 'Buongiorno, come posso aiutarla?',
    options: [
      'Good morning, how can I help you?',
      'Good evening, the bill please.',
      'May I sit here?',
    ],
    answer: 'Good morning, how can I help you?',
  },
]

export function levelFromScore(correct: number): 'A1' | 'A2' | 'B1' {
  if (correct >= 3) return 'B1'
  if (correct === 2) return 'A2'
  return 'A1'
}

export type WordCard = {
  it: string
  tr: string
  phonetic: string
}

export type RoadmapNode = {
  id: string
  title: string
  subtitle: string
  emoji: string
  words: WordCard[]
  badge: Badge
}

export const ROADMAP_NODES: RoadmapNode[] = [
  {
    id: 'selamlasma',
    title: 'Greetings',
    subtitle: 'First impressions and polite phrases',
    emoji: '👋',
    words: [
      { it: 'Ciao', tr: 'Hello / Goodbye', phonetic: 'çao' },
      { it: 'Buongiorno', tr: 'Good morning', phonetic: 'buon-corno' },
      { it: 'Buonasera', tr: 'Good evening', phonetic: 'buona-sera' },
      { it: 'Per favore', tr: 'Please', phonetic: 'per favo-re' },
      { it: 'Grazie', tr: 'Thank you', phonetic: 'grat-tsie' },
      { it: 'Arrivederci', tr: 'Goodbye', phonetic: 'arrive-derçi' },
    ],
    badge: { id: 'node-selamlasma', name: 'Greeting Master', icon: '👋', color: '#15803d' },
  },
  {
    id: 'restoran',
    title: 'Restaurant',
    subtitle: 'Ordering, water and the bill',
    emoji: '🍽️',
    words: [
      { it: 'Vorrei', tr: 'I would like', phonetic: 'vor-rey' },
      { it: 'Acqua', tr: 'Water', phonetic: 'ak-kua' },
      { it: 'Naturale', tr: 'Still', phonetic: 'natu-ra-le' },
      { it: 'Frizzante', tr: 'Sparkling', phonetic: 'frit-tsan-te' },
      { it: 'Il conto', tr: 'The bill', phonetic: 'il kon-to' },
      { it: 'Buon appetito', tr: 'Enjoy your meal', phonetic: 'buon appetito' },
    ],
    badge: { id: 'node-restoran', name: 'Foodie Traveler', icon: '🍝', color: '#b91c1c' },
  },
  {
    id: 'ulasim',
    title: 'Transport',
    subtitle: 'Taxi, tickets and asking directions',
    emoji: '🚕',
    words: [
      { it: 'Taxi', tr: 'Taxi', phonetic: 'taksi' },
      { it: 'Stazione', tr: 'Train station', phonetic: 'statsyone' },
      { it: 'Biglietto', tr: 'Ticket', phonetic: 'bilyetto' },
      { it: 'Fermata', tr: 'Stop', phonetic: 'fermata' },
      { it: 'A destra', tr: 'Right', phonetic: 'a destra' },
      { it: 'A sinistra', tr: 'Left', phonetic: 'a sinistra' },
    ],
    badge: { id: 'node-ulasim', name: 'Road Master', icon: '🚕', color: '#0f766e' },
  },
  {
    id: 'eczane',
    title: 'Pharmacy',
    subtitle: 'Health and urgent needs',
    emoji: '💊',
    words: [
      { it: 'Farmacia', tr: 'Pharmacy', phonetic: 'farm-açia' },
      { it: 'Ricetta', tr: 'Prescription', phonetic: 'riçetta' },
      { it: 'Mal di testa', tr: 'Headache', phonetic: 'mal di testa' },
      { it: 'Cerotto', tr: 'Bandage', phonetic: 'çerotto' },
      { it: 'Tosse', tr: 'Cough', phonetic: 'tosse' },
      { it: 'Aiuto', tr: 'Help', phonetic: 'ayuto' },
    ],
    badge: { id: 'node-eczane', name: 'Health Hero', icon: '💊', color: '#0d9488' },
  },
  {
    id: 'otel',
    title: 'Hotel',
    subtitle: 'Reservations and comfort',
    emoji: '🏨',
    words: [
      { it: 'Prenotazione', tr: 'Reservation', phonetic: 'prenotatsyone' },
      { it: 'Camera', tr: 'Room', phonetic: 'kamera' },
      { it: 'Chiave', tr: 'Key', phonetic: 'kiave' },
      { it: 'Colazione', tr: 'Breakfast', phonetic: 'kolatsyone' },
      { it: 'Wi-Fi', tr: 'Wi-Fi', phonetic: 'vay-fay' },
      { it: 'Check-out', tr: 'Check-out', phonetic: 'çek-aut' },
    ],
    badge: { id: 'node-otel', name: 'Comfort Seeker', icon: '🏨', color: '#7c3aed' },
  },
  {
    id: 'alisveris',
    title: 'Shopping',
    subtitle: 'Asking prices and paying',
    emoji: '🛍️',
    words: [
      { it: 'Quanto costa?', tr: 'How much?', phonetic: 'kuanto kosta' },
      { it: 'Sconto', tr: 'Discount', phonetic: 'skonto' },
      { it: 'Taglia', tr: 'Size', phonetic: 'talya' },
      { it: 'Carta', tr: 'Credit card', phonetic: 'karta' },
      { it: 'Contanti', tr: 'Cash', phonetic: 'kontanti' },
      { it: 'Scontrino', tr: 'Receipt', phonetic: 'skontrino' },
    ],
    badge: { id: 'node-alisveris', name: 'Bargainer', icon: '🛍️', color: '#d97706' },
  },
]

export const LEVEL_BADGES: Record<string, Badge> = {
  A1: { id: 'level-a1', name: 'First Steps', icon: '🌱', color: '#0d9488' },
  A2: { id: 'level-a2', name: 'Level Explorer', icon: '🧭', color: '#2563eb' },
  B1: { id: 'level-b1', name: 'Fluent Traveler', icon: '🚀', color: '#b91c1c' },
}

export const PRACTICE_BADGE: Badge = {
  id: 'practice-prova',
  name: 'Practice Champion',
  icon: '🎭',
  color: '#d97706',
}

export type DailyOption = {
  text: string
  meaning: string
  reply: string
  replyTr: string
}

export type DailyActivity = {
  key: string
  label: string
  emoji: string
  chip: string
  title: string
  intro: string
  dialogue: { speaker: string; text: string; tr: string }[]
  options: DailyOption[]
  culturalNote: string
  micSample: string
  partner: string
}

export const DAILY_ACTIVITIES: DailyActivity[] = [
  {
    key: 'su',
    label: 'Order water',
    emoji: '💧',
    chip: 'I will order water at a restaurant',
    title: 'Ordering water at a restaurant',
    intro:
      'The waiter comes to the table. In Italy, knowing the difference between “naturale” and “frizzante” makes ordering water much easier. Let us see what he will ask you.',
    dialogue: [
      {
        speaker: 'Waiter',
        text: 'Acqua del rubinetto o in bottiglia: naturale o frizzante?',
        tr: 'Tap water or bottled water: still or sparkling?',
      },
      {
        speaker: 'Waiter',
        text: 'Desidera anche del ghiaccio e un limone?',
        tr: 'Would you also like ice and lemon?',
      },
    ],
    options: [
      {
        text: 'Naturale, per favore.',
        meaning: 'Still, please.',
        reply: 'Naturale, per favore. Un po’ di ghiaccio, grazie.',
        replyTr: 'Still, please. A little ice, thanks.',
      },
      {
        text: 'Frizzante, per favore.',
        meaning: 'Sparkling, please.',
        reply: 'Frizzante, per favore. Senza limone, grazie.',
        replyTr: 'Sparkling, please. No lemon, thanks.',
      },
      {
        text: 'Del rubinetto, va bene.',
        meaning: 'Tap water is fine.',
        reply: 'Del rubinetto va bene, grazie. Un bicchiere, per favore.',
        replyTr: 'Tap water is fine, thanks. One glass, please.',
      },
    ],
    culturalNote:
      'Tap water is usually drinkable in Italy. In restaurants bottled water is charged and the still/sparkling choice is standard. “Acqua naturale” means still, “frizzante” means sparkling.',
    micSample: 'Naturale, per favore. Un po’ di ghiaccio, grazie.',
    partner: 'Waiter',
  },
  {
    key: 'kahve',
    label: 'Order coffee',
    emoji: '☕',
    chip: 'I will order coffee',
    title: 'Ordering coffee from a barista',
    intro:
      'In Italy, when you say “caffè” you get an espresso. If you want a coffee with milk, you need to say so clearly. The barista may also ask whether you will drink it standing or seated.',
    dialogue: [
      {
        speaker: 'Barista',
        text: 'Buongiorno! Un caffè? Al banco o al tavolo?',
        tr: 'Good morning! A coffee? Standing or at a table?',
      },
      {
        speaker: 'Barista',
        text: 'Lo vuole macchiato o con latte?',
        tr: 'Would you like it macchiato or with milk?',
      },
    ],
    options: [
      {
        text: 'Un caffè, al banco, per favore.',
        meaning: 'One espresso, standing, please.',
        reply: 'Un caffè al banco, per favore. Grazie!',
        replyTr: 'One espresso standing, please. Thanks!',
      },
      {
        text: 'Un cappuccino, al tavolo.',
        meaning: 'One cappuccino, at a table.',
        reply: 'Un cappuccino al tavolo, per favore.',
        replyTr: 'One cappuccino at a table, please.',
      },
      {
        text: 'Un macchiato, senza zucchero.',
        meaning: 'One macchiato, no sugar.',
        reply: 'Un macchiato senza zucchero, grazie.',
        replyTr: 'One macchiato, no sugar, thanks.',
      },
    ],
    culturalNote:
      'In Italy it is not customary to drink cappuccino in the afternoon; locals usually prefer espresso. Drinking standing can be cheaper than at a table.',
    micSample: 'Un caffè al banco, per favore. Grazie!',
    partner: 'Barista',
  },
  {
    key: 'taksi',
    label: 'Take a taxi',
    emoji: '🚕',
    chip: 'I will take a taxi',
    title: 'Talking to a taxi driver',
    intro:
      'When you get in a taxi, the driver asks where you are going. A short, clear answer is enough; you can ask him to say the address slowly.',
    dialogue: [
      {
        speaker: 'Driver',
        text: 'Buonasera, dove andiamo?',
        tr: 'Good evening, where are we going?',
      },
      {
        speaker: 'Driver',
        text: 'È la prima volta a Roma?',
        tr: 'Is this your first time in Rome?',
      },
    ],
    options: [
      {
        text: 'Al centro, per favore.',
        meaning: 'To the center, please.',
        reply: 'Al centro, per favore. Mi porta in Via del Corso?',
        replyTr: 'To the center, please. Could you take me to Via del Corso?',
      },
      {
        text: 'Alla stazione Termini.',
        meaning: 'To Termini station.',
        reply: 'Alla stazione Termini, per favore. Quanto costa?',
        replyTr: 'To Termini station, please. How much does it cost?',
      },
      {
        text: 'Può andare più piano?',
        meaning: 'Could you go more slowly?',
        reply: 'Può andare più piano, per favore?',
        replyTr: 'Could you go more slowly, please?',
      },
    ],
    culturalNote:
      'Taxis in Rome are white and usually use a meter. It is a good habit to ask for an estimated fare before getting in and to check whether cards are accepted.',
    micSample: 'Al centro, per favore. Mi porta in Via del Corso?',
    partner: 'Driver',
  },
  {
    key: 'eczane',
    label: 'Buy medicine at a pharmacy',
    emoji: '💊',
    chip: 'I will buy medicine at a pharmacy',
    title: 'Buying medicine at a pharmacy',
    intro:
      'The pharmacist first asks whether you have a prescription. You can describe your symptom simply and ask for an over-the-counter recommendation.',
    dialogue: [
      {
        speaker: 'Pharmacist',
        text: 'Buongiorno, ha una ricetta?',
        tr: 'Good morning, do you have a prescription?',
      },
      {
        speaker: 'Pharmacist',
        text: 'Che sintomi ha?',
        tr: 'What symptoms do you have?',
      },
    ],
    options: [
      {
        text: 'Ho mal di testa.',
        meaning: 'I have a headache.',
        reply: 'Ho mal di testa. Avete qualcosa senza ricetta?',
        replyTr: 'I have a headache. Do you have anything without a prescription?',
      },
      {
        text: 'Ho mal di gola e tosse.',
        meaning: 'My throat hurts and I have a cough.',
        reply: 'Ho mal di gola e tosse. Cosa mi consiglia?',
        replyTr: 'My throat hurts and I have a cough. What do you recommend?',
      },
      {
        text: 'Mi serve un cerotto.',
        meaning: 'I need a bandage.',
        reply: 'Mi serve un cerotto, per favore.',
        replyTr: 'I need a bandage, please.',
      },
    ],
    culturalNote:
      'Pharmacies in Italy are recognized by a green cross sign. The night pharmacy on duty is called “farmacia di turno”. Simple medicines can be bought without a prescription.',
    micSample: 'Ho mal di testa. Avete qualcosa senza ricetta?',
    partner: 'Pharmacist',
  },
]

export const FALLBACK_ACTIVITY: DailyActivity = {
  key: 'genel',
  label: 'General practice',
  emoji: '🗺️',
  chip: 'Free scenario',
  title: 'Travel scenario',
  intro:
    'We do not have a specific scenario for this situation, but you can practice with a typical travel dialogue. The person you talk to will be calm and helpful.',
  dialogue: [
    {
      speaker: 'Local',
      text: 'Buongiorno! Come posso aiutarla?',
      tr: 'Good morning! How can I help you?',
    },
    {
      speaker: 'Local',
      text: 'Vuole ripetere, per favore?',
      tr: 'Could you repeat that, please?',
    },
  ],
  options: [
    {
      text: 'Vorrei chiedere un’informazione.',
      meaning: 'I would like to ask for some information.',
      reply: 'Vorrei chiedere un’informazione, per favore.',
      replyTr: 'I would like to ask for some information, please.',
    },
    {
      text: 'Può parlare più lentamente?',
      meaning: 'Could you speak more slowly?',
      reply: 'Può parlare più lentamente, per favore?',
      replyTr: 'Could you speak more slowly, please?',
    },
    {
      text: 'Grazie mille, molto gentile.',
      meaning: 'Thank you very much, you are very kind.',
      reply: 'Grazie mille, molto gentile!',
      replyTr: 'Thank you very much, you are very kind!',
    },
  ],
  culturalNote:
    'Polite requests in Italy start with “Vorrei…” or “Per favore”. When you do not understand, saying “Può ripetere?” is always acceptable.',
  micSample: 'Vorrei chiedere un’informazione, per favore.',
  partner: 'Local',
}

export function findDailyActivity(input: string): DailyActivity {
  const text = input.toLocaleLowerCase('en-US')
  if (/su|acqua|içecek|bottle|şişe/.test(text)) return DAILY_ACTIVITIES[0]
  if (/kahve|espresso|caffè|caffe|kapuçino|cappuccino/.test(text)) return DAILY_ACTIVITIES[1]
  if (/taksi|taxi|araç|şoför|sofor|ulaşım|ulasim/.test(text)) return DAILY_ACTIVITIES[2]
  if (/eczane|ilaç|ilac|ağrı|agri|reçete|recete|farmacia/.test(text)) return DAILY_ACTIVITIES[3]
  return FALLBACK_ACTIVITY
}

export function activityByKey(key: string): DailyActivity {
  return DAILY_ACTIVITIES.find((activity) => activity.key === key) ?? DAILY_ACTIVITIES[0]
}

export type AiFlowMessage = { speaker: string; text: string; tr: string }

export const AI_FLOWS: Record<string, AiFlowMessage[]> = {
  su: [
    { speaker: 'Waiter', text: 'Buonasera! Benvenuta. Cosa desidera da bere?', tr: 'Good evening! Welcome. What would you like to drink?' },
    { speaker: 'Waiter', text: 'Perfetto. La preferisce naturale o frizzante?', tr: 'Perfect. Would you prefer still or sparkling?' },
    { speaker: 'Waiter', text: 'Ottima scelta. Desidera ghiaccio e limone?', tr: 'Great choice. Would you like ice and lemon?' },
    { speaker: 'Waiter', text: 'Arrivo subito. Qualcosa da mangiare?', tr: 'Coming right away. Would you like something to eat?' },
    { speaker: 'Waiter', text: 'Grazie a lei! Buon appetito.', tr: 'Thank you! Enjoy your meal.' },
  ],
  kahve: [
    { speaker: 'Barista', text: 'Buongiorno! Cosa le porto?', tr: 'Good morning! What can I bring you?' },
    { speaker: 'Barista', text: 'Al banco o al tavolo?', tr: 'Standing or at a table?' },
    { speaker: 'Barista', text: 'Lo vuole con zucchero?', tr: 'Would you like it with sugar?' },
    { speaker: 'Barista', text: 'Qualcos’altro? Un cornetto?', tr: 'Anything else? A croissant?' },
    { speaker: 'Barista', text: 'Ecco a lei. Buona giornata!', tr: 'Here you are. Have a good day!' },
  ],
  taksi: [
    { speaker: 'Driver', text: 'Buonasera, dove andiamo?', tr: 'Good evening, where are we going?' },
    { speaker: 'Driver', text: 'Certo. È la prima volta a Roma?', tr: 'Of course. Is this your first time in Rome?' },
    { speaker: 'Driver', text: 'Il traffico è intenso oggi. Va bene?', tr: 'Traffic is heavy today. Is that okay?' },
    { speaker: 'Driver', text: 'Pagamento in contanti o con carta?', tr: 'Payment in cash or by card?' },
    { speaker: 'Driver', text: 'Eccoci arrivati. Sono dodici euro.', tr: 'Here we are. Twelve euros.' },
  ],
  eczane: [
    { speaker: 'Pharmacist', text: 'Buongiorno, come posso aiutarla?', tr: 'Good morning, how can I help you?' },
    { speaker: 'Pharmacist', text: 'Ha una ricetta medica?', tr: 'Do you have a medical prescription?' },
    { speaker: 'Pharmacist', text: 'Da quanto tempo ha questo sintomo?', tr: 'How long have you had this symptom?' },
    { speaker: 'Pharmacist', text: 'Le consiglio questo, due volte al giorno.', tr: 'I recommend this, twice a day.' },
    { speaker: 'Pharmacist', text: 'Sono otto euro. Guarisci presto!', tr: 'Eight euros. Get well soon!' },
  ],
  genel: [
    { speaker: 'Local', text: 'Buongiorno! Come posso aiutarla?', tr: 'Good morning! How can I help you?' },
    { speaker: 'Local', text: 'Certo, mi dica pure.', tr: 'Of course, go ahead.' },
    { speaker: 'Local', text: 'Vuole che ripeta più lentamente?', tr: 'Would you like me to repeat that more slowly?' },
    { speaker: 'Local', text: 'Capisco. Altro da chiedere?', tr: 'I understand. Is there anything else you would like to ask?' },
    { speaker: 'Local', text: 'Grazie a lei. Buona giornata!', tr: 'Thank you. Have a good day!' },
  ],
}

const NATURAL_ALTERNATIVES: Record<string, string> = {
  su: 'Vorrei dell’acqua naturale, per favore.',
  kahve: 'Un caffè al banco, per favore.',
  taksi: 'Mi porta in centro, per favore?',
  eczane: 'Ho mal di testa, avete qualcosa senza ricetta?',
  genel: 'Vorrei chiedere un’informazione, per favore.',
}

export type PracticeFeedback = {
  grammarOk: boolean
  grammarNote: string
  correction: string
  pronunciation: number
  structure: string
  natural: string
}

export function buildFeedback(userText: string, activityKey: string): PracticeFeedback {
  const text = userText.trim()
  const lower = text.toLocaleLowerCase('it-IT')
  const polite = /per favore|grazie|vorrei|mi scusi|può|puo/i.test(lower)
  const italianish = /[a-zàèéìòù]/i.test(lower) && text.length >= 4
  const scrambled = /^(.)\1{2,}/.test(lower) || /asdf|qwer/i.test(lower)
  const grammarOk = italianish && !scrambled
  const seed = [...text].reduce((total, char) => total + char.charCodeAt(0), 0)
  const pronunciation = Math.min(
    96,
    62 + (seed % 19) + (polite ? 6 : 0) + Math.min(8, Math.floor(text.length / 6)),
  )
  const correction = grammarOk
    ? text.charAt(0).toLocaleUpperCase('it-IT') + text.slice(1)
    : 'Vorrei dell’acqua naturale, per favore.'
  const grammarNote = grammarOk
    ? polite
      ? 'Your verb conjugation is correct and you used a polite phrase.'
      : 'A clear sentence. Adding “Per favore” makes it more polite.'
    : 'The sentence looks incomplete. Complete it with the “Vorrei … per favore” pattern.'
  const structure = polite
    ? 'The order of verb + object + polite phrase is correct.'
    : 'Put the request verb first: “Vorrei + object + per favore”.'
  return {
    grammarOk,
    grammarNote,
    correction,
    pronunciation,
    structure,
    natural: NATURAL_ALTERNATIVES[activityKey] ?? NATURAL_ALTERNATIVES.genel,
  }
}
