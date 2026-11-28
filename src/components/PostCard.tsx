import { useState } from 'react'
import { Heart, MapPin, MessageCircle, Play, Send, Star, X } from 'lucide-react'
import type { Post } from '../mock/posts'
import { useAppStore } from '../store/useAppStore'

type Props = {
  post: Post
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={11}
          className={star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
        />
      ))}
    </span>
  )
}

export default function PostCard({ post }: Props) {
  const togglePostLike = useAppStore((s) => s.togglePostLike)
  const addPostComment = useAppStore((s) => s.addPostComment)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [videoOpen, setVideoOpen] = useState(false)

  const submitComment = () => {
    const text = draft.trim()
    if (!text) return
    addPostComment(post.id, {
      id: `c-${Date.now()}`,
      author: 'Elif',
      text,
    })
    setDraft('')
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 px-4 pt-3.5">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${post.avatarColor}`}
        >
          {post.author.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-800">{post.author}</p>
          <p className="flex items-center gap-1 text-[11px] text-slate-500">
            <MapPin size={10} />
            {post.locationName} · {post.time}
          </p>
        </div>
        <Stars rating={post.rating} />
      </div>

      <p className="px-4 pt-2.5 text-sm leading-relaxed text-slate-700">{post.text}</p>

      {post.type === 'photo' && post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.locationName}
          className="mt-3 aspect-[4/3] w-full object-cover"
          loading="lazy"
        />
      )}

      {post.type === 'video' && post.videoPoster && (
        <button
          onClick={() => setVideoOpen(true)}
          className="relative mt-3 block w-full"
          aria-label="Play video"
        >
          <img
            src={post.videoPoster}
            alt={post.locationName}
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-slate-900/25">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-teal-600 shadow-lg">
              <Play size={24} className="ml-0.5 fill-teal-600" />
            </span>
          </span>
        </button>
      )}

      <div className="flex items-center gap-5 px-4 py-3">
        <button
          onClick={() => togglePostLike(post.id)}
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            post.liked ? 'text-rose-500' : 'text-slate-500'
          }`}
        >
          <Heart size={17} className={post.liked ? 'fill-rose-500' : ''} />
          {post.likes}
        </button>
        <button
          onClick={() => setCommentsOpen((value) => !value)}
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            commentsOpen ? 'text-teal-600' : 'text-slate-500'
          }`}
        >
          <MessageCircle size={17} />
          {post.comments.length}
        </button>
      </div>

      {commentsOpen && (
        <div className="space-y-2 border-t border-slate-100 px-4 py-3">
          {post.comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                {comment.author.charAt(0)}
              </span>
              <p className="text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-slate-800">{comment.author}</span> {comment.text}
              </p>
            </div>
          ))}
          <div className="flex items-center gap-2 pt-1">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitComment()
              }}
              placeholder="Write a comment..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-teal-600"
            />
            <button
              onClick={submitComment}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-600 text-white"
              aria-label="Send comment"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {videoOpen && post.videoPoster && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/80 px-5">
          <div className="w-full overflow-hidden rounded-2xl bg-black">
            <div className="relative">
              <img src={post.videoPoster} alt={post.locationName} className="w-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-teal-600">
                  <Play size={28} className="ml-1 fill-teal-600" />
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <span className="text-[11px] font-medium text-white">Demo video · {post.author}</span>
              <span className="h-1 flex-1 rounded-full bg-white/30">
                <span className="block h-1 w-1/3 rounded-full bg-teal-400" />
              </span>
              <button
                onClick={() => setVideoOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white"
                aria-label="Close video"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
