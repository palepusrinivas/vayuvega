import { useEffect } from 'react'

const SEO = ({ 
  title, 
  description, 
  keywords, 
  ogTitle, 
  ogDescription, 
  ogImage,
  canonicalUrl 
}) => {
  useEffect(() => {
    // Update document title
    if (title) {
      document.title = title
    }

    // Update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      if (!content) return
      
      const attribute = isProperty ? 'property' : 'name'
      let meta = document.querySelector(`meta[${attribute}="${name}"]`)
      
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, name)
        document.head.appendChild(meta)
      }
      
      meta.setAttribute('content', content)
    }

    // Update description
    updateMetaTag('description', description)
    
    // Update keywords
    updateMetaTag('keywords', keywords)
    
    // Open Graph tags
    updateMetaTag('og:title', ogTitle || title, true)
    updateMetaTag('og:description', ogDescription || description, true)
    updateMetaTag('og:image', ogImage, true)
    updateMetaTag('og:type', 'website', true)
    updateMetaTag('og:url', canonicalUrl || window.location.href, true)
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image')
    updateMetaTag('twitter:title', ogTitle || title)
    updateMetaTag('twitter:description', ogDescription || description)
    updateMetaTag('twitter:image', ogImage)
    
    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (canonicalUrl) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)
    }

    // Structured Data (JSON-LD) for better SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Vayu Vega Aviation Academy",
      "description": description || "India's premier DGCA-approved aviation training academy offering pilot license programs",
      "url": canonicalUrl || window.location.origin,
      "logo": ogImage || `${window.location.origin}/logo512.png`,
      "sameAs": [
        // Add social media links here
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
      }
    }

    // Remove existing structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]')
    if (existingScript) {
      existingScript.remove()
    }

    // Add new structured data
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(structuredData)
    document.head.appendChild(script)

    // Cleanup function
    return () => {
      // Optionally clean up on unmount
    }
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl])

  return null
}

export default SEO

