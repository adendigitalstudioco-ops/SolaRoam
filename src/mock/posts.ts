import { PLACES } from './places'

export type PostType = 'photo' | 'video' | 'text'

export type PostComment = {
  id: string
  author: string
  text: string
}

export type Post = {
  id: string
  author: string
  avatarColor: string
  locationId: string
  locationName: string
  text: string
  type: PostType
  imageUrl?: string
  videoPoster?: string
  likes: number
  liked: boolean
  rating: number
  time: string
  comments: PostComment[]
}

export const FEED_LOCATIONS = PLACES.filter((place) => place.type === 'tourist').map((place) => ({
  id: place.id,
  name: place.name,
}))

function photo(seed: string) {
  return `https://picsum.photos/seed/${seed}/600/420`
}

export const POSTS: Post[] = [
  {
    id: 'post-1',
    author: 'Deniz',
    avatarColor: 'bg-teal-600',
    locationId: 'sultanahmet',
    locationName: 'Sultanahmet Mosque',
    text: 'The courtyard was almost empty in the first light of morning. Don\'t miss this quiet!',
    type: 'photo',
    imageUrl: photo('sultanahmet-sabah'),
    likes: 128,
    liked: false,
    rating: 5,
    time: '2 hours ago',
    comments: [
      { id: 'c-1-1', author: 'Mert', text: 'The light is amazing, what time did you go?' },
      { id: 'c-1-2', author: 'Selin', text: 'I\'m going tomorrow morning too.' },
    ],
  },
  {
    id: 'post-2',
    author: 'Zeynep',
    avatarColor: 'bg-amber-500',
    locationId: 'galata',
    locationName: 'Galata Tower',
    text: 'The line at the tower is long at sunset, but the view is definitely worth it.',
    type: 'video',
    videoPoster: photo('galata-gunbatimi'),
    likes: 214,
    liked: true,
    rating: 5,
    time: '4 hours ago',
    comments: [
      { id: 'c-2-1', author: 'Can', text: 'Watching the video made me feel like I was there.' },
      { id: 'c-2-2', author: 'Elif', text: 'Is the observation deck ticket included?' },
    ],
  },
  {
    id: 'post-3',
    author: 'Mert',
    avatarColor: 'bg-sky-600',
    locationId: 'ayasofya',
    locationName: 'Hagia Sophia',
    text: 'The play of light inside and the huge domes are truly mesmerizing.',
    type: 'photo',
    imageUrl: photo('ayasofya-kubbe'),
    likes: 96,
    liked: false,
    rating: 5,
    time: '5 hours ago',
    comments: [{ id: 'c-3-1', author: 'Deniz', text: 'Did you get an audio guide?' }],
  },
  {
    id: 'post-4',
    author: 'Can',
    avatarColor: 'bg-rose-500',
    locationId: 'topkapi',
    locationName: 'Topkapi Palace',
    text: 'The Harem section requires an extra ticket, don\'t forget to add it to your budget.',
    type: 'text',
    likes: 41,
    liked: false,
    rating: 4,
    time: '7 hours ago',
    comments: [
      { id: 'c-4-1', author: 'Zeynep', text: 'I completely agree, the courtyards are huge.' },
      { id: 'c-4-2', author: 'Burak', text: 'The treasury collection was my favorite.' },
    ],
  },
  {
    id: 'post-5',
    author: 'Selin',
    avatarColor: 'bg-violet-600',
    locationId: 'sultanahmet',
    locationName: 'Sultanahmet Mosque',
    text: 'Binoculars are a must to see the details of the blue tiles up close.',
    type: 'photo',
    imageUrl: photo('sultanahmet-cini'),
    likes: 73,
    liked: false,
    rating: 4,
    time: '9 hours ago',
    comments: [{ id: 'c-5-1', author: 'Selin', text: 'It looks great even with a phone camera.' }],
  },
  {
    id: 'post-6',
    author: 'Burak',
    avatarColor: 'bg-emerald-600',
    locationId: 'kizkulesi',
    locationName: 'Maiden\'s Tower',
    text: 'The coolness of the Bosphorus on the boat ride makes you forget everything.',
    type: 'video',
    videoPoster: photo('kizkulesi-tekne'),
    likes: 156,
    liked: false,
    rating: 5,
    time: '12 hours ago',
    comments: [{ id: 'c-6-1', author: 'Ayşe', text: 'Where did you find the boat times?' }],
  },
  {
    id: 'post-7',
    author: 'Ayşe',
    avatarColor: 'bg-orange-500',
    locationId: 'galata',
    locationName: 'Galata Tower',
    text: 'Walking up from Karakoy is tiring, but the streets are very pleasant.',
    type: 'text',
    likes: 28,
    liked: false,
    rating: 4,
    time: '1 day ago',
    comments: [{ id: 'c-7-1', author: 'Mert', text: 'The coffee shops in the side streets are great.' }],
  },
  {
    id: 'post-8',
    author: 'Elif',
    avatarColor: 'bg-pink-500',
    locationId: 'dolmabahce',
    locationName: 'Dolmabahce Palace',
    text: 'The magnolias in the garden have bloomed, stunning together with the Bosphorus view.',
    type: 'photo',
    imageUrl: photo('dolmabahce-manolya'),
    likes: 88,
    liked: true,
    rating: 5,
    time: '1 day ago',
    comments: [
      { id: 'c-8-1', author: 'Deniz', text: 'Is the garden entrance separate?' },
      { id: 'c-8-2', author: 'Can', text: 'This shot turned out really nice.' },
    ],
  },
]
