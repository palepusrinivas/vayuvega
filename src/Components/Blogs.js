import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header'
import SEO from './SEO'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import pilotInCockpit from '../assest/male-pilot-uniform-leaning-seat-while-standing-inside-airplane-flight-cockpit.webp'
import teamPilots from '../assest/team-diverse-airliners-flying-airplane-with-engine-lever-power-switch-dashboard-command-using-buttons-control-panel-navigation-fly-aircraft-jet-professional-aviation-service.webp'
import airplaneRunway from '../assest/airplane-runway.webp'
import happyPilot from '../assest/happy-confident-caucasian-pilot-airplane-salon.webp'
import InstagramFeed from './InstagramFeed'
import InstagramEmbed from './InstagramEmbed'

const SectionLabel = ({ children }) => (
  <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary-600 mb-3">
    {children}
  </span>
)

const Blogs = () => {
  const [isVisible, setIsVisible] = useState({})
  const heroRef = useRef(null)
  const articlesRef = useRef(null)
  const insightsRef = useRef(null)
  const studentRef = useRef(null)
  const instagramRef = useRef(null)

  const seoData = {
    title: "Aviation Blog | Pilot Training Insights & Industry Updates | Vayu Vega",
    description: "Expert aviation insights, pilot training guides, and industry updates from Vayu Vega Aviation Academy. Learn about DGCA pathways, pilot careers, and aviation trends in India.",
    keywords: "aviation blog, pilot training blog, DGCA pilot guide, commercial pilot career, aviation industry news, pilot training tips, aviation education blog",
    ogTitle: "Vayu Vega Aviation Blog | Pilot Training & Industry Insights",
    ogDescription: "Your trusted source for aviation knowledge, pilot training guidance, and industry insights. Expert articles on becoming a commercial pilot in India.",
    ogImage: `${window.location.origin}/team-pilots.webp`,
    canonicalUrl: `${window.location.origin}/Blogs`
  }

  const featuredBlog = {
    title: "How to Become a Commercial Pilot in India (DGCA Pathway)",
    excerpt: "Becoming a commercial pilot in India is a structured and rewarding journey regulated by the Directorate General of Civil Aviation (DGCA). From ground school to airline placement, understanding the right process is critical.",
    image: confidentPilot,
    topics: [
      "DGCA eligibility criteria",
      "SPL, PPL & CPL explained",
      "Ground school importance",
      "Career opportunities with Indian airlines"
    ]
  }

  const latestArticles = [
    {
      title: "DGCA Pilot Training Explained: SPL, PPL & CPL",
      excerpt: "Understanding the different pilot licenses is the foundation of your aviation career. This article explains the purpose, eligibility, and career scope of each DGCA-approved license.",
      category: "Training Guide",
      bestFor: "Beginners & aviation students",
      image: pilotInCockpit,
      readTime: "5 min read"
    },
    {
      title: "India's Pilot Demand: Why Now Is the Right Time to Train",
      excerpt: "India's aviation industry is expanding at an unprecedented pace. With thousands of pilots required by 2030, now is the perfect time to start your training journey.",
      category: "Industry Insight",
      highlight: "CAPA & airline forecasts",
      image: airplaneRunway,
      readTime: "7 min read"
    },
    {
      title: "Ground School vs Flight Training: What Aspiring Pilots Must Know",
      excerpt: "Many students underestimate the importance of ground school. Learn why strong theoretical knowledge is essential for safe and successful flying.",
      category: "Expert Guidance",
      highlight: "Expert Guidance from Vayu Vega Instructors",
      image: teamPilots,
      readTime: "6 min read"
    },
    {
      title: "What Airlines Look for in Fresh Commercial Pilots",
      excerpt: "Airlines don't just hire licenses — they hire professionalism, discipline, and decision-making ability. Discover what recruiters truly value in pilot candidates.",
      category: "Career Tips",
      highlight: "Career Preparation Tips",
      image: happyPilot,
      readTime: "8 min read"
    }
  ]

  const studentArticles = [
    {
      title: "Common Mistakes Aspiring Pilots Make (And How to Avoid Them)",
      excerpt: "Many pilot aspirants face delays due to poor planning, misinformation, or choosing the wrong training pathway. This article highlights common pitfalls and expert solutions.",
      image: pilotInCockpit
    },
    {
      title: "How to Choose the Right Pilot Training Academy",
      excerpt: "Choosing the right academy can define your entire career. Learn what to look for in terms of approvals, instructors, facilities, and long-term support.",
      image: teamPilots
    }
  ]

  useEffect(() => {
    const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
        }
      })
    }, observerOptions)

    const refs = [heroRef, articlesRef, insightsRef, studentRef, instagramRef]
    refs.forEach((ref) => ref.current && observer.observe(ref.current))
    return () => refs.forEach((ref) => ref.current && observer.unobserve(ref.current))
  }, [])

  return (
    <>
      <Header />
      <SEO {...seoData} />
      <div className="pt-16 md:pt-20 min-h-screen bg-brand-neutral-50">
        {/* Hero — clean, editorial */}
        <section
          ref={heroRef}
          id="hero"
          className="relative bg-brand-primary-700 text-white overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.35)_0%,transparent_50%),linear-gradient(225deg,rgba(0,0,0,0.2)_0%,transparent_50%)]" />
          <div className="absolute inset-0 opacity-[0.06]" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }} />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 md:py-20 lg:py-24">
            <div className="max-w-3xl">
              {/* <SectionLabel><span className="text-white/90">Blog & Insights</span></SectionLabel> */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white mb-5">
                Aviation insights that shape professional pilots
              </h1>
              <p className="text-lg text-white/90 leading-relaxed mb-8">
                DGCA-approved pilot training guidance, airline career insights, and expert aviation knowledge — all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/TrainingProgram"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-brand-primary-700 font-semibold rounded-lg hover:bg-brand-neutral-100 transition-colors"
                >
                  Explore programs
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
                <Link
                  to="/ContactUs"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-white/60 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Get expert guidance
                </Link>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/20 flex flex-wrap gap-8 md:gap-12">
              {[
                { value: '30,000+', label: 'Pilots needed by 2030' },
                { value: 'DGCA', label: 'Approved content' },
                { value: 'Expert', label: 'Instructor-led' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white">{item.value}</div>
                  <div className="text-sm text-white/80">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured article — magazine style */}
        <section className="py-14 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <article className="rounded-2xl overflow-hidden border border-brand-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[420px] lg:min-h-[480px]">
                  <div className="relative h-72 lg:h-auto overflow-hidden bg-brand-neutral-100">
                    <img
                      src={featuredBlog.image}
                      alt={featuredBlog.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-brand-primary-600 text-white text-xs font-semibold uppercase tracking-wider rounded">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 leading-tight mb-4">
                      {featuredBlog.title}
                    </h2>
                    <p className="text-brand-neutral-600 leading-relaxed mb-6">
                      {featuredBlog.excerpt}
                    </p>
                    <p className="text-sm text-brand-neutral-500 mb-6">
                      At Vayu Vega Aviation Academy, we guide aspiring pilots through every stage — ensuring clarity, compliance, and confidence.
                    </p>
                    <ul className="space-y-2 mb-8">
                      {featuredBlog.topics.map((topic, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-brand-neutral-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary-500 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/ContactUs"
                      className="inline-flex items-center gap-2 text-brand-primary-600 font-semibold hover:text-brand-primary-700 transition-colors"
                    >
                      Read full article
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
         <section ref={instagramRef} id="instagram" className="py-14 md:py-16 lg:py-20 bg-brand-neutral-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-10">
              {/* <InstagramFeed
                visible={!!isVisible.instagram}
                handle="@VayuVegaAviation"
                profileUrl="https://instagram.com/VayuVegaAviation"
                limit={6}
                fallbackImages={[
                  confidentPilot,
                  pilotInCockpit,
                  teamPilots,
                  airplaneRunway,
                  happyPilot,
                  teamPilots
                ]}
              /> */}

              {/* Official Instagram embed for additional trust / familiar look */}
              <div className="pt-4 border-t border-brand-neutral-200">
                <InstagramEmbed />
              </div>
            </div>
          </div>
        </section>

        {/* Latest articles */}
        <section ref={articlesRef} id="articles" className="py-14 md:py-16 lg:py-20 bg-brand-neutral-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className={`mb-10 transition-all duration-700 ${isVisible.articles ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                <SectionLabel>Latest articles</SectionLabel>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-neutral-900 mb-2">
                  Stay updated with expert insights
                </h2>
                <p className="text-brand-neutral-600 max-w-xl">
                  Training guides, industry updates, and career advice from our instructors.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {latestArticles.map((article, index) => (
                  <article
                    key={index}
                    className={`group bg-white rounded-xl border border-brand-neutral-200 overflow-hidden hover:border-brand-neutral-300 hover:shadow-lg transition-all duration-300 ${isVisible.articles ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <Link to="/ContactUs" className="block">
                      <div className="relative h-52 overflow-hidden bg-brand-neutral-100">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          <span className="px-2.5 py-1 bg-brand-primary-600 text-white text-xs font-medium rounded">
                            {article.category}
                          </span>
                          <span className="px-2.5 py-1 bg-white/90 text-brand-neutral-700 text-xs rounded">
                            {article.readTime}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-brand-neutral-900 mb-2 group-hover:text-brand-primary-600 transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-sm text-brand-neutral-600 leading-relaxed line-clamp-3 mb-4">
                          {article.excerpt}
                        </p>
                        {(article.bestFor || article.highlight) && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {article.bestFor && (
                              <span className="px-2 py-0.5 bg-brand-primary-50 text-brand-primary-700 text-xs rounded">
                                {article.bestFor}
                              </span>
                            )}
                            {article.highlight && (
                              <span className="px-2 py-0.5 bg-brand-secondary-50 text-brand-secondary-700 text-xs rounded">
                                {article.highlight}
                              </span>
                            )}
                          </div>
                        )}
                        <span className="inline-flex items-center gap-1 text-brand-primary-600 font-semibold text-sm">
                          Read article
                          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Aviation insights — single CTA block */}
        <section ref={insightsRef} id="insights" className="py-14 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className={`mb-8 transition-all duration-700 ${isVisible.insights ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                <SectionLabel>Aviation insights</SectionLabel>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-neutral-900 mb-4">
                  The role of DGCA in pilot certification
                </h2>
              </div>
              <div className="rounded-2xl bg-brand-neutral-800 text-white p-8 md:p-10 lg:p-12">
                <div className="flex gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/95 leading-relaxed mb-4">
                      DGCA ensures that every licensed pilot in India meets strict safety, technical, and operational standards. Understanding DGCA regulations helps students plan their training efficiently and avoid costly mistakes.
                    </p>
                    <p className="text-white/90 leading-relaxed">
                      At Vayu Vega, our curriculum is fully aligned with DGCA requirements and global aviation best practices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={studentRef} id="student" className="py-14 md:py-16 lg:py-20 bg-brand-neutral-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className={`mb-10 transition-all duration-700 ${isVisible.student ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                <SectionLabel>For aspiring pilots</SectionLabel>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-neutral-900 mb-2">
                  Essential guides for your journey
                </h2>
                <p className="text-brand-neutral-600 max-w-xl">
                  Practical advice to help you choose the right path and avoid common pitfalls.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {studentArticles.map((article, index) => (
                  <article
                    key={index}
                    className={`group bg-white rounded-xl border border-brand-neutral-200 overflow-hidden hover:border-brand-neutral-300 hover:shadow-lg transition-all duration-300 ${isVisible.student ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <Link to="/ContactUs" className="block">
                      <div className="relative h-56 overflow-hidden bg-brand-neutral-100">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-brand-neutral-900 mb-2 group-hover:text-brand-primary-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-brand-neutral-600 leading-relaxed mb-4 line-clamp-3">
                          {article.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-1 text-brand-primary-600 font-semibold text-sm">
                          Read more
                          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

       

        {/* Bottom CTA */}
        <section className="py-14 md:py-16 bg-brand-primary-700 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to start your pilot journey?
              </h2>
              <p className="text-white/90 mb-8">
                Get expert guidance from a DGCA-approved aviation academy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/ContactUs"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-primary-700 font-semibold rounded-lg hover:bg-brand-neutral-100 transition-colors"
                >
                  Contact us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
                <Link
                  to="/TrainingProgram"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Explore programs
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Blogs
