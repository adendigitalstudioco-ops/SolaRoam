export type LessonWord = {
  text: string
  reading: string
  meaning: string
}

export type LessonSentenceWord = LessonWord

export type LessonSentence = {
  text: string
  reading: string
  meaning: string
  words: LessonSentenceWord[]
}

export type RoadmapLesson = {
  slogan: string
  words: LessonWord[]
  sentences: LessonSentence[]
}

export type RoadmapNodeMeta = {
  id: string
  title: string
  subtitle: string
  emoji: string
  level: number
}

export const ROADMAP_LESSON_NODES: RoadmapNodeMeta[] = [
  { id: 'selamlasma', title: 'Greetings', subtitle: 'First impressions and polite phrases', emoji: '👋', level: 1 },
  { id: 'restoran', title: 'Restaurant', subtitle: 'Ordering, water and the bill', emoji: '🍽️', level: 2 },
  { id: 'ulasim', title: 'Transport', subtitle: 'Taxi, tickets and stops', emoji: '🚕', level: 3 },
  { id: 'alisveris', title: 'Shopping', subtitle: 'Asking prices and paying', emoji: '🛍️', level: 2 },
  { id: 'otel', title: 'Hotel', subtitle: 'Reservations and comfort', emoji: '🏨', level: 3 },
  { id: 'acil', title: 'Emergency', subtitle: 'Help and safety', emoji: '🚨', level: 2 },
  { id: 'sayilar', title: 'Numbers', subtitle: 'Prices, times and amounts', emoji: '🔢', level: 3 },
  { id: 'yon', title: 'Directions', subtitle: 'Ask for and give directions', emoji: '🧭', level: 2 },
]

export const SPEECH_LANG: Record<string, string> = {
  İngilizce: 'en-US',
  Japonca: 'ja-JP',
  Fransızca: 'fr-FR',
  İspanyolca: 'es-ES',
  Almanca: 'de-DE',
  İtalyanca: 'it-IT',
  Korece: 'ko-KR',
  Çince: 'zh-CN',
  Arapça: 'ar-SA',
  Rusça: 'ru-RU',
  Portekizce: 'pt-PT',
  Yunanca: 'el-GR',
}

export function getSpeechLang(languageId: string): string {
  return SPEECH_LANG[languageId] ?? 'en-US'
}

export function isCjkLanguage(languageId: string): boolean {
  return languageId === 'Japonca' || languageId === 'Çince'
}

const JA_LESSONS: Record<string, RoadmapLesson> = {
  selamlasma: {
    slogan: 'Start with the basics.',
    words: [
      { text: 'こんにちは', reading: 'konnichiwa', meaning: 'hello' },
      { text: 'おはよう', reading: 'ohayou', meaning: 'good morning' },
      { text: 'こんばんは', reading: 'konbanwa', meaning: 'good evening' },
      { text: 'ありがとう', reading: 'arigatou', meaning: 'thanks' },
      { text: 'お願いします', reading: 'onegaishimasu', meaning: 'please' },
      { text: 'はい', reading: 'hai', meaning: 'yes' },
      { text: 'いいえ', reading: 'iie', meaning: 'no' },
      { text: 'さようなら', reading: 'sayounara', meaning: 'goodbye' },
    ],
    sentences: [
      {
        text: 'こんにちは、お元気ですか？',
        reading: 'Konnichiwa, o-genki desu ka?',
        meaning: 'Hello, how are you?',
        words: [
          { text: 'こんにちは、', reading: 'konnichiwa', meaning: 'hello' },
          { text: 'お元気', reading: 'o-genki', meaning: 'good / healthy' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: 'おはようございます。',
        reading: 'Ohayou gozaimasu.',
        meaning: 'Good morning.',
        words: [
          { text: 'おはよう', reading: 'ohayou', meaning: 'good morning' },
          { text: 'ございます', reading: 'gozaimasu', meaning: 'politeness suffix' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'ありがとうございます。',
        reading: 'Arigatou gozaimasu.',
        meaning: 'Thank you.',
        words: [
          { text: 'ありがとう', reading: 'arigatou', meaning: 'thanks' },
          { text: 'ございます', reading: 'gozaimasu', meaning: 'politeness suffix' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'すみません、お願いします。',
        reading: 'Sumimasen, onegaishimasu.',
        meaning: 'Excuse me, please.',
        words: [
          { text: 'すみません', reading: 'sumimasen', meaning: 'excuse me' },
          { text: '、', reading: '—', meaning: 'comma' },
          { text: 'お願いします', reading: 'onegaishimasu', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'さようなら、またね。',
        reading: 'Sayounara, mata ne.',
        meaning: 'Goodbye, see you.',
        words: [
          { text: 'さようなら', reading: 'sayounara', meaning: 'goodbye' },
          { text: '、', reading: '—', meaning: 'comma' },
          { text: 'また', reading: 'mata', meaning: 'again' },
          { text: 'ね', reading: 'ne', meaning: 'right? (tag particle)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  restoran: {
    slogan: 'The finer points of ordering.',
    words: [
      { text: '水', reading: 'mizu', meaning: 'water' },
      { text: 'メニュー', reading: 'menyuu', meaning: 'menu' },
      { text: '注文', reading: 'chuumon', meaning: 'order' },
      { text: 'お会計', reading: 'okaikei', meaning: 'bill' },
      { text: 'おいしい', reading: 'oishii', meaning: 'delicious' },
      { text: 'フォーク', reading: 'fooku', meaning: 'fork' },
      { text: 'ナイフ', reading: 'naifu', meaning: 'knife' },
      { text: 'おすすめ', reading: 'osusume', meaning: 'recommendation' },
    ],
    sentences: [
      {
        text: '水をください。',
        reading: 'Mizu o kudasai.',
        meaning: 'Water, please.',
        words: [
          { text: '水', reading: 'mizu', meaning: 'water' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: 'ください', reading: 'kudasai', meaning: 'please give me' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'メニューを見せてください。',
        reading: 'Menyuu o misete kudasai.',
        meaning: 'Please show the menu.',
        words: [
          { text: 'メニュー', reading: 'menyuu', meaning: 'menu' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: '見せて', reading: 'misete', meaning: 'show' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'お会計をお願いします。',
        reading: 'Okaikei o onegaishimasu.',
        meaning: 'Can I have the bill?',
        words: [
          { text: 'お会計', reading: 'okaikei', meaning: 'bill' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: 'お願いします', reading: 'onegaishimasu', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'これはおいしいです。',
        reading: 'Kore wa oishii desu.',
        meaning: 'This is delicious.',
        words: [
          { text: 'これ', reading: 'kore', meaning: 'this' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: 'おいしい', reading: 'oishii', meaning: 'delicious' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'おすすめは何ですか？',
        reading: 'Osusume wa nan desu ka?',
        meaning: 'What do you recommend?',
        words: [
          { text: 'おすすめ', reading: 'osusume', meaning: 'recommendation' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: '何', reading: 'nan', meaning: 'what' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
    ],
  },
  ulasim: {
    slogan: 'Easily from place to place.',
    words: [
      { text: '電車', reading: 'densha', meaning: 'train' },
      { text: 'バス', reading: 'basu', meaning: 'bus' },
      { text: 'タクシー', reading: 'takushii', meaning: 'taxi' },
      { text: '駅', reading: 'eki', meaning: 'station' },
      { text: '切符', reading: 'kippu', meaning: 'ticket' },
      { text: '空港', reading: 'kuukou', meaning: 'airport' },
      { text: '右', reading: 'migi', meaning: 'right' },
      { text: '左', reading: 'hidari', meaning: 'left' },
    ],
    sentences: [
      {
        text: '駅はどこですか？',
        reading: 'Eki wa doko desu ka?',
        meaning: 'Where is the station?',
        words: [
          { text: '駅', reading: 'eki', meaning: 'station' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: 'どこ', reading: 'doko', meaning: 'where' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: 'タクシーを呼んでください。',
        reading: 'Takushii o yonde kudasai.',
        meaning: 'Please call a taxi.',
        words: [
          { text: 'タクシー', reading: 'takushii', meaning: 'taxi' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: '呼んで', reading: 'yonde', meaning: 'call' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '切符はいくらですか？',
        reading: 'Kippu wa ikura desu ka?',
        meaning: 'How much is a ticket?',
        words: [
          { text: '切符', reading: 'kippu', meaning: 'ticket' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: 'いくら', reading: 'ikura', meaning: 'how much' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: '空港まで行きたいです。',
        reading: 'Kuukou made ikitai desu.',
        meaning: 'I want to go to the airport.',
        words: [
          { text: '空港', reading: 'kuukou', meaning: 'airport' },
          { text: 'まで', reading: 'made', meaning: 'until / up to' },
          { text: '行きたい', reading: 'ikitai', meaning: 'I want to go' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '右に曲がってください。',
        reading: 'Migi ni magatte kudasai.',
        meaning: 'Please turn right.',
        words: [
          { text: '右', reading: 'migi', meaning: 'right' },
          { text: 'に', reading: 'ni', meaning: 'direction particle' },
          { text: '曲がって', reading: 'magatte', meaning: 'turn' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  alisveris: {
    slogan: 'Ask the price, be ready to bargain.',
    words: [
      { text: '店', reading: 'mise', meaning: 'shop' },
      { text: '値段', reading: 'nedan', meaning: 'price' },
      { text: '円', reading: 'en', meaning: 'yen' },
      { text: '現金', reading: 'genkin', meaning: 'cash' },
      { text: 'カード', reading: 'kaado', meaning: 'card' },
      { text: '安い', reading: 'yasui', meaning: 'cheap' },
      { text: '高い', reading: 'takai', meaning: 'expensive' },
      { text: '袋', reading: 'fukuro', meaning: 'bag' },
    ],
    sentences: [
      {
        text: 'これはいくらですか？',
        reading: 'Kore wa ikura desu ka?',
        meaning: 'How much is this?',
        words: [
          { text: 'これ', reading: 'kore', meaning: 'this' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: 'いくら', reading: 'ikura', meaning: 'how much' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: 'カードで払えますか？',
        reading: 'Kaado de haraemasu ka?',
        meaning: 'Can I pay by card?',
        words: [
          { text: 'カード', reading: 'kaado', meaning: 'card' },
          { text: 'で', reading: 'de', meaning: 'with' },
          { text: '払えます', reading: 'haraemasu', meaning: 'I can pay' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: '少し安くなりますか？',
        reading: 'Sukoshi yasuku narimasu ka?',
        meaning: 'Can it be a little cheaper?',
        words: [
          { text: '少し', reading: 'sukoshi', meaning: 'a little' },
          { text: '安く', reading: 'yasuku', meaning: 'cheaply' },
          { text: 'なります', reading: 'narimasu', meaning: 'works' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: 'これをください。',
        reading: 'Kore o kudasai.',
        meaning: 'I will take this.',
        words: [
          { text: 'これ', reading: 'kore', meaning: 'this' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: 'ください', reading: 'kudasai', meaning: 'please give me' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '袋をください。',
        reading: 'Fukuro o kudasai.',
        meaning: 'A bag, please.',
        words: [
          { text: '袋', reading: 'fukuro', meaning: 'bag' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: 'ください', reading: 'kudasai', meaning: 'please give me' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  otel: {
    slogan: 'Make your stay comfortable.',
    words: [
      { text: '予約', reading: 'yoyaku', meaning: 'reservation' },
      { text: '部屋', reading: 'heya', meaning: 'room' },
      { text: '鍵', reading: 'kagi', meaning: 'key' },
      { text: '朝食', reading: 'choushoku', meaning: 'breakfast' },
      { text: 'チェックイン', reading: 'chekku in', meaning: 'check-in' },
      { text: 'チェックアウト', reading: 'chekku auto', meaning: 'check-out' },
      { text: 'ベッド', reading: 'beddo', meaning: 'bed' },
      { text: 'Wi-Fi', reading: 'waifai', meaning: 'Wi-Fi' },
    ],
    sentences: [
      {
        text: '予約しています。',
        reading: 'Yoyaku shite imasu.',
        meaning: 'I have a reservation.',
        words: [
          { text: '予約', reading: 'yoyaku', meaning: 'reservation' },
          { text: 'して', reading: 'shite', meaning: 'by doing' },
          { text: 'います', reading: 'imasu', meaning: '-ing (ongoing)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '部屋を見せてください。',
        reading: 'Heya o misete kudasai.',
        meaning: 'Can you show me the room?',
        words: [
          { text: '部屋', reading: 'heya', meaning: 'room' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: '見せて', reading: 'misete', meaning: 'show' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '鍵をなくしました。',
        reading: 'Kagi o nakushimashita.',
        meaning: 'I lost my key.',
        words: [
          { text: '鍵', reading: 'kagi', meaning: 'key' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: 'なくしました', reading: 'nakushimashita', meaning: 'I lost' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '朝食は何時ですか？',
        reading: 'Choushoku wa nanji desu ka?',
        meaning: 'What time is breakfast?',
        words: [
          { text: '朝食', reading: 'choushoku', meaning: 'breakfast' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: '何時', reading: 'nanji', meaning: 'what time' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: 'チェックアウトは十一時です。',
        reading: 'Chekku auto wa juuichi-ji desu.',
        meaning: 'Check-out is at eleven.',
        words: [
          { text: 'チェックアウト', reading: 'chekku auto', meaning: 'check-out' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: '十一時', reading: 'juuichi-ji', meaning: 'eleven' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  acil: {
    slogan: 'The right words in tough moments.',
    words: [
      { text: '助けて', reading: 'tasukete', meaning: 'help' },
      { text: '病院', reading: 'byouin', meaning: 'hospital' },
      { text: '警察', reading: 'keisatsu', meaning: 'police' },
      { text: '救急車', reading: 'kyuukyuusha', meaning: 'ambulance' },
      { text: '薬', reading: 'kusuri', meaning: 'medicine' },
      { text: '痛い', reading: 'itai', meaning: 'it hurts' },
      { text: '財布', reading: 'saifu', meaning: 'wallet' },
      { text: 'なくした', reading: 'nakushita', meaning: 'I lost' },
    ],
    sentences: [
      {
        text: '助けてください！',
        reading: 'Tasukete kudasai!',
        meaning: 'Please help!',
        words: [
          { text: '助けて', reading: 'tasukete', meaning: 'help' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '！', reading: '—', meaning: 'exclamation mark' },
        ],
      },
      {
        text: '病院はどこですか？',
        reading: 'Byouin wa doko desu ka?',
        meaning: 'Where is the hospital?',
        words: [
          { text: '病院', reading: 'byouin', meaning: 'hospital' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: 'どこ', reading: 'doko', meaning: 'where' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: '救急車を呼んでください。',
        reading: 'Kyuukyuusha o yonde kudasai.',
        meaning: 'Call an ambulance.',
        words: [
          { text: '救急車', reading: 'kyuukyuusha', meaning: 'ambulance' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: '呼んで', reading: 'yonde', meaning: 'call' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '財布をなくしました。',
        reading: 'Saifu o nakushimashita.',
        meaning: 'I lost my wallet.',
        words: [
          { text: '財布', reading: 'saifu', meaning: 'wallet' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: 'なくしました', reading: 'nakushimashita', meaning: 'I lost' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '頭が痛いです。',
        reading: 'Atama ga itai desu.',
        meaning: 'I have a headache.',
        words: [
          { text: '頭', reading: 'atama', meaning: 'head' },
          { text: 'が', reading: 'ga', meaning: 'subject particle' },
          { text: '痛い', reading: 'itai', meaning: 'it hurts' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  sayilar: {
    slogan: 'Numbers come in handy everywhere.',
    words: [
      { text: '一', reading: 'ichi', meaning: 'a / one' },
      { text: '二', reading: 'ni', meaning: 'two' },
      { text: '三', reading: 'san', meaning: 'three' },
      { text: '四', reading: 'yon', meaning: 'four' },
      { text: '五', reading: 'go', meaning: 'five' },
      { text: '十', reading: 'juu', meaning: 'ten' },
      { text: '百', reading: 'hyaku', meaning: 'hundred' },
      { text: '千', reading: 'sen', meaning: 'thousand' },
    ],
    sentences: [
      {
        text: '一つください。',
        reading: 'Hitotsu kudasai.',
        meaning: 'One, please.',
        words: [
          { text: '一つ', reading: 'hitotsu', meaning: 'one' },
          { text: 'ください', reading: 'kudasai', meaning: 'please give me' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '二人です。',
        reading: 'Futari desu.',
        meaning: 'We are two people.',
        words: [
          { text: '二人', reading: 'futari', meaning: 'two people' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '三千円です。',
        reading: 'Sanzen en desu.',
        meaning: 'Three thousand yen.',
        words: [
          { text: '三千', reading: 'sanzen', meaning: 'three thousand' },
          { text: '円', reading: 'en', meaning: 'yen' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '五時に会いましょう。',
        reading: 'Go-ji ni aimashou.',
        meaning: 'Let us meet at five.',
        words: [
          { text: '五時', reading: 'go-ji', meaning: 'five' },
          { text: 'に', reading: 'ni', meaning: 'at / in' },
          { text: '会いましょう', reading: 'aimashou', meaning: 'let us meet' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '百まで数えます。',
        reading: 'Hyaku made kazoemasu.',
        meaning: 'I can count to a hundred.',
        words: [
          { text: '百', reading: 'hyaku', meaning: 'hundred' },
          { text: 'まで', reading: 'made', meaning: 'until / up to' },
          { text: '数えます', reading: 'kazoemasu', meaning: 'I count' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  yon: {
    slogan: 'Short sentences to find your way.',
    words: [
      { text: '右', reading: 'migi', meaning: 'right' },
      { text: '左', reading: 'hidari', meaning: 'left' },
      { text: 'まっすぐ', reading: 'massugu', meaning: 'straight' },
      { text: '角', reading: 'kado', meaning: 'corner' },
      { text: '近い', reading: 'chikai', meaning: 'near' },
      { text: '遠い', reading: 'tooi', meaning: 'far' },
      { text: '信号', reading: 'shingou', meaning: 'traffic light' },
      { text: '曲がる', reading: 'magaru', meaning: 'to turn' },
    ],
    sentences: [
      {
        text: 'まっすぐ行ってください。',
        reading: 'Massugu itte kudasai.',
        meaning: 'Please go straight.',
        words: [
          { text: 'まっすぐ', reading: 'massugu', meaning: 'straight' },
          { text: '行って', reading: 'itte', meaning: 'go' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '右に曲がってください。',
        reading: 'Migi ni magatte kudasai.',
        meaning: 'Turn right.',
        words: [
          { text: '右', reading: 'migi', meaning: 'right' },
          { text: 'に', reading: 'ni', meaning: 'direction particle' },
          { text: '曲がって', reading: 'magatte', meaning: 'turn' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '二つ目の角を左です。',
        reading: 'Futatsume no kado o hidari desu.',
        meaning: 'Left at the second corner.',
        words: [
          { text: '二つ目', reading: 'futatsume', meaning: 'second' },
          { text: 'の', reading: 'no', meaning: 'possessive suffix' },
          { text: '角', reading: 'kado', meaning: 'corner' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: '左', reading: 'hidari', meaning: 'left' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: '駅は近いですか？',
        reading: 'Eki wa chikai desu ka?',
        meaning: 'Is the station near?',
        words: [
          { text: '駅', reading: 'eki', meaning: 'station' },
          { text: 'は', reading: 'wa', meaning: 'topic particle' },
          { text: '近い', reading: 'chikai', meaning: 'near' },
          { text: 'です', reading: 'desu', meaning: 'to be (polite)' },
          { text: 'か', reading: 'ka', meaning: 'question particle' },
          { text: '？', reading: '—', meaning: 'question mark' },
        ],
      },
      {
        text: '信号を過ぎてください。',
        reading: 'Shingou o sugite kudasai.',
        meaning: 'Pass the traffic light.',
        words: [
          { text: '信号', reading: 'shingou', meaning: 'traffic light' },
          { text: 'を', reading: 'o', meaning: 'object particle' },
          { text: '過ぎて', reading: 'sugite', meaning: 'pass' },
          { text: 'ください', reading: 'kudasai', meaning: 'please' },
          { text: '。', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
}

const EN_LESSONS: Record<string, RoadmapLesson> = {
  selamlasma: {
    slogan: 'Start with the basics.',
    words: [
      { text: 'Hello', reading: 'he-lou', meaning: 'hello' },
      { text: 'Good morning', reading: 'gud mor-ning', meaning: 'good morning' },
      { text: 'Good evening', reading: 'gud iv-ning', meaning: 'good evening' },
      { text: 'Thank you', reading: 'thenk yu', meaning: 'thanks' },
      { text: 'Please', reading: 'pliiz', meaning: 'please' },
      { text: 'Yes', reading: 'yes', meaning: 'yes' },
      { text: 'No', reading: 'nou', meaning: 'no' },
      { text: 'Goodbye', reading: 'gud-bay', meaning: 'goodbye' },
    ],
    sentences: [
      {
        text: 'Hello, how are you?',
        reading: 'He-lou, hav ar yu?',
        meaning: 'Hello, how are you?',
        words: [
          { text: 'Hello,', reading: 'he-lou', meaning: 'hello' },
          { text: 'how', reading: 'hav', meaning: 'how' },
          { text: 'are', reading: 'ar', meaning: 'to be (are)' },
          { text: 'you?', reading: 'yu', meaning: 'you' },
        ],
      },
      {
        text: 'Good morning, everyone.',
        reading: 'Gud mor-ning, ev-ri-van.',
        meaning: 'Good morning, everyone.',
        words: [
          { text: 'Good', reading: 'gud', meaning: 'good' },
          { text: 'morning,', reading: 'mor-ning', meaning: 'morning' },
          { text: 'everyone', reading: 'ev-ri-van', meaning: 'everyone' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Thank you very much.',
        reading: 'Thenk yu ve-ri maç.',
        meaning: 'Thank you very much.',
        words: [
          { text: 'Thank', reading: 'thenk', meaning: 'thanks' },
          { text: 'you', reading: 'yu', meaning: 'to you' },
          { text: 'very', reading: 've-ri', meaning: 'very' },
          { text: 'much', reading: 'maç', meaning: 'much' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Excuse me, please.',
        reading: 'Eks-kyuz mi, pliiz.',
        meaning: 'Excuse me, please.',
        words: [
          { text: 'Excuse', reading: 'eks-kyuz', meaning: 'to forgive' },
          { text: 'me,', reading: 'mi', meaning: 'me' },
          { text: 'please', reading: 'pliiz', meaning: 'please' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Goodbye, see you soon.',
        reading: 'Gud-bay, sii yu suun.',
        meaning: 'Goodbye, see you soon.',
        words: [
          { text: 'Goodbye,', reading: 'gud-bay', meaning: 'goodbye' },
          { text: 'see', reading: 'sii', meaning: 'to see' },
          { text: 'you', reading: 'yu', meaning: 'you' },
          { text: 'soon', reading: 'suun', meaning: 'soon' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  restoran: {
    slogan: 'The finer points of ordering.',
    words: [
      { text: 'Water', reading: 'vo-ter', meaning: 'water' },
      { text: 'Menu', reading: 'men-yu', meaning: 'menu' },
      { text: 'Order', reading: 'or-der', meaning: 'order' },
      { text: 'Bill', reading: 'bil', meaning: 'bill' },
      { text: 'Delicious', reading: 'di-li-şıs', meaning: 'delicious' },
      { text: 'Fork', reading: 'fork', meaning: 'fork' },
      { text: 'Knife', reading: 'nayf', meaning: 'knife' },
      { text: 'Recommendation', reading: 're-ko-men-dey-şın', meaning: 'recommendation' },
    ],
    sentences: [
      {
        text: 'Water, please.',
        reading: 'Vo-ter, pliiz.',
        meaning: 'Water, please.',
        words: [
          { text: 'Water,', reading: 'vo-ter', meaning: 'water' },
          { text: 'please', reading: 'pliiz', meaning: 'please' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Can I see the menu?',
        reading: 'Ken ay sii dı men-yu?',
        meaning: 'Can I see the menu?',
        words: [
          { text: 'Can', reading: 'ken', meaning: 'can' },
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'see', reading: 'sii', meaning: 'to see' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'menu?', reading: 'men-yu', meaning: 'menu' },
        ],
      },
      {
        text: 'The food is delicious.',
        reading: 'Dı fuud iz di-li-şıs.',
        meaning: 'The food is delicious.',
        words: [
          { text: 'The', reading: 'dı', meaning: 'definite article' },
          { text: 'food', reading: 'fuud', meaning: 'food' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'delicious', reading: 'di-li-şıs', meaning: 'delicious' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Could we have the bill?',
        reading: 'Kud vi hev dı bil?',
        meaning: 'Could we have the bill?',
        words: [
          { text: 'Could', reading: 'kud', meaning: 'can (polite)' },
          { text: 'we', reading: 'vi', meaning: 'we' },
          { text: 'have', reading: 'hev', meaning: 'to take' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'bill?', reading: 'bil', meaning: 'bill' },
        ],
      },
      {
        text: 'What do you recommend?',
        reading: 'Vat du yu re-ko-mend?',
        meaning: 'What do you recommend?',
        words: [
          { text: 'What', reading: 'vat', meaning: 'what' },
          { text: 'do', reading: 'du', meaning: 'auxiliary verb' },
          { text: 'you', reading: 'yu', meaning: 'you' },
          { text: 'recommend?', reading: 're-ko-mend', meaning: 'to recommend' },
        ],
      },
    ],
  },
  ulasim: {
    slogan: 'Easily from place to place.',
    words: [
      { text: 'Train', reading: 'treyn', meaning: 'train' },
      { text: 'Bus', reading: 'bas', meaning: 'bus' },
      { text: 'Taxi', reading: 'tak-si', meaning: 'taxi' },
      { text: 'Station', reading: 'stey-şın', meaning: 'station' },
      { text: 'Ticket', reading: 'ti-kıt', meaning: 'ticket' },
      { text: 'Airport', reading: 'er-port', meaning: 'airport' },
      { text: 'Right', reading: 'rayt', meaning: 'right' },
      { text: 'Left', reading: 'left', meaning: 'left' },
    ],
    sentences: [
      {
        text: 'Where is the station?',
        reading: 'Ver iz dı stey-şın?',
        meaning: 'Where is the station?',
        words: [
          { text: 'Where', reading: 'ver', meaning: 'where' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'station?', reading: 'stey-şın', meaning: 'station' },
        ],
      },
      {
        text: 'How much is a ticket?',
        reading: 'Hav maç iz e ti-kıt?',
        meaning: 'How much is a ticket?',
        words: [
          { text: 'How', reading: 'hav', meaning: 'what' },
          { text: 'much', reading: 'maç', meaning: 'as much as' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'a', reading: 'e', meaning: 'a / one' },
          { text: 'ticket?', reading: 'ti-kıt', meaning: 'ticket' },
        ],
      },
      {
        text: 'I want to go to the airport.',
        reading: 'Ay vant tu gou tu dı er-port.',
        meaning: 'I want to go to the airport.',
        words: [
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'want', reading: 'vant', meaning: 'to want' },
          { text: 'to', reading: 'tu', meaning: 'to' },
          { text: 'go', reading: 'gou', meaning: 'to go' },
          { text: 'to', reading: 'tu', meaning: 'to' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'airport', reading: 'er-port', meaning: 'airport' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Please call a taxi.',
        reading: 'Pliiz kol e tak-si.',
        meaning: 'Please call a taxi.',
        words: [
          { text: 'Please', reading: 'pliiz', meaning: 'please' },
          { text: 'call', reading: 'kol', meaning: 'to call' },
          { text: 'a', reading: 'e', meaning: 'a / one' },
          { text: 'taxi', reading: 'tak-si', meaning: 'taxi' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Turn right, please.',
        reading: 'Törn rayt, pliiz.',
        meaning: 'Turn right, please.',
        words: [
          { text: 'Turn', reading: 'törn', meaning: 'to turn' },
          { text: 'right,', reading: 'rayt', meaning: 'right' },
          { text: 'please', reading: 'pliiz', meaning: 'please' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  alisveris: {
    slogan: 'Ask the price, be ready to bargain.',
    words: [
      { text: 'Shop', reading: 'şop', meaning: 'shop' },
      { text: 'Price', reading: 'prays', meaning: 'price' },
      { text: 'Cash', reading: 'keş', meaning: 'cash' },
      { text: 'Card', reading: 'kard', meaning: 'card' },
      { text: 'Cheap', reading: 'çiip', meaning: 'cheap' },
      { text: 'Expensive', reading: 'eks-pen-siv', meaning: 'expensive' },
      { text: 'Bag', reading: 'bag', meaning: 'bag' },
      { text: 'Discount', reading: 'dis-kaunt', meaning: 'discount' },
    ],
    sentences: [
      {
        text: 'How much is this?',
        reading: 'Hav maç iz dis?',
        meaning: 'How much is this?',
        words: [
          { text: 'How', reading: 'hav', meaning: 'what' },
          { text: 'much', reading: 'maç', meaning: 'as much as' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'this?', reading: 'dis', meaning: 'this' },
        ],
      },
      {
        text: 'Can I pay by card?',
        reading: 'Ken ay pey bay kard?',
        meaning: 'Can I pay by card?',
        words: [
          { text: 'Can', reading: 'ken', meaning: 'can' },
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'pay', reading: 'pey', meaning: 'to pay' },
          { text: 'by', reading: 'bay', meaning: 'with' },
          { text: 'card?', reading: 'kard', meaning: 'card' },
        ],
      },
      {
        text: 'Do you have a discount?',
        reading: 'Du yu hev e dis-kaunt?',
        meaning: 'Do you have a discount?',
        words: [
          { text: 'Do', reading: 'du', meaning: 'auxiliary verb' },
          { text: 'you', reading: 'yu', meaning: 'you' },
          { text: 'have', reading: 'hev', meaning: 'to have' },
          { text: 'a', reading: 'e', meaning: 'a / one' },
          { text: 'discount?', reading: 'dis-kaunt', meaning: 'discount' },
        ],
      },
      {
        text: 'I will take this.',
        reading: 'Ay vil teyk dis.',
        meaning: 'I will take this.',
        words: [
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'will', reading: 'vil', meaning: 'future suffix' },
          { text: 'take', reading: 'teyk', meaning: 'to take' },
          { text: 'this', reading: 'dis', meaning: 'this' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'A bag, please.',
        reading: 'E bag, pliiz.',
        meaning: 'A bag, please.',
        words: [
          { text: 'A', reading: 'e', meaning: 'a / one' },
          { text: 'bag,', reading: 'bag', meaning: 'bag' },
          { text: 'please', reading: 'pliiz', meaning: 'please' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  otel: {
    slogan: 'Make your stay comfortable.',
    words: [
      { text: 'Reservation', reading: 're-zer-vey-şın', meaning: 'reservation' },
      { text: 'Room', reading: 'ruum', meaning: 'room' },
      { text: 'Key', reading: 'kii', meaning: 'key' },
      { text: 'Breakfast', reading: 'brek-fıst', meaning: 'breakfast' },
      { text: 'Check-in', reading: 'çek-in', meaning: 'check-in' },
      { text: 'Check-out', reading: 'çek-aut', meaning: 'check-out' },
      { text: 'Bed', reading: 'bed', meaning: 'bed' },
      { text: 'Wi-Fi', reading: 'vay-fay', meaning: 'Wi-Fi' },
    ],
    sentences: [
      {
        text: 'I have a reservation.',
        reading: 'Ay hev e re-zer-vey-şın.',
        meaning: 'I have a reservation.',
        words: [
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'have', reading: 'hev', meaning: 'to have' },
          { text: 'a', reading: 'e', meaning: 'a / one' },
          { text: 'reservation', reading: 're-zer-vey-şın', meaning: 'reservation' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Can I see the room?',
        reading: 'Ken ay sii dı ruum?',
        meaning: 'Can I see the room?',
        words: [
          { text: 'Can', reading: 'ken', meaning: 'can' },
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'see', reading: 'sii', meaning: 'to see' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'room?', reading: 'ruum', meaning: 'room' },
        ],
      },
      {
        text: 'I lost my key.',
        reading: 'Ay lost may kii.',
        meaning: 'I lost my key.',
        words: [
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'lost', reading: 'lost', meaning: 'I lost' },
          { text: 'my', reading: 'may', meaning: 'my' },
          { text: 'key', reading: 'kii', meaning: 'key' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'What time is breakfast?',
        reading: 'Vat taym iz brek-fıst?',
        meaning: 'What time is breakfast?',
        words: [
          { text: 'What', reading: 'vat', meaning: 'what' },
          { text: 'time', reading: 'taym', meaning: 'time' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'breakfast?', reading: 'brek-fıst', meaning: 'breakfast' },
        ],
      },
      {
        text: 'Check-out is at eleven.',
        reading: 'Çek-aut iz et i-lev-ın.',
        meaning: 'Check-out is at eleven.',
        words: [
          { text: 'Check-out', reading: 'çek-aut', meaning: 'check-out' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'at', reading: 'et', meaning: 'at / in' },
          { text: 'eleven', reading: 'i-lev-ın', meaning: 'eleven' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  acil: {
    slogan: 'The right words in tough moments.',
    words: [
      { text: 'Help', reading: 'help', meaning: 'help' },
      { text: 'Hospital', reading: 'hos-pi-tıl', meaning: 'hospital' },
      { text: 'Police', reading: 'po-liis', meaning: 'police' },
      { text: 'Ambulance', reading: 'em-bu-lıns', meaning: 'ambulance' },
      { text: 'Medicine', reading: 'me-di-sin', meaning: 'medicine' },
      { text: 'Pain', reading: 'peyn', meaning: 'pain' },
      { text: 'Wallet', reading: 'vol-ıt', meaning: 'wallet' },
      { text: 'Lost', reading: 'lost', meaning: 'lost' },
    ],
    sentences: [
      {
        text: 'Help me, please!',
        reading: 'Help mi, pliiz!',
        meaning: 'Please help me!',
        words: [
          { text: 'Help', reading: 'help', meaning: 'help' },
          { text: 'me,', reading: 'mi', meaning: 'me' },
          { text: 'please!', reading: 'pliiz', meaning: 'please' },
        ],
      },
      {
        text: 'Where is the hospital?',
        reading: 'Ver iz dı hos-pi-tıl?',
        meaning: 'Where is the hospital?',
        words: [
          { text: 'Where', reading: 'ver', meaning: 'where' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'hospital?', reading: 'hos-pi-tıl', meaning: 'hospital' },
        ],
      },
      {
        text: 'Call an ambulance.',
        reading: 'Kol en em-bu-lıns.',
        meaning: 'Call an ambulance.',
        words: [
          { text: 'Call', reading: 'kol', meaning: 'to call' },
          { text: 'an', reading: 'en', meaning: 'a / one' },
          { text: 'ambulance', reading: 'em-bu-lıns', meaning: 'ambulance' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'I lost my wallet.',
        reading: 'Ay lost may vol-ıt.',
        meaning: 'I lost my wallet.',
        words: [
          { text: 'I', reading: 'ay', meaning: 'I' },
          { text: 'lost', reading: 'lost', meaning: 'I lost' },
          { text: 'my', reading: 'may', meaning: 'my' },
          { text: 'wallet', reading: 'vol-ıt', meaning: 'wallet' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'My head hurts.',
        reading: 'May hed hö-rts.',
        meaning: 'I have a headache.',
        words: [
          { text: 'My', reading: 'may', meaning: 'my' },
          { text: 'head', reading: 'hed', meaning: 'head' },
          { text: 'hurts', reading: 'hö-rts', meaning: 'hurts' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  sayilar: {
    slogan: 'Numbers come in handy everywhere.',
    words: [
      { text: 'One', reading: 'van', meaning: 'a / one' },
      { text: 'Two', reading: 'tuu', meaning: 'two' },
      { text: 'Three', reading: 'trii', meaning: 'three' },
      { text: 'Four', reading: 'for', meaning: 'four' },
      { text: 'Five', reading: 'fayv', meaning: 'five' },
      { text: 'Ten', reading: 'ten', meaning: 'ten' },
      { text: 'Hundred', reading: 'han-dred', meaning: 'hundred' },
      { text: 'Thousand', reading: 'tau-zınd', meaning: 'thousand' },
    ],
    sentences: [
      {
        text: 'One coffee, please.',
        reading: 'Van ko-fi, pliiz.',
        meaning: 'One coffee, please.',
        words: [
          { text: 'One', reading: 'van', meaning: 'a / one' },
          { text: 'coffee,', reading: 'ko-fi', meaning: 'coffee' },
          { text: 'please', reading: 'pliiz', meaning: 'please' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'We are two people.',
        reading: 'Vi ar tuu pi-pıl.',
        meaning: 'We are two people.',
        words: [
          { text: 'We', reading: 'vi', meaning: 'we' },
          { text: 'are', reading: 'ar', meaning: 'to be (are)' },
          { text: 'two', reading: 'tuu', meaning: 'two' },
          { text: 'people', reading: 'pi-pıl', meaning: 'person' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'It costs three thousand.',
        reading: 'It kosts trii tau-zınd.',
        meaning: 'It costs three thousand.',
        words: [
          { text: 'It', reading: 'it', meaning: 'it' },
          { text: 'costs', reading: 'kosts', meaning: 'costs' },
          { text: 'three', reading: 'trii', meaning: 'three' },
          { text: 'thousand', reading: 'tau-zınd', meaning: 'thousand' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Let us meet at five.',
        reading: 'Let as miit et fayv.',
        meaning: 'Let us meet at five.',
        words: [
          { text: 'Let', reading: 'let', meaning: 'let' },
          { text: 'us', reading: 'as', meaning: 'to us' },
          { text: 'meet', reading: 'miit', meaning: 'to meet' },
          { text: 'at', reading: 'et', meaning: 'at / in' },
          { text: 'five', reading: 'fayv', meaning: 'five' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Count to a hundred.',
        reading: 'Kaunt tu e han-dred.',
        meaning: 'Count to a hundred.',
        words: [
          { text: 'Count', reading: 'kaunt', meaning: 'to count' },
          { text: 'to', reading: 'tu', meaning: 'until / up to' },
          { text: 'a', reading: 'e', meaning: 'a / one' },
          { text: 'hundred', reading: 'han-dred', meaning: 'hundred' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
  yon: {
    slogan: 'Short sentences to find your way.',
    words: [
      { text: 'Right', reading: 'rayt', meaning: 'right' },
      { text: 'Left', reading: 'left', meaning: 'left' },
      { text: 'Straight', reading: 'streyt', meaning: 'straight' },
      { text: 'Corner', reading: 'kor-nır', meaning: 'corner' },
      { text: 'Near', reading: 'niır', meaning: 'near' },
      { text: 'Far', reading: 'far', meaning: 'far' },
      { text: 'Traffic light', reading: 'tre-fik layt', meaning: 'traffic light' },
      { text: 'Turn', reading: 'törn', meaning: 'to turn' },
    ],
    sentences: [
      {
        text: 'Go straight, please.',
        reading: 'Gou streyt, pliiz.',
        meaning: 'Go straight, please.',
        words: [
          { text: 'Go', reading: 'gou', meaning: 'to go' },
          { text: 'straight,', reading: 'streyt', meaning: 'straight' },
          { text: 'please', reading: 'pliiz', meaning: 'please' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Turn left at the corner.',
        reading: 'Törn left et dı kor-nır.',
        meaning: 'Turn left at the corner.',
        words: [
          { text: 'Turn', reading: 'törn', meaning: 'to turn' },
          { text: 'left', reading: 'left', meaning: 'left' },
          { text: 'at', reading: 'et', meaning: 'at / in' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'corner', reading: 'kor-nır', meaning: 'corner' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'Is it near here?',
        reading: 'İz it niır hiır?',
        meaning: 'Is it near here?',
        words: [
          { text: 'Is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'it', reading: 'it', meaning: 'it' },
          { text: 'near', reading: 'niır', meaning: 'near' },
          { text: 'here?', reading: 'hiır', meaning: 'here' },
        ],
      },
      {
        text: 'Pass the traffic light.',
        reading: 'Pas dı tre-fik layt.',
        meaning: 'Pass the traffic light.',
        words: [
          { text: 'Pass', reading: 'pas', meaning: 'to pass' },
          { text: 'the', reading: 'dı', meaning: 'definite article' },
          { text: 'traffic', reading: 'tre-fik', meaning: 'traffic' },
          { text: 'light', reading: 'layt', meaning: 'light' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
      {
        text: 'The station is far.',
        reading: 'Dı stey-şın iz far.',
        meaning: 'The station is far.',
        words: [
          { text: 'The', reading: 'dı', meaning: 'definite article' },
          { text: 'station', reading: 'stey-şın', meaning: 'station' },
          { text: 'is', reading: 'iz', meaning: 'to be (is)' },
          { text: 'far', reading: 'far', meaning: 'far' },
          { text: '.', reading: '—', meaning: 'period' },
        ],
      },
    ],
  },
}

const FRENCH: RoadmapLesson = {
  slogan: 'A polite hello opens every door.',
  words: [
    { text: 'Bonjour', reading: 'bonjur', meaning: 'hello' },
    { text: 'Bonsoir', reading: 'bonsuar', meaning: 'good evening' },
    { text: 'Salut', reading: 'salu', meaning: 'hi' },
    { text: 'Merci', reading: 'mersi', meaning: 'thanks' },
    { text: 'S’il vous plaît', reading: 'sil vu ple', meaning: 'please' },
    { text: 'Oui', reading: 'vi', meaning: 'yes' },
    { text: 'Non', reading: 'non', meaning: 'no' },
    { text: 'Au revoir', reading: 'o rövoar', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Bonjour, comment allez-vous ?',
      reading: 'Bonjur, koman tale vu?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Bonjour,', reading: 'bonjur', meaning: 'hello' },
        { text: 'comment', reading: 'koman', meaning: 'how' },
        { text: 'allez', reading: 'tale', meaning: 'you go' },
        { text: 'vous', reading: 'vu', meaning: 'you' },
        { text: '?', reading: '—', meaning: 'question mark' },
      ],
    },
    {
      text: 'Bonsoir, madame.',
      reading: 'Bonsuar, madam.',
      meaning: 'Good evening, madam.',
      words: [
        { text: 'Bonsoir,', reading: 'bonsuar', meaning: 'good evening' },
        { text: 'madame', reading: 'madam', meaning: 'madam' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Merci beaucoup.',
      reading: 'Mersi boku.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Merci', reading: 'mersi', meaning: 'thanks' },
        { text: 'beaucoup', reading: 'boku', meaning: 'very' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'S’il vous plaît, aidez-moi.',
      reading: 'Sil vu ple, ede-mua.',
      meaning: 'Please help me.',
      words: [
        { text: 'S’il', reading: 'sil', meaning: 'if it' },
        { text: 'vous', reading: 'vu', meaning: 'to you' },
        { text: 'plaît,', reading: 'ple', meaning: 'please' },
        { text: 'aidez-moi', reading: 'ede-mua', meaning: 'help me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Au revoir, à bientôt.',
      reading: 'O rövoar, a biyento.',
      meaning: 'Goodbye, see you soon.',
      words: [
        { text: 'Au', reading: 'o', meaning: 'to / at' },
        { text: 'revoir,', reading: 'rövoar', meaning: 'to meet' },
        { text: 'à', reading: 'a', meaning: 'to' },
        { text: 'bientôt', reading: 'biyento', meaning: 'soon' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const SPANISH: RoadmapLesson = {
  slogan: 'Smile and say hello.',
  words: [
    { text: 'Hola', reading: 'ola', meaning: 'hello' },
    { text: 'Buenos días', reading: 'buenos dias', meaning: 'good morning' },
    { text: 'Buenas noches', reading: 'buenas noçes', meaning: 'good night' },
    { text: 'Gracias', reading: 'grasyas', meaning: 'thanks' },
    { text: 'Por favor', reading: 'por favor', meaning: 'please' },
    { text: 'Sí', reading: 'si', meaning: 'yes' },
    { text: 'No', reading: 'no', meaning: 'no' },
    { text: 'Adiós', reading: 'adyos', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Hola, ¿cómo estás?',
      reading: 'Ola, komo estas?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Hola,', reading: 'ola', meaning: 'hello' },
        { text: '¿cómo', reading: 'komo', meaning: 'how' },
        { text: 'estás?', reading: 'estas', meaning: 'you are' },
      ],
    },
    {
      text: 'Buenos días, señor.',
      reading: 'Buenos dias, senyor.',
      meaning: 'Good morning, sir.',
      words: [
        { text: 'Buenos', reading: 'buenos', meaning: 'good' },
        { text: 'días,', reading: 'dias', meaning: 'days' },
        { text: 'señor', reading: 'senyor', meaning: 'sir' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Muchas gracias.',
      reading: 'Muças grasyas.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Muchas', reading: 'muças', meaning: 'very' },
        { text: 'gracias', reading: 'grasyas', meaning: 'thanks' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Por favor, ayúdame.',
      reading: 'Por favor, ayudame.',
      meaning: 'Please help me.',
      words: [
        { text: 'Por', reading: 'por', meaning: 'for' },
        { text: 'favor,', reading: 'favor', meaning: 'favor' },
        { text: 'ayúdame', reading: 'ayudame', meaning: 'help me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Adiós, hasta luego.',
      reading: 'Adyos, asta luego.',
      meaning: 'Goodbye, see you later.',
      words: [
        { text: 'Adiós,', reading: 'adyos', meaning: 'goodbye' },
        { text: 'hasta', reading: 'asta', meaning: 'until / up to' },
        { text: 'luego', reading: 'luego', meaning: 'later' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const GERMAN: RoadmapLesson = {
  slogan: 'Clear and polite greetings.',
  words: [
    { text: 'Hallo', reading: 'halo', meaning: 'hello' },
    { text: 'Guten Morgen', reading: 'guten morgen', meaning: 'good morning' },
    { text: 'Guten Abend', reading: 'guten abend', meaning: 'good evening' },
    { text: 'Danke', reading: 'danke', meaning: 'thanks' },
    { text: 'Bitte', reading: 'bitte', meaning: 'please' },
    { text: 'Ja', reading: 'ya', meaning: 'yes' },
    { text: 'Nein', reading: 'nayn', meaning: 'no' },
    { text: 'Auf Wiedersehen', reading: 'auf viderseen', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Hallo, wie geht es dir?',
      reading: 'Halo, vi geet es dir?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Hallo,', reading: 'halo', meaning: 'hello' },
        { text: 'wie', reading: 'vi', meaning: 'how' },
        { text: 'geht', reading: 'geet', meaning: 'goes' },
        { text: 'es', reading: 'es', meaning: 'it' },
        { text: 'dir?', reading: 'dir', meaning: 'to you' },
      ],
    },
    {
      text: 'Guten Morgen, Frau Meier.',
      reading: 'Guten morgen, frau mayer.',
      meaning: 'Good morning, Ms. Meier.',
      words: [
        { text: 'Guten', reading: 'guten', meaning: 'good' },
        { text: 'Morgen,', reading: 'morgen', meaning: 'morning' },
        { text: 'Frau', reading: 'frau', meaning: 'madam' },
        { text: 'Meier', reading: 'mayer', meaning: 'Meier (surname)' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Vielen Dank.',
      reading: 'Fiilen dank.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Vielen', reading: 'fiilen', meaning: 'very' },
        { text: 'Dank', reading: 'dank', meaning: 'thanks' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Bitte helfen Sie mir.',
      reading: 'Bitte helfen zi mir.',
      meaning: 'Please help me.',
      words: [
        { text: 'Bitte', reading: 'bitte', meaning: 'please' },
        { text: 'helfen', reading: 'helfen', meaning: 'to help' },
        { text: 'Sie', reading: 'zi', meaning: 'you' },
        { text: 'mir', reading: 'mir', meaning: 'me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Auf Wiedersehen, bis bald.',
      reading: 'Auf viderseen, bis bald.',
      meaning: 'Goodbye, see you soon.',
      words: [
        { text: 'Auf', reading: 'auf', meaning: 'to' },
        { text: 'Wiedersehen,', reading: 'viderseen', meaning: 'meeting' },
        { text: 'bis', reading: 'bis', meaning: 'until / up to' },
        { text: 'bald', reading: 'bald', meaning: 'soon' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const ITALIAN: RoadmapLesson = {
  slogan: 'A short but warm hello.',
  words: [
    { text: 'Ciao', reading: 'çao', meaning: 'hello' },
    { text: 'Buongiorno', reading: 'buon corno', meaning: 'good morning' },
    { text: 'Buonasera', reading: 'buona sera', meaning: 'good evening' },
    { text: 'Grazie', reading: 'gratsie', meaning: 'thanks' },
    { text: 'Per favore', reading: 'per favore', meaning: 'please' },
    { text: 'Sì', reading: 'si', meaning: 'yes' },
    { text: 'No', reading: 'no', meaning: 'no' },
    { text: 'Arrivederci', reading: 'arrivederçi', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Ciao, come stai?',
      reading: 'Çao, kome stay?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Ciao,', reading: 'çao', meaning: 'hello' },
        { text: 'come', reading: 'kome', meaning: 'how' },
        { text: 'stai?', reading: 'stay', meaning: 'you are' },
      ],
    },
    {
      text: 'Buongiorno, signora.',
      reading: 'Buon corno, sinyora.',
      meaning: 'Good morning, madam.',
      words: [
        { text: 'Buongiorno,', reading: 'buon corno', meaning: 'good morning' },
        { text: 'signora', reading: 'sinyora', meaning: 'madam' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Grazie mille.',
      reading: 'Gratsie mille.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Grazie', reading: 'gratsie', meaning: 'thanks' },
        { text: 'mille', reading: 'mille', meaning: 'thousand / very' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Per favore, aiutami.',
      reading: 'Per favore, ayutami.',
      meaning: 'Please help me.',
      words: [
        { text: 'Per', reading: 'per', meaning: 'for' },
        { text: 'favore,', reading: 'favore', meaning: 'favor' },
        { text: 'aiutami', reading: 'ayutami', meaning: 'help me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Arrivederci, a presto.',
      reading: 'Arrivederçi, a presto.',
      meaning: 'Goodbye, see you soon.',
      words: [
        { text: 'Arrivederci,', reading: 'arrivederçi', meaning: 'goodbye' },
        { text: 'a', reading: 'a', meaning: 'to' },
        { text: 'presto', reading: 'presto', meaning: 'soon' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const KOREAN: RoadmapLesson = {
  slogan: 'Polite greetings, warm beginnings.',
  words: [
    { text: '안녕하세요', reading: 'annyeonghaseyo', meaning: 'hello' },
    { text: '좋은 아침이에요', reading: 'joeun achimieyo', meaning: 'good morning' },
    { text: '안녕히 주무세요', reading: 'annyeonghi jumuseyo', meaning: 'good night' },
    { text: '감사합니다', reading: 'gamsahamnida', meaning: 'thanks' },
    { text: '주세요', reading: 'juseyo', meaning: 'please give me' },
    { text: '네', reading: 'ne', meaning: 'yes' },
    { text: '아니요', reading: 'aniyo', meaning: 'no' },
    { text: '안녕히 가세요', reading: 'annyeonghi gaseyo', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: '안녕하세요, 잘 지내세요?',
      reading: 'Annyeonghaseyo, jal jinaeseyo?',
      meaning: 'Hello, are you well?',
      words: [
        { text: '안녕하세요,', reading: 'annyeonghaseyo', meaning: 'hello' },
        { text: '잘', reading: 'jal', meaning: 'good' },
        { text: '지내세요?', reading: 'jinaeseyo', meaning: 'you are doing' },
      ],
    },
    {
      text: '좋은 아침이에요.',
      reading: 'Joeun achimieyo.',
      meaning: 'Good morning.',
      words: [
        { text: '좋은', reading: 'joeun', meaning: 'nice' },
        { text: '아침이에요', reading: 'achimieyo', meaning: 'morning' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: '정말 감사합니다.',
      reading: 'Jeongmal gamsahamnida.',
      meaning: 'Thank you very much.',
      words: [
        { text: '정말', reading: 'jeongmal', meaning: 'really' },
        { text: '감사합니다', reading: 'gamsahamnida', meaning: 'thank you' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: '죄송합니다, 도와주세요.',
      reading: 'Joesonghamnida, dowajuseyo.',
      meaning: 'Excuse me, please help.',
      words: [
        { text: '죄송합니다,', reading: 'joesonghamnida', meaning: 'I am sorry' },
        { text: '도와주세요', reading: 'dowajuseyo', meaning: 'help' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: '안녕히 가세요, 또 봐요.',
      reading: 'Annyeonghi gaseyo, tto bwayo.',
      meaning: 'Goodbye, see you again.',
      words: [
        { text: '안녕히', reading: 'annyeonghi', meaning: 'with peace' },
        { text: '가세요,', reading: 'gaseyo', meaning: 'go' },
        { text: '또', reading: 'tto', meaning: 'again' },
        { text: '봐요', reading: 'bwayo', meaning: 'see you' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const CHINESE: RoadmapLesson = {
  slogan: 'Simple tones, a strong impression.',
  words: [
    { text: '你好', reading: 'ni hao', meaning: 'hello' },
    { text: '早上好', reading: 'zao şang hao', meaning: 'good morning' },
    { text: '晚上好', reading: 'van şang hao', meaning: 'good evening' },
    { text: '谢谢', reading: 'şie şie', meaning: 'thanks' },
    { text: '请', reading: 'çing', meaning: 'please' },
    { text: '是', reading: 'şı', meaning: 'yes' },
    { text: '不是', reading: 'bu şı', meaning: 'no' },
    { text: '再见', reading: 'zay cien', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: '你好，你好吗？',
      reading: 'Ni hao, ni hao ma?',
      meaning: 'Hello, how are you?',
      words: [
        { text: '你好，', reading: 'ni hao', meaning: 'hello' },
        { text: '你', reading: 'ni', meaning: 'you' },
        { text: '好', reading: 'hao', meaning: 'good' },
        { text: '吗？', reading: 'ma', meaning: 'question particle' },
      ],
    },
    {
      text: '早上好，先生。',
      reading: 'Zao şang hao, şien şeng.',
      meaning: 'Good morning, sir.',
      words: [
        { text: '早上', reading: 'zao şang', meaning: 'morning' },
        { text: '好，', reading: 'hao', meaning: 'good' },
        { text: '先生', reading: 'şien şeng', meaning: 'sir' },
        { text: '。', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: '非常感谢。',
      reading: 'Fei çang gan şie.',
      meaning: 'Thank you very much.',
      words: [
        { text: '非常', reading: 'fei çang', meaning: 'very' },
        { text: '感谢', reading: 'gan şie', meaning: 'thanks' },
        { text: '。', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: '请帮帮我。',
      reading: 'Çing bang bang vo.',
      meaning: 'Please help me.',
      words: [
        { text: '请', reading: 'çing', meaning: 'please' },
        { text: '帮', reading: 'bang', meaning: 'help' },
        { text: '帮我', reading: 'bang vo', meaning: 'help me' },
        { text: '。', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: '再见，回头见。',
      reading: 'Zay cien, hui tou cien.',
      meaning: 'Goodbye, see you later.',
      words: [
        { text: '再见，', reading: 'zay cien', meaning: 'goodbye' },
        { text: '回头', reading: 'hui tou', meaning: 'go back' },
        { text: '见', reading: 'cien', meaning: 'to meet' },
        { text: '。', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const ARABIC: RoadmapLesson = {
  slogan: 'A warm greeting, a good start.',
  words: [
    { text: 'مرحبا', reading: 'merhaba', meaning: 'hello' },
    { text: 'صباح الخير', reading: 'sabahul hayr', meaning: 'good morning' },
    { text: 'مساء الخير', reading: 'mesaul hayr', meaning: 'good evening' },
    { text: 'شكرا', reading: 'şükran', meaning: 'thanks' },
    { text: 'من فضلك', reading: 'min fadlik', meaning: 'please' },
    { text: 'نعم', reading: 'naam', meaning: 'yes' },
    { text: 'لا', reading: 'la', meaning: 'no' },
    { text: 'مع السلامة', reading: 'meal salame', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'مرحبا، كيف حالك؟',
      reading: 'Merhaba, keyfe haluk?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'مرحبا،', reading: 'merhaba', meaning: 'hello' },
        { text: 'كيف', reading: 'keyfe', meaning: 'how' },
        { text: 'حالك؟', reading: 'haluk', meaning: 'your state' },
      ],
    },
    {
      text: 'صباح الخير يا سيد.',
      reading: 'Sabahul hayr ya seyyid.',
      meaning: 'Good morning, sir.',
      words: [
        { text: 'صباح', reading: 'sabah', meaning: 'morning' },
        { text: 'الخير', reading: 'el hayr', meaning: 'no' },
        { text: 'يا', reading: 'ya', meaning: 'O' },
        { text: 'سيد', reading: 'seyyid', meaning: 'sir' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'شكرا جزيلا.',
      reading: 'Şükran cezilen.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'شكرا', reading: 'şükran', meaning: 'thanks' },
        { text: 'جزيلا', reading: 'cezilen', meaning: 'very' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'من فضلك ساعدني.',
      reading: 'Min fadlik sa’idni.',
      meaning: 'Please help me.',
      words: [
        { text: 'من', reading: 'min', meaning: 'from' },
        { text: 'فضلك', reading: 'fadlik', meaning: 'please' },
        { text: 'ساعدني', reading: 'sa’idni', meaning: 'help me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'مع السلامة، إلى اللقاء.',
      reading: 'Meal salame, ilel lika.',
      meaning: 'Goodbye, see you.',
      words: [
        { text: 'مع', reading: 'mea', meaning: 'with' },
        { text: 'السلامة،', reading: 'es salame', meaning: 'peace' },
        { text: 'إلى', reading: 'ila', meaning: 'to' },
        { text: 'اللقاء', reading: 'el lika', meaning: 'meeting' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const RUSSIAN: RoadmapLesson = {
  slogan: 'Open the door with your first words.',
  words: [
    { text: 'Привет', reading: 'privet', meaning: 'hello' },
    { text: 'Доброе утро', reading: 'dobroye utro', meaning: 'good morning' },
    { text: 'Добрый вечер', reading: 'dobrıy veçer', meaning: 'good evening' },
    { text: 'Спасибо', reading: 'spasiba', meaning: 'thanks' },
    { text: 'Пожалуйста', reading: 'pajalusta', meaning: 'please' },
    { text: 'Да', reading: 'da', meaning: 'yes' },
    { text: 'Нет', reading: 'net', meaning: 'no' },
    { text: 'До свидания', reading: 'do svidaniya', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Привет, как дела?',
      reading: 'Privet, kak dela?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Привет,', reading: 'privet', meaning: 'hello' },
        { text: 'как', reading: 'kak', meaning: 'how' },
        { text: 'дела?', reading: 'dela', meaning: 'matters' },
      ],
    },
    {
      text: 'Доброе утро, господин.',
      reading: 'Dobroye utro, gaspadin.',
      meaning: 'Good morning, sir.',
      words: [
        { text: 'Доброе', reading: 'dobroye', meaning: 'good' },
        { text: 'утро,', reading: 'utro', meaning: 'morning' },
        { text: 'господин', reading: 'gaspadin', meaning: 'sir' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Большое спасибо.',
      reading: 'Balşoye spasiba.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Большое', reading: 'balşoye', meaning: 'big' },
        { text: 'спасибо', reading: 'spasiba', meaning: 'thanks' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Пожалуйста, помогите мне.',
      reading: 'Pajalusta, pamagite mne.',
      meaning: 'Please help me.',
      words: [
        { text: 'Пожалуйста,', reading: 'pajalusta', meaning: 'please' },
        { text: 'помогите', reading: 'pamagite', meaning: 'help' },
        { text: 'мне', reading: 'mne', meaning: 'me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'До свидания, до встречи.',
      reading: 'Da svidaniya, da fstreçi.',
      meaning: 'Goodbye, see you.',
      words: [
        { text: 'До', reading: 'da', meaning: 'until / up to' },
        { text: 'свидания,', reading: 'svidaniya', meaning: 'meeting' },
        { text: 'до', reading: 'da', meaning: 'until / up to' },
        { text: 'встречи', reading: 'fstreçi', meaning: 'meeting' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const PORTUGUESE: RoadmapLesson = {
  slogan: 'Start with a warm “olá”.',
  words: [
    { text: 'Olá', reading: 'ola', meaning: 'hello' },
    { text: 'Bom dia', reading: 'bom dia', meaning: 'good morning' },
    { text: 'Boa noite', reading: 'boa noyte', meaning: 'good evening' },
    { text: 'Obrigado', reading: 'obrigadu', meaning: 'thanks' },
    { text: 'Por favor', reading: 'por favor', meaning: 'please' },
    { text: 'Sim', reading: 'sim', meaning: 'yes' },
    { text: 'Não', reading: 'navn', meaning: 'no' },
    { text: 'Adeus', reading: 'adeus', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Olá, como vai?',
      reading: 'Ola, komo vay?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Olá,', reading: 'ola', meaning: 'hello' },
        { text: 'como', reading: 'komo', meaning: 'how' },
        { text: 'vai?', reading: 'vay', meaning: 'goes / state' },
      ],
    },
    {
      text: 'Bom dia, senhor.',
      reading: 'Bom dia, senyor.',
      meaning: 'Good morning, sir.',
      words: [
        { text: 'Bom', reading: 'bom', meaning: 'good' },
        { text: 'dia,', reading: 'dia', meaning: 'day' },
        { text: 'senhor', reading: 'senyor', meaning: 'sir' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Muito obrigado.',
      reading: 'Muintu obrigadu.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Muito', reading: 'muintu', meaning: 'very' },
        { text: 'obrigado', reading: 'obrigadu', meaning: 'thanks' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Por favor, ajude-me.',
      reading: 'Por favor, ajude me.',
      meaning: 'Please help me.',
      words: [
        { text: 'Por', reading: 'por', meaning: 'for' },
        { text: 'favor,', reading: 'favor', meaning: 'favor' },
        { text: 'ajude-me', reading: 'ajude me', meaning: 'help me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Adeus, até logo.',
      reading: 'Adeus, ate logo.',
      meaning: 'Goodbye, see you soon.',
      words: [
        { text: 'Adeus,', reading: 'adeus', meaning: 'goodbye' },
        { text: 'até', reading: 'ate', meaning: 'until / up to' },
        { text: 'logo', reading: 'logo', meaning: 'soon' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const GREEK: RoadmapLesson = {
  slogan: 'Win trust with your first greeting.',
  words: [
    { text: 'Γεια σου', reading: 'ya su', meaning: 'hello' },
    { text: 'Καλημέρα', reading: 'kalimera', meaning: 'good morning' },
    { text: 'Καλησπέρα', reading: 'kalispera', meaning: 'good evening' },
    { text: 'Ευχαριστώ', reading: 'efharisto', meaning: 'thanks' },
    { text: 'Παρακαλώ', reading: 'parakalo', meaning: 'please' },
    { text: 'Ναι', reading: 'ne', meaning: 'yes' },
    { text: 'Όχι', reading: 'ohi', meaning: 'no' },
    { text: 'Αντίο', reading: 'andio', meaning: 'goodbye' },
  ],
  sentences: [
    {
      text: 'Γεια σου, τι κάνεις;',
      reading: 'Ya su, ti kanis?',
      meaning: 'Hello, how are you?',
      words: [
        { text: 'Γεια', reading: 'ya', meaning: 'hello' },
        { text: 'σου,', reading: 'su', meaning: 'to you' },
        { text: 'τι', reading: 'ti', meaning: 'what' },
        { text: 'κάνεις;', reading: 'kanis', meaning: 'you are doing' },
      ],
    },
    {
      text: 'Καλημέρα, κύριε.',
      reading: 'Kalimera, kirie.',
      meaning: 'Good morning, sir.',
      words: [
        { text: 'Καλημέρα,', reading: 'kalimera', meaning: 'good morning' },
        { text: 'κύριε', reading: 'kirie', meaning: 'sir' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Ευχαριστώ πολύ.',
      reading: 'Efharisto poli.',
      meaning: 'Thank you very much.',
      words: [
        { text: 'Ευχαριστώ', reading: 'efharisto', meaning: 'thanks' },
        { text: 'πολύ', reading: 'poli', meaning: 'very' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Παρακαλώ, βοήθησέ με.',
      reading: 'Parakalo, voithise me.',
      meaning: 'Please help me.',
      words: [
        { text: 'Παρακαλώ,', reading: 'parakalo', meaning: 'please' },
        { text: 'βοήθησέ', reading: 'voithise', meaning: 'help' },
        { text: 'με', reading: 'me', meaning: 'me' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
    {
      text: 'Αντίο, τα λέμε.',
      reading: 'Andio, ta leme.',
      meaning: 'Goodbye, see you.',
      words: [
        { text: 'Αντίο,', reading: 'andio', meaning: 'goodbye' },
        { text: 'τα', reading: 'ta', meaning: 'them' },
        { text: 'λέμε', reading: 'leme', meaning: 'we say' },
        { text: '.', reading: '—', meaning: 'period' },
      ],
    },
  ],
}

const LESSON_SETS: Record<string, Record<string, RoadmapLesson>> = {
  Japonca: JA_LESSONS,
  İngilizce: EN_LESSONS,
  Fransızca: { selamlasma: FRENCH },
  İspanyolca: { selamlasma: SPANISH },
  Almanca: { selamlasma: GERMAN },
  İtalyanca: { selamlasma: ITALIAN },
  Korece: { selamlasma: KOREAN },
  Çince: { selamlasma: CHINESE },
  Arapça: { selamlasma: ARABIC },
  Rusça: { selamlasma: RUSSIAN },
  Portekizce: { selamlasma: PORTUGUESE },
  Yunanca: { selamlasma: GREEK },
}

export function getRoadmapLesson(
  languageId: string,
  nodeId: string,
): RoadmapLesson | undefined {
  return LESSON_SETS[languageId]?.[nodeId]
}

export function lessonKey(languageId: string, nodeId: string): string {
  return `${languageId}:${nodeId}`
}
