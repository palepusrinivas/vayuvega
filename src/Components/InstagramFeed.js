import React, { useEffect, useMemo, useState } from 'react'

const SectionLabel = ({ children }) => (
  <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary-600 mb-3">
    {children}
  </span>
)

function pickMediaUrl(item) {
  if (item?.media_type === 'VIDEO') return item?.thumbnail_url || item?.media_url
  return item?.media_url
}

export default function InstagramFeed({
  visible = true,
  handle = '@VayuVegaAviation',
  profileUrl = 'https://instagram.com/VayuVegaAviation',
  limit = 6,
  fallbackImages = [],
}) {
  const [state, setState] = useState({ status: 'loading', items: [] })

  const fallbackItems = useMemo(
    () =>
      (fallbackImages || []).slice(0, limit).map((img, i) => ({
        id: `fallback-${i}`,
        permalink: profileUrl,
        media_url: img,
        media_type: 'IMAGE',
      })),
    [fallbackImages, limit, profileUrl]
  )

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        setState({ status: 'loading', items: [] })
        const res = await fetch(
          `/.netlify/functions/instagram?limit=${encodeURIComponent(limit)}`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        const items = Array.isArray(json?.data) ? json.data : []
        if (!items.length) throw new Error('Empty feed')
        setState({ status: 'ready', items })
      } catch (e) {
        if (controller.signal.aborted) return
        setState({ status: 'fallback', items: fallbackItems })
      }
    }

    load()
    return () => controller.abort()
  }, [limit, fallbackItems])

  const items = state.items

  return (
    <div className="max-w-5xl mx-auto">
      <div
        className={`flex flex-col md:flex-row md:items-end md:justify-between md:gap-6 mb-8 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div>
          <SectionLabel>Social</SectionLabel>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-neutral-900 mb-2">
            Instagram feed
          </h2>
          <p className="text-brand-neutral-600 max-w-xl">
            Latest updates, student stories, and behind-the-scenes from the academy.
          </p>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 mt-4 md:mt-0 rounded-xl bg-gradient-to-r from-[#E1306C] via-[#F77737] to-[#FCAF45] text-white font-semibold shadow-md hover:shadow-lg hover:opacity-95 transition-all duration-300 shrink-0"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          {handle}
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {(state.status === 'loading' ? Array.from({ length: limit }) : items).map(
          (item, index) => {
            if (state.status === 'loading') {
              return (
                <div
                  key={`skeleton-${index}`}
                  className={`relative aspect-square rounded-xl overflow-hidden bg-brand-neutral-200 animate-pulse transition-all duration-500 ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 60}ms` }}
                />
              )
            }

            const href = item?.permalink || profileUrl
            const img = pickMediaUrl(item)

            return (
              <a
                key={item?.id || index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative aspect-square rounded-xl overflow-hidden bg-brand-neutral-200 shadow-sm transition-all duration-500 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                {img ? (
                  <img
                    src={img}
                    alt="Instagram post"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 bg-brand-neutral-200" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-brand-neutral-800 font-semibold text-sm shadow-lg">
                    <svg className="w-5 h-5 text-[#E1306C]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    View
                  </span>
                </div>
              </a>
            )
          }
        )}
      </div>

      <p className="text-center text-sm text-brand-neutral-500 mt-6">
        Tap any photo to open it on Instagram
      </p>
    </div>
  )
}

