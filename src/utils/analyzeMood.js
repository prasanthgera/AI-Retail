// Temporary mock analyzeMood function
// Accepts a base64 image string and returns a fake analysis result.
export default async function analyzeMood(_base64Image) {
  // simulate async processing latency
  await new Promise((res) => setTimeout(res, 500))

  const moods = [
    { mood: 'happy', recommendations: ['Shoes', 'Gadgets'] },
    { mood: 'sad', recommendations: ['Books', 'Warm Blanket'] },
    { mood: 'neutral', recommendations: ['Mugs', 'Notepads'] },
    { mood: 'excited', recommendations: ['Headphones', 'Games'] },
  ]

  const pick = moods[Math.floor(Math.random() * moods.length)]
  return pick
}
