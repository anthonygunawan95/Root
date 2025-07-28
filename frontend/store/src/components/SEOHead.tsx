import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
}

export const SEOHead = ({
  title = 'Root Creator Store',
  description = 'Root Creator Store is a platform for creators to sell their products.',
  keywords = 'root creator store, creator store, creator, store, products, creator store products',
  image = 'https://store.rootnow.online/logo.png',
  url,
}: SEOHeadProps) => {
  const location = useLocation()
  const currentUrl = url || `https://store.rootnow.online${location.pathname}`

  useEffect(() => {
    // Update document title
    document.title = title

    // Update meta tags
    const updateMetaTag = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', name)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    const updatePropertyTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('property', property)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    // Update primary meta tags
    updateMetaTag('title', title)
    updateMetaTag('description', description)
    updateMetaTag('keywords', keywords)

    // Update Open Graph tags
    updatePropertyTag('og:title', title)
    updatePropertyTag('og:description', description)
    updatePropertyTag('og:url', currentUrl)
    updatePropertyTag('og:image', image)

    // Update Twitter tags
    updatePropertyTag('twitter:title', title)
    updatePropertyTag('twitter:description', description)
    updatePropertyTag('twitter:url', currentUrl)
    updatePropertyTag('twitter:image', image)

    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', currentUrl)
  }, [title, description, keywords, image, currentUrl])

  return null
}
