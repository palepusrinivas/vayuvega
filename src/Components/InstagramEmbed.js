import React, { useEffect } from 'react'

const INSTAGRAM_EMBED_SRC = 'https://www.instagram.com/embed.js'

function loadInstagramScript() {
  if (typeof window === 'undefined') return
  if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process()
    return
  }

  if (document.querySelector(`script[src="${INSTAGRAM_EMBED_SRC}"]`)) {
    // Script already present, just wait a bit then process.
    setTimeout(() => {
      if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process()
      }
    }, 500)
    return
  }

  const script = document.createElement('script')
  script.src = INSTAGRAM_EMBED_SRC
  script.async = true
  script.onload = () => {
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process()
    }
  }
  document.body.appendChild(script)
}

export default function InstagramEmbed() {
  useEffect(() => {
    loadInstagramScript()
  }, [])

  return (
    <div className="max-w-6xl mx-auto">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink="https://www.instagram.com/vayuvegaaviation"
        data-instgrm-version="14"
        style={{
          background: '#FFF',
          border: 0,
          borderRadius: 12,
          boxShadow:
            '0 0 1px 0 rgba(0,0,0,0.5), 0 12px 30px 0 rgba(15,23,42,0.35)',
          margin: '0 auto',
          padding: 0,
          width: '100%',
          maxWidth: '100%',
        }}
      >
        <a
          href="https://www.instagram.com/vayuvegaaviation"
          target="_blank"
          rel="noopener noreferrer"
        >
          View this post on Instagram
        </a>
      </blockquote>
    </div>
  )
}

