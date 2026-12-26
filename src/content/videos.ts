export type Provider = 'local' | 'drive' | 'youtube' | 'vimeo'
export type Category = 'social' | 'music' | 'montages' | 'sound'

export interface Video {
  /** Dean's own numbering. Sets the order inside a category and names the poster file. */
  number: string
  title: string
  category: Category
  /** Width divided by height. */
  aspect: number
  /** For 'local', id names the file in src/assets/videos. */
  source: { provider: Provider; id: string }
}

/**
 * To add a video, add an entry here, a poster at src/assets/posters/<number>.webp
 * and, for a local video, a web-sized file at src/assets/videos/<number>.mp4.
 */
export const videos: Video[] = [
  {
    number: '02',
    title: 'Montana Tucker & Princess Noor Pahlavi',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '02' },
  },
  {
    number: '03',
    title: 'Tammuz Surrogacy: Danny\u2019s Parents',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '03' },
  },
  {
    number: '05',
    title: 'The Fourth Quarter: Interviews',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '05' },
  },
  {
    number: '06',
    title: 'Zinigate: Yalla Tikva',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '06' },
  },
  {
    number: '07',
    title: 'Notes from the Haruv Recon Unit',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '07' },
  },
  {
    number: '08',
    title: 'Katy Piasecki for the Primaries: Taisia',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '08' },
  },
  {
    number: '09',
    title: 'Katy Piasecki for the Primaries: Tzvika Brot',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '09' },
  },
  {
    number: '10',
    title: 'The Fourth Quarter: A Party in the Spirit of the Quarter',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '10' },
  },
  {
    number: '11',
    title: 'Ma Osim Im Ze: Promo',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '11' },
  },
  {
    number: '12',
    title: 'The Conversationalist: Patience',
    category: 'social',
    aspect: 9 / 16,
    source: { provider: 'local', id: '12' },
  },
  {
    number: '01',
    title: 'Dag (band): Blue Blue Blue',
    category: 'music',
    aspect: 16 / 9,
    source: { provider: 'local', id: '01' },
  },
  {
    number: '04',
    title: 'Galiliga Final: Montage (edited and filmed)',
    category: 'montages',
    aspect: 9 / 16,
    source: { provider: 'local', id: '04' },
  },
  {
    number: '13',
    title: 'IDF Hype Montage',
    category: 'montages',
    aspect: 16 / 9,
    source: { provider: 'local', id: '13' },
  },
  {
    number: '14',
    title: 'Rango: Trailer',
    category: 'montages',
    aspect: 2.41,
    source: { provider: 'local', id: '14' },
  },
  {
    number: '15',
    title: 'Philanthropist (sound design)',
    category: 'sound',
    aspect: 16 / 9,
    source: { provider: 'local', id: '15' },
  },
]

const posters = import.meta.glob<string>('../assets/posters/*.webp', {
  eager: true,
  import: 'default',
})

export const posterFor = (name: string) => posters[`../assets/posters/${name}.webp`]

const files = import.meta.glob<string>('../assets/videos/*.mp4', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const fileFor = (id: string) => files[`../assets/videos/${id}.mp4`]

export const videosIn = (category: Category) =>
  videos
    .filter((video) => video.category === category)
    .sort((a, b) => a.number.localeCompare(b.number))

/** Opens from the hero's "Watch with sound" button. */
export const featured = videos.find((video) => video.number === '01')!
