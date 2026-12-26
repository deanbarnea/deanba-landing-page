export interface Photo {
  alt: string
  /** Width divided by height. */
  aspect: number
  small: string
  large: string
}

const files = import.meta.glob<string>('../assets/photos/*.webp', {
  eager: true,
  import: 'default',
})

/** Descriptions in Dean's order. Photo n uses src/assets/photos/<nn>-sm.webp and <nn>-lg.webp. */
const descriptions = [
  'Singer leaning back and shouting into a microphone under blue and red stage lights',
  'Singer in an open black shirt, one arm raised, lit by white spotlights',
  'Two singers sharing the stage behind a keyboard, backlit by white beams',
  'Bassist in white-framed glasses and wide jeans, in black and white',
  'Singer with eyes closed holding a microphone, in a floral shirt',
  'Drummer singing into a microphone in red light',
  'Guitarist grimacing mid-solo in green and amber light',
  'Bassist with shoulder-length hair playing a sticker-covered bass',
  'Pianist bent over the keys against a blue spotlight',
  'Guitarist in a tank top looking up, in black and white',
  'Band on a smoky stage with the guitarist looking up, in black and white',
  'Singer in sunglasses reaching toward the camera, in black and white',
  'Portrait of a man in a blue floral shirt with stripes of sunset light across his face',
  'Man in a pink cap winding a rope on a sailboat winch',
  'Sailboat passing a rocky coastline under bright clouds',
]

/** Every photo is 3:2 except these, by position in the list. */
const otherAspects: Record<number, number> = { 1: 4 / 3 }

export const photos: Photo[] = descriptions.map((alt, index) => {
  const name = String(index + 1).padStart(2, '0')
  return {
    alt,
    aspect: otherAspects[index] ?? 3 / 2,
    small: files[`../assets/photos/${name}-sm.webp`],
    large: files[`../assets/photos/${name}-lg.webp`],
  }
})
