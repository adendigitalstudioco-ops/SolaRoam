import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, MapPin, Plus } from 'lucide-react'
import NewPostSheet from '../components/NewPostSheet'
import PostCard from '../components/PostCard'
import { FEED_LOCATIONS, type PostType } from '../mock/posts'
import { useAppStore } from '../store/useAppStore'

type Filter = 'all' | PostType

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'photo', label: 'Photo' },
  { key: 'video', label: 'Video' },
  { key: 'text', label: 'Text' },
]

function SkeletonFeed() {
  return (
    <div className="space-y-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-slate-200" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-2.5 w-32 rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-3 h-3 w-full rounded bg-slate-100" />
          <div className="mt-1.5 h-3 w-2/3 rounded bg-slate-100" />
          <div className="mt-3 h-40 w-full rounded-xl bg-slate-200" />
        </div>
      ))}
    </div>
  )
}

export default function Community() {
  const posts = useAppStore((s) => s.posts)
  const [locationId, setLocationId] = useState(FEED_LOCATIONS[0]?.id ?? 'sultanahmet')
  const [locationOpen, setLocationOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [loading, setLoading] = useState(true)
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timer)
  }, [locationId])

  const location = FEED_LOCATIONS.find((item) => item.id === locationId) ?? FEED_LOCATIONS[0]

  const filtered = useMemo(
    () =>
      posts.filter(
        (post) =>
          post.locationId === locationId && (filter === 'all' || post.type === filter),
      ),
    [posts, locationId, filter],
  )

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Community</h1>
        <div className="relative">
          <button
            onClick={() => setLocationOpen((value) => !value)}
            className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
          >
            <MapPin size={13} className="text-teal-600" />
            {location?.name ?? 'Location'}
            <ChevronDown size={13} className="text-slate-400" />
          </button>
          {locationOpen && (
            <div className="absolute right-0 top-10 z-30 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              {FEED_LOCATIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setLocationId(item.id)
                    setLocationOpen(false)
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-medium ${
                    item.id === locationId
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <MapPin size={12} />
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((item) => (
          <button
            key={item.key}
            onClick={() => setFilter(item.key)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              filter === item.key
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-500'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <SkeletonFeed />
      ) : filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-2xl">
            📍
          </span>
          <div>
            <p className="text-sm font-bold text-slate-800">Be the first to post here</p>
            <p className="mt-1 text-xs text-slate-500">
              No posts yet for {location?.name ?? 'this location'}.
            </p>
          </div>
          <button
            onClick={() => setSheetOpen(true)}
            className="mt-1 rounded-full bg-teal-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Share a post
          </button>
        </div>
      )}

      <button
        onClick={() => setSheetOpen(true)}
        className="absolute bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-600/30"
        aria-label="New post"
      >
        <Plus size={26} />
      </button>

      {sheetOpen && location && (
        <NewPostSheet
          locationId={location.id}
          locationName={location.name}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </section>
  )
}
