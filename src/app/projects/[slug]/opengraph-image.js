import { profile } from '@/content'
import { previewImage, size } from '../../preview-image'

export { size }
export const alt = `Case study by ${profile.name}`
export const contentType = 'image/png'

export function generateStaticParams() {
  return profile.projects.map(({ slug }) => ({ slug }))
}

export default async function Image({ params }) {
  const { slug } = await params
  const project = profile.projects.find((item) => item.slug === slug)
  return previewImage({
    kicker: `${profile.name} · Case study`,
    title: project?.title ?? profile.name,
    subtitle: project?.type ?? '',
    text: project?.summary ?? profile.intro,
  })
}
