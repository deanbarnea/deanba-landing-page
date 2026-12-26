import { useState } from 'react'
import { Contact, ContactBar } from './components/Contact'
import { Hero } from './components/Hero'
import { Photography } from './components/Photography'
import { VideoEmbed } from './components/VideoEmbed'
import { Work } from './components/Work'
import type { Video } from './content/videos'

export default function App() {
  const [playing, setPlaying] = useState<{ video: Video; origin: HTMLElement } | null>(null)
  const play = (video: Video, origin: HTMLElement) => setPlaying({ video, origin })

  return (
    <>
      <main>
        <Hero onPlay={play} covered={playing !== null} />
        <Work onPlay={play} />
        <Photography />
        <Contact />
      </main>
      <ContactBar />
      {playing && <VideoEmbed {...playing} onClose={() => setPlaying(null)} />}
    </>
  )
}
