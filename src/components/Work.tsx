import { videosIn } from '../content/videos'
import { Drift } from './Drift'
import { Reel } from './Reel'
import { Splice } from './Splice'
import { VideoTile, type PlayVideo } from './VideoTile'

export function Work({ onPlay }: { onPlay: PlayVideo }) {
  const montages = videosIn('montages')
  const tall = montages.filter((video) => video.aspect < 1)
  const wide = montages.filter((video) => video.aspect >= 1)

  return (
    <div id="work">
      <Reel id="social" title="Social" videos={videosIn('social')} onPlay={onPlay} />

      <section
        className="gutter section-y overflow-clip rounded-tr-slab rounded-bl-slab bg-steel"
        aria-labelledby="music"
      >
        <div className="frame">
          <h2 id="music" className="title">
            <Splice>Music Videos</Splice>
          </h2>
          <div className="mt-[clamp(1.25rem,3vw,2.5rem)] grid gap-6">
            {videosIn('music').map((video) => (
              <Drift key={video.number} y="12%" scale={0.86}>
                <VideoTile video={video} onPlay={onPlay} />
              </Drift>
            ))}
          </div>
        </div>
      </section>

      <section className="gutter section-y overflow-x-clip" aria-labelledby="montages">
        <div className="frame">
          <h2 id="montages" className="title">
            <Splice>Montages</Splice>
          </h2>
          {/*
            From tablets up this is one 16:9 block, the same size as the music video above it.
            Tall videos keep their shape. Wide ones share the remaining column by height.
          */}
          <div className="mt-[clamp(1.25rem,3vw,2.5rem)] flex flex-col gap-[clamp(0.75rem,1.2vw,1.25rem)] sm:aspect-video sm:flex-row">
            {tall.map((video) => (
              <Drift key={video.number} x="-14%" className="shrink-0 sm:h-full" fill>
                <VideoTile
                  video={video}
                  onPlay={onPlay}
                  shape="aspect-4/5 sm:aspect-(--aspect)"
                  className="w-full sm:h-full sm:w-auto"
                />
              </Drift>
            ))}
            {/* One block, so the stacked videos stay aligned while they move. */}
            <Drift x="14%" className="min-w-0 flex-1" fill>
              <div className="flex h-full flex-col gap-[clamp(0.75rem,1.2vw,1.25rem)]">
                {wide.map((video) => (
                  <div
                    key={video.number}
                    className="min-h-0 sm:basis-0"
                    style={{ flexGrow: 1 / video.aspect }}
                  >
                    <VideoTile
                      video={video}
                      onPlay={onPlay}
                      shape="aspect-(--aspect) sm:aspect-auto"
                      className="w-full sm:h-full"
                    />
                  </div>
                ))}
              </div>
            </Drift>
          </div>
        </div>
      </section>

      <section className="gutter section-y overflow-x-clip pt-0" aria-labelledby="sound">
        <div className="frame">
          <h2 id="sound" className="title">
            <Splice>Sound</Splice> <Splice delay={0.08}>Design</Splice>
          </h2>
          <div className="mt-[clamp(1.25rem,3vw,2.5rem)] grid gap-6">
            {videosIn('sound').map((video) => (
              <Drift key={video.number} y="12%" scale={0.86}>
                <VideoTile video={video} onPlay={onPlay} />
              </Drift>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
