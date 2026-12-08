import { profile } from '@/content'
import { previewImage, size } from './preview-image'

export { size }
export const alt = `${profile.name} · ${profile.role}`
export const contentType = 'image/png'

export default function Image() {
  return previewImage({
    kicker: 'Portfolio',
    title: profile.name,
    subtitle: profile.role.replace(' | ', ' · '),
    text: profile.intro,
  })
}
