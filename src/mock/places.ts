export type PlaceType = 'tourist' | 'partner' | 'chain'

export type Product = {
  name: string
  priceTRY: number
}

export type Review = {
  id: string
  author: string
  rating: number
  text: string
}

export type Place = {
  id: string
  name: string
  lat: number
  lng: number
  type: PlaceType
  desc: string
  rating: number
  visited: boolean
  products: Product[]
  reviews: Review[]
  cashbackBoost?: number
}

const REVIEW_POOL = [
  { author: 'Deniz', rating: 5, text: 'The view and atmosphere were amazing, I would come back.' },
  { author: 'Mert', rating: 4, text: 'Prices are reasonable and the service is quite fast.' },
  { author: 'Zeynep', rating: 5, text: 'A perfect spot for taking photos.' },
  { author: 'Can', rating: 4, text: 'It was crowded, but worth the experience.' },
  { author: 'Elif', rating: 5, text: 'Ideal for earning cashback, I recommend it.' },
  { author: 'Selin', rating: 4, text: 'The staff were attentive and the place was very pleasant.' },
]

function reviewsFor(index: number): Review[] {
  return [0, 1, 2].map((offset) => {
    const item = REVIEW_POOL[(index + offset) % REVIEW_POOL.length]
    return {
      id: `rev-${index}-${offset}`,
      author: item.author,
      rating: item.rating,
      text: item.text,
    }
  })
}

export const PLACES: Place[] = [
  {
    id: 'ayasofya',
    name: 'Hagia Sophia',
    lat: 41.0086,
    lng: 28.9802,
    type: 'tourist',
    desc: 'A historic landmark that has stood for centuries, with breathtaking architecture.',
    rating: 4.9,
    visited: false,
    products: [
      { name: 'Admission ticket', priceTRY: 450 },
      { name: 'Audio guide', priceTRY: 120 },
    ],
    reviews: reviewsFor(0),
  },
  {
    id: 'sultanahmet',
    name: 'Sultanahmet Mosque',
    lat: 41.0054,
    lng: 28.9768,
    type: 'tourist',
    desc: 'Famous for its blue tiles, one of Istanbul’s iconic mosques.',
    rating: 4.8,
    visited: false,
    products: [{ name: 'Admission (free)', priceTRY: 0 }],
    reviews: reviewsFor(1),
  },
  {
    id: 'galata',
    name: 'Galata Tower',
    lat: 41.0256,
    lng: 28.9741,
    type: 'tourist',
    desc: 'The most famous lookout point for panoramic views of the city.',
    rating: 4.7,
    visited: false,
    products: [
      { name: 'Observation deck ticket', priceTRY: 350 },
      { name: 'Museum entry', priceTRY: 200 },
    ],
    reviews: reviewsFor(2),
  },
  {
    id: 'topkapi',
    name: 'Topkapi Palace',
    lat: 41.0115,
    lng: 28.9833,
    type: 'tourist',
    desc: 'An Ottoman palace worth visiting for its courtyards and treasury collection.',
    rating: 4.8,
    visited: false,
    products: [
      { name: 'Palace entry', priceTRY: 500 },
      { name: 'Harem entry', priceTRY: 250 },
    ],
    reviews: reviewsFor(3),
  },
  {
    id: 'kizkulesi',
    name: "Maiden's Tower",
    lat: 41.0211,
    lng: 29.0041,
    type: 'tourist',
    desc: 'An iconic tower in the middle of the Bosphorus, surrounded by legends.',
    rating: 4.6,
    visited: false,
    products: [
      { name: 'Boat + entry', priceTRY: 300 },
      { name: 'Tower cafe menu', priceTRY: 180 },
    ],
    reviews: reviewsFor(4),
  },
  {
    id: 'yerebatan',
    name: 'Basilica Cistern',
    lat: 41.0084,
    lng: 28.9779,
    type: 'tourist',
    desc: 'An impressive underground cistern with columns and dim lighting.',
    rating: 4.7,
    visited: false,
    products: [{ name: 'Admission ticket', priceTRY: 400 }],
    reviews: reviewsFor(5),
  },
  {
    id: 'dolmabahce',
    name: 'Dolmabahce Palace',
    lat: 41.0392,
    lng: 29.0,
    type: 'tourist',
    desc: 'A magnificent palace and garden experience on the Bosphorus shore.',
    rating: 4.6,
    visited: false,
    products: [
      { name: 'Selamlik entry', priceTRY: 450 },
      { name: 'Harem entry', priceTRY: 250 },
    ],
    reviews: reviewsFor(6),
  },
  {
    id: 'kadikoy-boga',
    name: 'Kadikoy Bull Statue',
    lat: 40.9909,
    lng: 29.0257,
    type: 'tourist',
    desc: 'Kadikoy’s meeting point, surrounded by cafes and shops.',
    rating: 4.3,
    visited: false,
    products: [{ name: 'City tour start', priceTRY: 0 }],
    reviews: reviewsFor(7),
  },
  {
    id: 'karakoy-firin',
    name: 'Karakoy Bakery & Coffee',
    lat: 41.0236,
    lng: 28.9745,
    type: 'partner',
    desc: 'A cozy corner serving fresh pastries and third-wave coffee.',
    rating: 4.7,
    visited: false,
    cashbackBoost: 0.1,
    products: [
      { name: 'Filter coffee', priceTRY: 95 },
      { name: 'Butter croissant', priceTRY: 120 },
      { name: 'Breakfast plate', priceTRY: 240 },
    ],
    reviews: reviewsFor(8),
  },
  {
    id: 'galata-lokantasi',
    name: 'Galata Restaurant',
    lat: 41.0247,
    lng: 28.9738,
    type: 'partner',
    desc: 'A neighborhood favorite for home-style cooking and its daily menu.',
    rating: 4.6,
    visited: false,
    cashbackBoost: 0.15,
    products: [
      { name: 'Soup of the day', priceTRY: 85 },
      { name: 'Main course', priceTRY: 260 },
      { name: 'Dessert', priceTRY: 110 },
    ],
    reviews: reviewsFor(9),
  },
  {
    id: 'tophane-butik',
    name: 'Tophane Boutique',
    lat: 41.0262,
    lng: 28.977,
    type: 'partner',
    desc: 'A small boutique where you can find products by local designers.',
    rating: 4.5,
    visited: false,
    cashbackBoost: 0.2,
    products: [
      { name: 'Handmade bag', priceTRY: 850 },
      { name: 'Ceramic mug', priceTRY: 320 },
      { name: 'Designer t-shirt', priceTRY: 450 },
    ],
    reviews: reviewsFor(10),
  },
  {
    id: 'karakoy-kahve',
    name: 'Karakoy Coffee Workshop',
    lat: 41.0228,
    lng: 28.9748,
    type: 'partner',
    desc: 'A cafe that roasts its own beans, with quiet corners for working.',
    rating: 4.8,
    visited: false,
    cashbackBoost: 0.1,
    products: [
      { name: 'Espresso', priceTRY: 70 },
      { name: 'Latte', priceTRY: 105 },
      { name: 'Cheesecake', priceTRY: 130 },
    ],
    reviews: reviewsFor(11),
  },
  {
    id: 'kemankes-meyhane',
    name: 'Kemankes Tavern',
    lat: 41.0243,
    lng: 28.9755,
    type: 'partner',
    desc: 'A tavern known for its meze and seafood, great for dinner.',
    rating: 4.6,
    visited: false,
    cashbackBoost: 0.15,
    products: [
      { name: 'Meze platter', priceTRY: 340 },
      { name: 'Grilled fish', priceTRY: 520 },
      { name: 'House wine (glass)', priceTRY: 180 },
    ],
    reviews: reviewsFor(12),
  },
  {
    id: 'mumhane-tasarim',
    name: 'Mumhane Design',
    lat: 41.023,
    lng: 28.9735,
    type: 'partner',
    desc: 'A jewelry and accessories workshop with special gift pieces.',
    rating: 4.4,
    visited: false,
    cashbackBoost: 0.2,
    products: [
      { name: 'Silver necklace', priceTRY: 690 },
      { name: 'Leather wallet', priceTRY: 540 },
    ],
    reviews: reviewsFor(13),
  },
  {
    id: 'bogaz-kahve',
    name: 'Bosphorus Coffee',
    lat: 41.015,
    lng: 28.97,
    type: 'chain',
    desc: 'A convenient coffee chain with locations all over the city.',
    rating: 4.1,
    visited: false,
    products: [
      { name: 'Americano', priceTRY: 75 },
      { name: 'Caramel Latte', priceTRY: 110 },
      { name: 'Sandwich', priceTRY: 95 },
    ],
    reviews: reviewsFor(14),
  },
  {
    id: 'sehir-market',
    name: 'City Market',
    lat: 41.019,
    lng: 28.965,
    type: 'chain',
    desc: 'A 24/7 market for essentials and snacks.',
    rating: 4.0,
    visited: false,
    products: [
      { name: 'Water (0.5 L)', priceTRY: 15 },
      { name: 'Sandwich', priceTRY: 65 },
      { name: 'Fruit juice', priceTRY: 40 },
    ],
    reviews: reviewsFor(15),
  },
  {
    id: 'kitap-duragi',
    name: 'Book Stop',
    lat: 41.01,
    lng: 28.968,
    type: 'chain',
    desc: 'A bookstore where you can find books and maps for your trip.',
    rating: 4.4,
    visited: false,
    products: [
      { name: 'Travel guide', priceTRY: 280 },
      { name: 'Novel', priceTRY: 190 },
      { name: 'City map', priceTRY: 90 },
    ],
    reviews: reviewsFor(16),
  },
  {
    id: 'anadolu-firin',
    name: 'Anatolia Bakery',
    lat: 40.995,
    lng: 29.027,
    type: 'chain',
    desc: 'A bakery chain serving fresh daily bread and simit varieties.',
    rating: 4.2,
    visited: false,
    products: [
      { name: 'Simit', priceTRY: 20 },
      { name: 'Whole wheat bread', priceTRY: 45 },
      { name: 'Savory pastry', priceTRY: 30 },
    ],
    reviews: reviewsFor(17),
  },
]
