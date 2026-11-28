export type PocketCategoryId =
  | 'temel'
  | 'yemek'
  | 'ulasim'
  | 'alisveris'
  | 'konaklama'
  | 'acil'
  | 'saglik'
  | 'sayilar'
  | 'yon'

export type PocketCategory = {
  id: PocketCategoryId
  label: string
}

export const POCKET_CATEGORIES: PocketCategory[] = [
  { id: 'temel', label: 'Basics' },
  { id: 'yemek', label: 'Food' },
  { id: 'ulasim', label: 'Transport' },
  { id: 'alisveris', label: 'Shopping' },
  { id: 'konaklama', label: 'Accommodation' },
  { id: 'acil', label: 'Emergency' },
  { id: 'saglik', label: 'Health' },
  { id: 'sayilar', label: 'Numbers' },
  { id: 'yon', label: 'Directions' },
]

type PocketTranslation = {
  text: string
  phonetic: string
}

type PocketEntry = {
  id: string
  category: PocketCategoryId
  tr: string
  translations: Record<string, PocketTranslation>
}

export type PocketPhrase = {
  id: string
  category: PocketCategoryId
  categoryLabel: string
  tr: string
  text: string
  phonetic: string
}

const CATEGORY_LABELS = Object.fromEntries(
  POCKET_CATEGORIES.map((category) => [category.id, category.label]),
) as Record<PocketCategoryId, string>

export const POCKET_ENTRIES: PocketEntry[] = [
  {
    id: 'temel-1',
    category: 'temel',
    tr: 'Hello',
    translations: {
      İngilizce: { text: 'Hello', phonetic: 'he-lou' },
      Japonca: { text: 'こんにちは', phonetic: 'konnichiwa' },
      İtalyanca: { text: 'Ciao', phonetic: 'çao' },
      Fransızca: { text: 'Bonjour', phonetic: 'bonjur' },
      İspanyolca: { text: 'Hola', phonetic: 'ola' },
      Almanca: { text: 'Hallo', phonetic: 'halo' },
      Korece: { text: '안녕하세요', phonetic: 'annyeonghaseyo' },
      Çince: { text: '你好', phonetic: 'nǐ hǎo' },
      Arapça: { text: 'مرحبًا', phonetic: 'marhaban' },
      Rusça: { text: 'Здравствуйте', phonetic: 'zdravstvuyte' },
      Portekizce: { text: 'Olá', phonetic: 'ola' },
      Yunanca: { text: 'Γεια σας', phonetic: 'ya sas' },
    },
  },
  {
    id: 'temel-2',
    category: 'temel',
    tr: 'Good morning',
    translations: {
      İngilizce: { text: 'Good morning', phonetic: 'gud mor-ning' },
      Japonca: { text: 'おはようございます', phonetic: 'ohayou gozaimasu' },
      İtalyanca: { text: 'Buongiorno', phonetic: 'buon-corno' },
    },
  },
  {
    id: 'temel-3',
    category: 'temel',
    tr: 'Good evening',
    translations: {
      İngilizce: { text: 'Good evening', phonetic: 'gud iv-ning' },
      Japonca: { text: 'こんばんは', phonetic: 'konbanwa' },
      İtalyanca: { text: 'Buonasera', phonetic: 'buona-sera' },
    },
  },
  {
    id: 'temel-4',
    category: 'temel',
    tr: 'Thank you',
    translations: {
      İngilizce: { text: 'Thank you', phonetic: 'thenk yu' },
      Japonca: { text: 'ありがとうございます', phonetic: 'arigatou gozaimasu' },
      İtalyanca: { text: 'Grazie', phonetic: 'grat-tsie' },
      Fransızca: { text: 'Merci', phonetic: 'mersi' },
      İspanyolca: { text: 'Gracias', phonetic: 'grasyas' },
      Almanca: { text: 'Danke', phonetic: 'danke' },
      Korece: { text: '감사합니다', phonetic: 'gamsahamnida' },
      Çince: { text: '谢谢', phonetic: 'xièxie' },
      Arapça: { text: 'شكرًا', phonetic: 'shukran' },
      Rusça: { text: 'Спасибо', phonetic: 'spasibo' },
      Portekizce: { text: 'Obrigado', phonetic: 'obrigadu' },
      Yunanca: { text: 'Ευχαριστώ', phonetic: 'efharisto' },
    },
  },
  {
    id: 'temel-5',
    category: 'temel',
    tr: 'Please',
    translations: {
      İngilizce: { text: 'Please', phonetic: 'pliiz' },
      Japonca: { text: 'お願いします', phonetic: 'onegaishimasu' },
      İtalyanca: { text: 'Per favore', phonetic: 'per favo-re' },
    },
  },
  {
    id: 'temel-6',
    category: 'temel',
    tr: 'Excuse me',
    translations: {
      İngilizce: { text: 'Excuse me', phonetic: 'eks-kyuz mi' },
      Japonca: { text: 'すみません', phonetic: 'sumimasen' },
      İtalyanca: { text: 'Mi scusi', phonetic: 'mi skuzi' },
    },
  },
  {
    id: 'yemek-1',
    category: 'yemek',
    tr: 'Water, please.',
    translations: {
      İngilizce: { text: 'Water, please.', phonetic: 'vo-ter, pliiz' },
      Japonca: { text: '水をください。', phonetic: 'mizu o kudasai' },
      İtalyanca: { text: "Acqua, per favore.", phonetic: 'ak-kua, per favo-re' },
      Fransızca: { text: "De l'eau, s'il vous plaît.", phonetic: 'dö lo, sil vu ple' },
      İspanyolca: { text: 'Agua, por favor.', phonetic: 'agua, por favor' },
      Almanca: { text: 'Wasser, bitte.', phonetic: 'vasser, bite' },
      Korece: { text: '물 주세요.', phonetic: 'mul juseyo' },
      Çince: { text: '请给我水。', phonetic: 'qǐng gěi wǒ shuǐ' },
      Arapça: { text: 'ماء، من فضلك.', phonetic: "ma', min fadlik" },
      Rusça: { text: 'Воду, пожалуйста.', phonetic: 'vodu, pozhaluysta' },
      Portekizce: { text: 'Água, por favor.', phonetic: 'agua, por favor' },
      Yunanca: { text: 'Νερό, παρακαλώ.', phonetic: 'nero, parakalo' },
    },
  },
  {
    id: 'yemek-2',
    category: 'yemek',
    tr: 'The bill, please.',
    translations: {
      İngilizce: { text: 'The bill, please.', phonetic: 'dı bil, pliiz' },
      Japonca: { text: 'お会計をお願いします。', phonetic: 'okaikei o onegaishimasu' },
      İtalyanca: { text: 'Il conto, per favore.', phonetic: 'il kon-to, per favo-re' },
      Fransızca: { text: "L'addition, s'il vous plaît.", phonetic: 'ladisyon, sil vu ple' },
      İspanyolca: { text: 'La cuenta, por favor.', phonetic: 'la kuenta, por favor' },
      Almanca: { text: 'Die Rechnung, bitte.', phonetic: 'di rehnung, bite' },
      Korece: { text: '계산서 주세요.', phonetic: 'gyesanseo juseyo' },
      Çince: { text: '请结账。', phonetic: 'qǐng jiézhàng' },
      Arapça: { text: 'الحساب، من فضلك.', phonetic: 'al-hisab, min fadlik' },
      Rusça: { text: 'Счёт, пожалуйста.', phonetic: 'schyot, pozhaluysta' },
      Portekizce: { text: 'A conta, por favor.', phonetic: 'a konta, por favor' },
      Yunanca: { text: 'Τον λογαριασμό, παρακαλώ.', phonetic: 'ton logariasmo, parakalo' },
    },
  },
  {
    id: 'yemek-3',
    category: 'yemek',
    tr: 'Can I see the menu?',
    translations: {
      İngilizce: { text: 'Can I see the menu?', phonetic: 'ken ay sii dı men-yu' },
      Japonca: { text: 'メニューを見せてください。', phonetic: 'menyuu o misete kudasai' },
      İtalyanca: { text: 'Posso vedere il menù?', phonetic: 'posso vedere il menü' },
    },
  },
  {
    id: 'yemek-4',
    category: 'yemek',
    tr: 'This is delicious.',
    translations: {
      İngilizce: { text: 'This is delicious.', phonetic: 'dis iz di-li-şıs' },
      Japonca: { text: 'これはとてもおいしいです。', phonetic: 'kore wa totemo oishii desu' },
      İtalyanca: { text: 'È delizioso.', phonetic: 'e delitsyozo' },
    },
  },
  {
    id: 'yemek-5',
    category: 'yemek',
    tr: 'What do you recommend?',
    translations: {
      İngilizce: { text: 'What do you recommend?', phonetic: 'vat du yu re-ko-mend' },
      Japonca: { text: 'おすすめは何ですか？', phonetic: 'osusume wa nan desu ka' },
      İtalyanca: { text: 'Cosa mi consiglia?', phonetic: 'kosa mi konsilya' },
    },
  },
  {
    id: 'ulasim-1',
    category: 'ulasim',
    tr: 'Where is the station?',
    translations: {
      İngilizce: { text: 'Where is the station?', phonetic: 'ver iz dı stey-şın' },
      Japonca: { text: '駅はどこですか？', phonetic: 'eki wa doko desu ka' },
      İtalyanca: { text: "Dov'è la stazione?", phonetic: 'dove la statsyone' },
      Fransızca: { text: 'Où est la gare ?', phonetic: 'u e la gar' },
      İspanyolca: { text: '¿Dónde está la estación?', phonetic: 'donde esta la estasyon' },
      Almanca: { text: 'Wo ist der Bahnhof?', phonetic: 'vo ist der banhof' },
      Korece: { text: '역이 어디예요?', phonetic: 'yeogi eodiyeyo' },
      Çince: { text: '车站在哪里？', phonetic: 'chēzhàn zài nǎlǐ' },
      Arapça: { text: 'أين المحطة؟', phonetic: 'ayna al-mahatta' },
      Rusça: { text: 'Где станция?', phonetic: 'gde stantsiya' },
      Portekizce: { text: 'Onde fica a estação?', phonetic: 'onde fika a estasyon' },
      Yunanca: { text: 'Πού είναι ο σταθμός;', phonetic: 'pu ine o stathmos' },
    },
  },
  {
    id: 'ulasim-2',
    category: 'ulasim',
    tr: 'One ticket, please.',
    translations: {
      İngilizce: { text: 'One ticket, please.', phonetic: 'van ti-kıt, pliiz' },
      Japonca: { text: '切符を一枚ください。', phonetic: 'kippu o ichimai kudasai' },
      İtalyanca: { text: 'Un biglietto, per favore.', phonetic: 'un bilyetto, per favo-re' },
      Fransızca: { text: "Un billet, s'il vous plaît.", phonetic: 'ön biye, sil vu ple' },
      İspanyolca: { text: 'Un billete, por favor.', phonetic: 'un bilyete, por favor' },
      Almanca: { text: 'Eine Fahrkarte, bitte.', phonetic: 'ayne farkarte, bite' },
      Korece: { text: '표 한 장 주세요.', phonetic: 'pyo han jang juseyo' },
      Çince: { text: '请给我一张票。', phonetic: 'qǐng gěi wǒ yì zhāng piào' },
      Arapça: { text: 'تذكرة واحدة، من فضلك.', phonetic: 'tadhkira wahida, min fadlik' },
      Rusça: { text: 'Один билет, пожалуйста.', phonetic: 'odin bilet, pozhaluysta' },
      Portekizce: { text: 'Um bilhete, por favor.', phonetic: 'un bilyete, por favor' },
      Yunanca: { text: 'Ένα εισιτήριο, παρακαλώ.', phonetic: 'ena isitirio, parakalo' },
    },
  },
  {
    id: 'ulasim-3',
    category: 'ulasim',
    tr: 'Could you call a taxi?',
    translations: {
      İngilizce: { text: 'Could you call a taxi?', phonetic: 'kud yu kol e tak-si' },
      Japonca: { text: 'タクシーを呼んでください。', phonetic: 'takushii o yonde kudasai' },
      İtalyanca: { text: 'Può chiamare un taxi?', phonetic: 'puo kiamare un taksi' },
    },
  },
  {
    id: 'ulasim-4',
    category: 'ulasim',
    tr: 'I want to go to the airport.',
    translations: {
      İngilizce: { text: 'I want to go to the airport.', phonetic: 'ay vant tu gou tu dı er-port' },
      Japonca: { text: '空港まで行きたいです。', phonetic: 'kuukou made ikitai desu' },
      İtalyanca: { text: "Voglio andare all'aeroporto.", phonetic: 'volyo andare all aeroporto' },
    },
  },
  {
    id: 'alisveris-1',
    category: 'alisveris',
    tr: 'How much is this?',
    translations: {
      İngilizce: { text: 'How much is this?', phonetic: 'hav maç iz dis' },
      Japonca: { text: 'これはいくらですか？', phonetic: 'kore wa ikura desu ka' },
      İtalyanca: { text: 'Quanto costa?', phonetic: 'kuanto kosta' },
      Fransızca: { text: 'Combien ça coûte ?', phonetic: 'komyan sa kut' },
      İspanyolca: { text: '¿Cuánto cuesta?', phonetic: 'kuanto kuesta' },
      Almanca: { text: 'Wie viel kostet das?', phonetic: 'vi fil kostet das' },
      Korece: { text: '이거 얼마예요?', phonetic: 'igeo eolmayeyo' },
      Çince: { text: '这个多少钱？', phonetic: 'zhège duōshao qián' },
      Arapça: { text: 'كم سعر هذا؟', phonetic: "kam si'r hadha" },
      Rusça: { text: 'Сколько это стоит?', phonetic: 'skolko eto stoit' },
      Portekizce: { text: 'Quanto custa isto?', phonetic: 'kuanto kusta istu' },
      Yunanca: { text: 'Πόσο κάνει αυτό;', phonetic: 'poso kani afto' },
    },
  },
  {
    id: 'alisveris-2',
    category: 'alisveris',
    tr: 'Can I pay by card?',
    translations: {
      İngilizce: { text: 'Can I pay by card?', phonetic: 'ken ay pey bay kard' },
      Japonca: { text: 'カードで払えますか？', phonetic: 'kaado de haraemasu ka' },
      İtalyanca: { text: 'Posso pagare con la carta?', phonetic: 'posso pagare kon la karta' },
      Fransızca: { text: 'Puis-je payer par carte ?', phonetic: 'püij peye par kart' },
      İspanyolca: { text: '¿Puedo pagar con tarjeta?', phonetic: 'puedo pagar kon tarheta' },
      Almanca: { text: 'Kann ich mit Karte zahlen?', phonetic: 'kan ih mit karte tsalen' },
      Korece: { text: '카드로 계산할 수 있어요?', phonetic: 'kadeuro gyesanhal su isseoyo' },
      Çince: { text: '可以刷卡吗？', phonetic: 'kěyǐ shuākǎ ma' },
      Arapça: { text: 'هل يمكنني الدفع بالبطاقة؟', phonetic: "hal yumkinuni al-daf' bil-bitaqa" },
      Rusça: { text: 'Можно оплатить картой?', phonetic: 'mozhno oplatit kartoy' },
      Portekizce: { text: 'Posso pagar com cartão?', phonetic: 'posso pagar kon kartao' },
      Yunanca: { text: 'Μπορώ να πληρώσω με κάρτα;', phonetic: 'boro na pliroso me karta' },
    },
  },
  {
    id: 'alisveris-3',
    category: 'alisveris',
    tr: 'Is there a discount?',
    translations: {
      İngilizce: { text: 'Is there a discount?', phonetic: 'iz der e dis-kaunt' },
      Japonca: { text: '割引はありますか？', phonetic: 'waribiki wa arimasu ka' },
      İtalyanca: { text: "C'è uno sconto?", phonetic: 'çe uno skonto' },
    },
  },
  {
    id: 'alisveris-4',
    category: 'alisveris',
    tr: 'I will take this.',
    translations: {
      İngilizce: { text: "I'll take this.", phonetic: 'ayl teyk dis' },
      Japonca: { text: 'これをください。', phonetic: 'kore o kudasai' },
      İtalyanca: { text: 'Prendo questo.', phonetic: 'prendo kuasto' },
    },
  },
  {
    id: 'konaklama-1',
    category: 'konaklama',
    tr: 'I have a reservation.',
    translations: {
      İngilizce: { text: 'I have a reservation.', phonetic: 'ay hev e re-zer-vey-şın' },
      Japonca: { text: '予約しています。', phonetic: 'yoyaku shite imasu' },
      İtalyanca: { text: 'Ho una prenotazione.', phonetic: 'o una prenotatsyone' },
      Fransızca: { text: "J'ai une réservation.", phonetic: 'je ün rezervasyon' },
      İspanyolca: { text: 'Tengo una reserva.', phonetic: 'tengo una reserba' },
      Almanca: { text: 'Ich habe eine Reservierung.', phonetic: 'ih habe ayne rezervirung' },
      Korece: { text: '예약했어요.', phonetic: 'yeyakhaesseoyo' },
      Çince: { text: '我有预订。', phonetic: 'wǒ yǒu yùdìng' },
      Arapça: { text: 'لدي حجز.', phonetic: 'ladayya hajz' },
      Rusça: { text: 'У меня есть бронь.', phonetic: 'u menya yest bron' },
      Portekizce: { text: 'Tenho uma reserva.', phonetic: 'tenyo uma reserva' },
      Yunanca: { text: 'Έχω κράτηση.', phonetic: 'eho kratisi' },
    },
  },
  {
    id: 'konaklama-2',
    category: 'konaklama',
    tr: 'Can I see the room?',
    translations: {
      İngilizce: { text: 'Can I see the room?', phonetic: 'ken ay sii dı ruum' },
      Japonca: { text: '部屋を見せてください。', phonetic: 'heya o misete kudasai' },
      İtalyanca: { text: 'Posso vedere la camera?', phonetic: 'posso vedere la kamera' },
    },
  },
  {
    id: 'konaklama-3',
    category: 'konaklama',
    tr: 'What time is breakfast?',
    translations: {
      İngilizce: { text: 'What time is breakfast?', phonetic: 'vat taym iz brek-fıst' },
      Japonca: { text: '朝食は何時ですか？', phonetic: 'choushoku wa nanji desu ka' },
      İtalyanca: { text: 'A che ora è la colazione?', phonetic: 'a ke ora e la kolatsyone' },
      Fransızca: { text: 'À quelle heure est le petit-déjeuner ?', phonetic: 'a kel ör e lö pöti dezöne' },
      İspanyolca: { text: '¿A qué hora es el desayuno?', phonetic: 'a ke ora es el desayuno' },
      Almanca: { text: 'Um wie viel Uhr ist das Frühstück?', phonetic: 'um vi fil ur ist das frühştük' },
      Korece: { text: '조식은 몇 시예요?', phonetic: 'josigeun myeot siyeyo' },
      Çince: { text: '早餐几点？', phonetic: 'zǎocān jǐ diǎn' },
      Arapça: { text: 'في أي ساعة الإفطار؟', phonetic: 'fi ayy sa\'a al-iftar' },
      Rusça: { text: 'Во сколько завтрак?', phonetic: 'vo skolko zavtrak' },
      Portekizce: { text: 'A que horas é o pequeno-almoço?', phonetic: 'a ke oras e o pekeno almoso' },
      Yunanca: { text: 'Τι ώρα είναι το πρωινό;', phonetic: 'ti ora ine to proino' },
    },
  },
  {
    id: 'konaklama-4',
    category: 'konaklama',
    tr: 'I lost my key.',
    translations: {
      İngilizce: { text: 'I lost my key.', phonetic: 'ay lost may kii' },
      Japonca: { text: '鍵をなくしました。', phonetic: 'kagi o nakushimashita' },
      İtalyanca: { text: 'Ho perso la chiave.', phonetic: 'o perso la kiave' },
    },
  },
  {
    id: 'acil-1',
    category: 'acil',
    tr: 'Help!',
    translations: {
      İngilizce: { text: 'Help me, please!', phonetic: 'help mi, pliiz' },
      Japonca: { text: '助けてください！', phonetic: 'tasukete kudasai' },
      İtalyanca: { text: 'Aiutatemi!', phonetic: 'ayutatemi' },
      Fransızca: { text: 'Aidez-moi !', phonetic: 'ede mua' },
      İspanyolca: { text: '¡Ayúdeme!', phonetic: 'ayúdeme' },
      Almanca: { text: 'Helfen Sie mir!', phonetic: 'helfen zi mir' },
      Korece: { text: '도와주세요!', phonetic: 'dowajuseyo' },
      Çince: { text: '请帮帮我！', phonetic: 'qǐng bāngbang wǒ' },
      Arapça: { text: 'ساعدوني!', phonetic: "sa'iduni" },
      Rusça: { text: 'Помогите!', phonetic: 'pomogite' },
      Portekizce: { text: 'Ajude-me!', phonetic: 'ajude me' },
      Yunanca: { text: 'Βοηθήστε με!', phonetic: 'voithiste me' },
    },
  },
  {
    id: 'acil-2',
    category: 'acil',
    tr: 'Call the police.',
    translations: {
      İngilizce: { text: 'Call the police.', phonetic: 'kol dı po-liis' },
      Japonca: { text: '警察を呼んでください。', phonetic: 'keisatsu o yonde kudasai' },
      İtalyanca: { text: 'Chiamate la polizia.', phonetic: 'kiamate la politsia' },
      Fransızca: { text: 'Appelez la police.', phonetic: 'aple la polis' },
      İspanyolca: { text: 'Llame a la policía.', phonetic: 'yame a la polisia' },
      Almanca: { text: 'Rufen Sie die Polizei.', phonetic: 'rufen zi di politsay' },
      Korece: { text: '경찰을 불러 주세요.', phonetic: 'gyeongchareul bulleo juseyo' },
      Çince: { text: '请叫警察。', phonetic: 'qǐng jiào jǐngchá' },
      Arapça: { text: 'اتصلوا بالشرطة.', phonetic: 'ittasilu bish-shurta' },
      Rusça: { text: 'Вызовите полицию.', phonetic: 'vyzovite politsiyu' },
      Portekizce: { text: 'Chame a polícia.', phonetic: 'şame a polisia' },
      Yunanca: { text: 'Καλέστε την αστυνομία.', phonetic: 'kaleste tin astynomia' },
    },
  },
  {
    id: 'acil-3',
    category: 'acil',
    tr: 'I lost my wallet.',
    translations: {
      İngilizce: { text: 'I lost my wallet.', phonetic: 'ay lost may vol-ıt' },
      Japonca: { text: '財布をなくしました。', phonetic: 'saifu o nakushimashita' },
      İtalyanca: { text: 'Ho perso il portafoglio.', phonetic: 'o perso il portafolyo' },
    },
  },
  {
    id: 'acil-4',
    category: 'acil',
    tr: 'I lost my passport.',
    translations: {
      İngilizce: { text: 'I lost my passport.', phonetic: 'ay lost may pas-port' },
      Japonca: { text: 'パスポートをなくしました。', phonetic: 'pasupooto o nakushimashita' },
      İtalyanca: { text: 'Ho perso il passaporto.', phonetic: 'o perso il passaporto' },
    },
  },
  {
    id: 'saglik-1',
    category: 'saglik',
    tr: 'Where is the hospital?',
    translations: {
      İngilizce: { text: 'Where is the hospital?', phonetic: 'ver iz dı hos-pi-tıl' },
      Japonca: { text: '病院はどこですか？', phonetic: 'byouin wa doko desu ka' },
      İtalyanca: { text: "Dov'è l'ospedale?", phonetic: 'dove lospedale' },
      Fransızca: { text: "Où est l'hôpital ?", phonetic: 'u e lopital' },
      İspanyolca: { text: '¿Dónde está el hospital?', phonetic: 'donde esta el ospital' },
      Almanca: { text: 'Wo ist das Krankenhaus?', phonetic: 'vo ist das krankenhaus' },
      Korece: { text: '병원이 어디예요?', phonetic: 'byeongwoni eodiyeyo' },
      Çince: { text: '医院在哪里？', phonetic: 'yīyuàn zài nǎlǐ' },
      Arapça: { text: 'أين المستشفى؟', phonetic: 'ayna al-mustashfa' },
      Rusça: { text: 'Где больница?', phonetic: 'gde bolnitsa' },
      Portekizce: { text: 'Onde fica o hospital?', phonetic: 'onde fika o ospital' },
      Yunanca: { text: 'Πού είναι το νοσοκομείο;', phonetic: 'pu ine to nosokomeio' },
    },
  },
  {
    id: 'saglik-2',
    category: 'saglik',
    tr: 'I have a headache.',
    translations: {
      İngilizce: { text: 'I have a headache.', phonetic: 'ay hev e hed-eyk' },
      Japonca: { text: '頭が痛いです。', phonetic: 'atama ga itai desu' },
      İtalyanca: { text: 'Ho mal di testa.', phonetic: 'o mal di testa' },
    },
  },
  {
    id: 'saglik-3',
    category: 'saglik',
    tr: 'Is there a pharmacy?',
    translations: {
      İngilizce: { text: 'Is there a pharmacy?', phonetic: 'iz der e far-mı-si' },
      Japonca: { text: '薬局はありますか？', phonetic: 'yakkyoku wa arimasu ka' },
      İtalyanca: { text: "C'è una farmacia?", phonetic: 'çe una farmaçia' },
      Fransızca: { text: 'Y a-t-il une pharmacie ?', phonetic: 'i a til ün farmasi' },
      İspanyolca: { text: '¿Hay una farmacia?', phonetic: 'ay una farmasia' },
      Almanca: { text: 'Gibt es eine Apotheke?', phonetic: 'gibt es ayne apoteke' },
      Korece: { text: '약국이 있어요?', phonetic: 'yakgugi isseoyo' },
      Çince: { text: '有药店吗？', phonetic: 'yǒu yàodiàn ma' },
      Arapça: { text: 'هل هناك صيدلية؟', phonetic: 'hal hunaka saydaliyya' },
      Rusça: { text: 'Есть аптека?', phonetic: 'yest apteka' },
      Portekizce: { text: 'Há uma farmácia?', phonetic: 'a uma farmasia' },
      Yunanca: { text: 'Υπάρχει φαρμακείο;', phonetic: 'iparhi farmakeio' },
    },
  },
  {
    id: 'saglik-4',
    category: 'saglik',
    tr: 'Call an ambulance.',
    translations: {
      İngilizce: { text: 'Call an ambulance.', phonetic: 'kol en em-bu-lıns' },
      Japonca: { text: '救急車を呼んでください。', phonetic: 'kyuukyuusha o yonde kudasai' },
      İtalyanca: { text: "Chiamate un'ambulanza.", phonetic: 'kiamate un ambulantsa' },
    },
  },
  {
    id: 'sayilar-1',
    category: 'sayilar',
    tr: 'One',
    translations: {
      İngilizce: { text: 'One', phonetic: 'van' },
      Japonca: { text: '一', phonetic: 'ichi' },
      İtalyanca: { text: 'Uno', phonetic: 'uno' },
      Fransızca: { text: 'Un', phonetic: 'ön' },
      İspanyolca: { text: 'Uno', phonetic: 'uno' },
      Almanca: { text: 'Eins', phonetic: 'ayns' },
      Korece: { text: '하나', phonetic: 'hana' },
      Çince: { text: '一', phonetic: 'yī' },
      Arapça: { text: 'واحد', phonetic: 'wahid' },
      Rusça: { text: 'Один', phonetic: 'odin' },
      Portekizce: { text: 'Um', phonetic: 'un' },
      Yunanca: { text: 'Ένα', phonetic: 'ena' },
    },
  },
  {
    id: 'sayilar-2',
    category: 'sayilar',
    tr: 'Two',
    translations: {
      İngilizce: { text: 'Two', phonetic: 'tuu' },
      Japonca: { text: '二', phonetic: 'ni' },
      İtalyanca: { text: 'Due', phonetic: 'due' },
      Fransızca: { text: 'Deux', phonetic: 'dö' },
      İspanyolca: { text: 'Dos', phonetic: 'dos' },
      Almanca: { text: 'Zwei', phonetic: 'tsvay' },
      Korece: { text: '둘', phonetic: 'dul' },
      Çince: { text: '二', phonetic: 'èr' },
      Arapça: { text: 'اثنان', phonetic: 'ithnan' },
      Rusça: { text: 'Два', phonetic: 'dva' },
      Portekizce: { text: 'Dois', phonetic: 'doys' },
      Yunanca: { text: 'Δύο', phonetic: 'dio' },
    },
  },
  {
    id: 'sayilar-3',
    category: 'sayilar',
    tr: 'Three',
    translations: {
      İngilizce: { text: 'Three', phonetic: 'trii' },
      Japonca: { text: '三', phonetic: 'san' },
      İtalyanca: { text: 'Tre', phonetic: 'tre' },
    },
  },
  {
    id: 'sayilar-4',
    category: 'sayilar',
    tr: 'Ten',
    translations: {
      İngilizce: { text: 'Ten', phonetic: 'ten' },
      Japonca: { text: '十', phonetic: 'juu' },
      İtalyanca: { text: 'Dieci', phonetic: 'dyeçi' },
    },
  },
  {
    id: 'sayilar-5',
    category: 'sayilar',
    tr: 'One hundred',
    translations: {
      İngilizce: { text: 'One hundred', phonetic: 'van han-dred' },
      Japonca: { text: '百', phonetic: 'hyaku' },
      İtalyanca: { text: 'Cento', phonetic: 'çento' },
    },
  },
  {
    id: 'yon-1',
    category: 'yon',
    tr: 'Turn right.',
    translations: {
      İngilizce: { text: 'Turn right.', phonetic: 'törn rayt' },
      Japonca: { text: '右に曲がってください。', phonetic: 'migi ni magatte kudasai' },
      İtalyanca: { text: 'Gira a destra.', phonetic: 'gira a destra' },
      Fransızca: { text: 'Tournez à droite.', phonetic: 'turne a druat' },
      İspanyolca: { text: 'Gire a la derecha.', phonetic: 'hire a la derecha' },
      Almanca: { text: 'Biegen Sie rechts ab.', phonetic: 'bigen zi rehts ap' },
      Korece: { text: '오른쪽으로 도세요.', phonetic: 'oreunjjogeuro doseyo' },
      Çince: { text: '请右转。', phonetic: 'qǐng yòu zhuǎn' },
      Arapça: { text: 'اتجه يمينًا.', phonetic: 'ittajih yaminan' },
      Rusça: { text: 'Поверните направо.', phonetic: 'povernite napravo' },
      Portekizce: { text: 'Vire à direita.', phonetic: 'vire a direyta' },
      Yunanca: { text: 'Στρίψτε δεξιά.', phonetic: 'strips te dexia' },
    },
  },
  {
    id: 'yon-2',
    category: 'yon',
    tr: 'Turn left.',
    translations: {
      İngilizce: { text: 'Turn left.', phonetic: 'törn left' },
      Japonca: { text: '左に曲がってください。', phonetic: 'hidari ni magatte kudasai' },
      İtalyanca: { text: 'Gira a sinistra.', phonetic: 'gira a sinistra' },
      Fransızca: { text: 'Tournez à gauche.', phonetic: 'turne a goş' },
      İspanyolca: { text: 'Gire a la izquierda.', phonetic: 'hire a la iskierda' },
      Almanca: { text: 'Biegen Sie links ab.', phonetic: 'bigen zi links ap' },
      Korece: { text: '왼쪽으로 도세요.', phonetic: 'oenjjogeuro doseyo' },
      Çince: { text: '请左转。', phonetic: 'qǐng zuǒ zhuǎn' },
      Arapça: { text: 'اتجه يسارًا.', phonetic: 'ittajih yasaran' },
      Rusça: { text: 'Поверните налево.', phonetic: 'povernite nalevo' },
      Portekizce: { text: 'Vire à esquerda.', phonetic: 'vire a eskerda' },
      Yunanca: { text: 'Στρίψτε αριστερά.', phonetic: 'strips te aristera' },
    },
  },
  {
    id: 'yon-3',
    category: 'yon',
    tr: 'Go straight.',
    translations: {
      İngilizce: { text: 'Go straight.', phonetic: 'gou streyt' },
      Japonca: { text: 'まっすぐ行ってください。', phonetic: 'massugu itte kudasai' },
      İtalyanca: { text: 'Vai dritto.', phonetic: 'vay dritto' },
    },
  },
  {
    id: 'yon-4',
    category: 'yon',
    tr: 'Is it near?',
    translations: {
      İngilizce: { text: 'Is it near?', phonetic: 'iz it niır' },
      Japonca: { text: '近いですか？', phonetic: 'chikai desu ka' },
      İtalyanca: { text: 'È vicino?', phonetic: 'e viçino' },
    },
  },
]

export function getPocketPhrases(languageId: string): PocketPhrase[] {
  return POCKET_ENTRIES.flatMap((entry) => {
    const translation = entry.translations[languageId]
    if (!translation) return []
    return [
      {
        id: entry.id,
        category: entry.category,
        categoryLabel: CATEGORY_LABELS[entry.category],
        tr: entry.tr,
        text: translation.text,
        phonetic: translation.phonetic,
      },
    ]
  })
}
