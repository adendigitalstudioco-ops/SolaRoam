import { useState } from 'react'
import { ImagePlus, MapPin, Star, X } from 'lucide-react'
import type { Post } from '../mock/posts'
import { useAppStore } from '../store/useAppStore'

type Props = {
  locationId: string
  locationName: string
  onClose: () => void
}

export default function NewPostSheet({ locationId, locationName, onClose }: Props) {
  const addPost = useAppStore((s) => s.addPost)
  const showBanner = useAppStore((s) => s.showBanner)
  const [text, setText] = useState('')
  const [rating, setRating] = useState(5)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isVideo, setIsVideo] = useState(false)

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0]
    if (!selected) return
    setFile(selected)
    setIsVideo(selected.type.startsWith('video'))
    setPreview(URL.createObjectURL(selected))
  }

  const handleShare = () => {
    const hasMedia = Boolean(preview)
    const type: Post['type'] = !hasMedia ? 'text' : isVideo ? 'video' : 'photo'
    const post: Post = {
      id: `post-${Date.now()}`,
      author: 'Elif',
      avatarColor: 'bg-pink-500',
      locationId,
      locationName,
      text: text.trim() || 'What a great moment!',
      type,
      imageUrl: type === 'photo' && preview ? preview : undefined,
      videoPoster: type === 'video' && preview ? preview : undefined,
      likes: 0,
      liked: false,
      rating,
      time: 'now',
      comments: [],
    }
    addPost(post)
    showBanner('Your post was added to the feed', 'success')
    onClose()
  }

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button className="absolute inset-0 bg-slate-900/40" onClick={onClose} aria-label="Close" />
      <div className="relative flex max-h-[88%] flex-col rounded-t-3xl bg-white shadow-[0_-8px_30px_rgba(15,23,42,0.25)]">
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 className="text-lg font-bold text-slate-800">New post</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 pb-6">
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-4 text-sm font-semibold text-slate-500">
            <ImagePlus size={18} />
            {file ? file.name : 'Choose a photo or video'}
            <input type="file" accept="image/*,video/*" onChange={handleFile} className="hidden" />
          </label>

          {preview && (
            <div className="mt-3 overflow-hidden rounded-2xl bg-slate-900">
              {isVideo ? (
                <video src={preview} controls className="max-h-56 w-full object-cover" />
              ) : (
                <img src={preview} alt="Preview" className="max-h-56 w-full object-cover" />
              )}
            </div>
          )}

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Share your experience..."
            className="mt-3 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-teal-600"
          />

          <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <MapPin size={14} className="text-teal-600" />
              {locationName}
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setRating(star)} aria-label={`${star} stars`}>
                  <Star
                    size={18}
                    className={
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleShare}
            className="mt-4 w-full rounded-2xl bg-teal-600 py-3 text-sm font-semibold text-white shadow-sm"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  )
}
