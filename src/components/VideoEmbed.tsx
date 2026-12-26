import { fileFor, posterFor, type Video } from '../content/videos'
import { Modal } from './Modal'

const embedUrl = ({ provider, id }: Video['source']) => {
  switch (provider) {
    case 'local':
      return fileFor(id)
    case 'drive':
      return `https://drive.google.com/file/d/${id}/preview`
    case 'youtube':
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
    case 'vimeo':
      return `https://player.vimeo.com/video/${id}?autoplay=1`
  }
}

interface VideoEmbedProps {
  video: Video
  origin: HTMLElement
  onClose: () => void
}

/** Full-screen player. The only place that builds embed URLs, and it loads one video at a time. */
export function VideoEmbed({ video, origin, onClose }: VideoEmbedProps) {
  const player = {
    'data-stage': true,
    src: embedUrl(video.source),
    title: video.title,
    className: 'bg-steel',
    style: {
      aspectRatio: video.aspect,
      width: `min(100%, calc((100dvh - 7.5rem) * ${video.aspect}))`,
    },
  }

  return (
    <Modal label={video.title} origin={() => origin} onClose={onClose}>
      <div className="grid h-full grid-rows-[auto_1fr] gap-4 p-4 sm:p-6">
        <h2 data-fade className="flex min-h-12 items-center pr-28 text-lg leading-tight font-bold sm:text-2xl">
          {video.title}
        </h2>
        <div className="grid min-h-0 place-items-center">
          {video.source.provider === 'local' ? (
            <video {...player} poster={posterFor(video.number)} controls autoPlay playsInline />
          ) : (
            <iframe {...player} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          )}
        </div>
      </div>
    </Modal>
  )
}
