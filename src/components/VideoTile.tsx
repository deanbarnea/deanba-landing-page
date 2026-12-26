import type { CSSProperties } from 'react'
import { posterFor, type Video } from '../content/videos'
import { PlayIcon } from './PlayIcon'

/** Receives the clicked element too, so the player can zoom out of it. */
export type PlayVideo = (video: Video, origin: HTMLElement) => void

interface VideoTileProps {
  video: Video
  onPlay: PlayVideo
  /** Give it a width or a height. The other side follows from the shape. */
  className?: string
  /** The video's own proportions, unless the layout needs to crop the poster. */
  shape?: string
}

export function VideoTile({
  video,
  onPlay,
  className = 'w-full',
  shape = 'aspect-(--aspect)',
}: VideoTileProps) {
  return (
    <button
      type="button"
      data-media
      onClick={(event) => onPlay(video, event.currentTarget)}
      aria-label={`Play ${video.title}`}
      className={`group relative block shrink-0 overflow-hidden bg-steel ${shape} ${className}`}
      style={{ '--aspect': video.aspect } as CSSProperties}
    >
      <img
        src={posterFor(video.number)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span className="absolute bottom-0 left-0 grid size-14 place-items-center rounded-tr-3xl bg-steel text-white group-hover:bg-white group-hover:text-charcoal lg:size-16">
        <PlayIcon className="size-5" />
      </span>
    </button>
  )
}
