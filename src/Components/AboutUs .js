import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from './SEO'
import teamPilots from '../assest/team-diverse-airliners-flying-airplane-with-engine-lever-power-switch-dashboard-command-using-buttons-control-panel-navigation-fly-aircraft-jet-professional-aviation-service.webp'
import pilotInCockpit from '../assest/male-pilot-uniform-leaning-seat-while-standing-inside-airplane-flight-cockpit.webp'
import pilotImage from '../assest/pilot.avif'
import happyPilot from '../assest/happy-confident-caucasian-pilot-airplane-salon.webp'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState({})
  const heroRef = useRef(null)
  const introRef = useRef(null)
  const missionRef = useRef(null)
  const whyRef = useRef(null)
  const learningRef = useRef(null)
  const canvasRef = useRef(null)

  // SEO-optimized metadata
  const seoData = {
    title: "About Vayu Vega Aviation Academy | DGCA-Approved Pilot Training in India",
    description: "Discover why Vayu Vega Aviation Academy is India's #1 choice for pilot training. Learn from active licensed pilots in small batches. DGCA-approved SPL, PPL & CPL programs. Join 10,900+ pilots needed by 2030. Start your aviation career today!",
    keywords: "pilot training India, DGCA approved aviation academy, commercial pilot license, private pilot license, student pilot license, aviation training academy, pilot career India, flight training, aviation courses, pilot school India, CPL training, PPL training, SPL training, aviation academy near me",
    ogTitle: "About Vayu Vega | India's Premier Pilot Training Academy",
    ogDescription: "Train with active pilots. Small batches. Real-world experience. Join India's fastest-growing aviation academy. 30,000+ pilots needed by 2035!",
    ogImage: `${window.location.origin}/team-pilots.webp`,
    canonicalUrl: `${window.location.origin}/AboutUs`
  }

  // Particle Animation Effect
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2.5 + 1
        this.speedX = Math.random() * 0.5 - 0.25
        this.speedY = Math.random() * 0.5 - 0.25
        this.opacity = Math.random() * 0.4 + 0.3
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvas.width) this.x = 0
        if (this.x < 0) this.x = canvas.width
        if (this.y > canvas.height) this.y = 0
        if (this.y < 0) this.y = canvas.height
      }

      draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Initialize particles
    const particleCount = 80
    const particles = []
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, i) => {
        particle.update()
        particle.draw()

        // Draw connections between nearby particles
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - distance / 150)})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.stroke()
          }
        })
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: true
          }))
        }
      })
    }, observerOptions)

    const refs = [heroRef, introRef, missionRef, whyRef, learningRef]
    refs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current)
      }
    })

    return () => {
      refs.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current)
        }
      })
    }
  }, [])

  return (
    <>
      <SEO {...seoData} />
      <div className="pt-16 md:pt-20 min-h-screen bg-white">
        {/* Hero Section - Premium Professional Design */}
        <section 
          ref={heroRef}
          id="hero"
          className="relative text-white py-12 md:py-16 lg:py-20 overflow-hidden bg-brand-primary-700"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={teamPilots} 
              alt="Professional pilot training team at Vayu Vega Aviation Academy - DGCA approved aviation training"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-brand-primary-700/5"></div>
          </div>
          
          {/* Particle Animation Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full z-10 opacity-60"
          />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
            <div className={`max-w-6xl mx-auto text-center transition-all duration-700 ${
              isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="mb-8">
                {/* <span className="inline-block px-6 py-2.5 bg-white/15 backdrop-blur-md border border-white/30 rounded-full text-sm font-bold uppercase tracking-wider mb-6 shadow-lg">
                  ✈️ India's Premier DGCA-Approved Aviation Academy
                </span> */}
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/90 to-transparent mx-auto mb-8"></div>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 leading-tight text-white drop-shadow-2xl">
                Train With Pilots Who<br className="hidden sm:block" /> 
                <span className="text-white">
                  Actually Fly
                </span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl font-bold text-white max-w-4xl mx-auto mb-8 leading-relaxed drop-shadow-lg">
                Real pilots. Real experience. Real results. Join India's fastest-growing aviation academy and launch your pilot career with confidence.
              </p>
              
              {/* Professional CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center mb-8 sm:mb-12 px-4">
                <Link
                  to="/ContactUs"
                  className="group relative w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-white text-brand-primary-600 font-bold text-sm sm:text-base rounded-xl hover:bg-brand-neutral-50 transition-all duration-300 shadow-2xl hover:shadow-white/40 hover:-translate-y-1 transform overflow-hidden text-center"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Start Your Pilot Journey
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
                <Link
                  to="/TrainingProgram"
                  className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-transparent border-2 border-white text-white font-bold text-sm sm:text-base rounded-xl hover:bg-white/20 hover:border-white transition-all duration-300 shadow-xl hover:-translate-y-1 transform backdrop-blur-sm text-center"
                >
                  Explore Programs
                </Link>
              </div>

              {/* Professional Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 max-w-5xl mx-auto px-4">
                <div className="bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border-2 border-white/30 hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-xl">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-secondary-300 mb-1 sm:mb-2 drop-shadow-lg">30,000+</div>
                  <div className="text-xs sm:text-sm text-white font-bold leading-tight">Pilots Needed by 2035</div>
                </div>
                <div className="bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border-2 border-white/30 hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-xl">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-secondary-300 mb-1 sm:mb-2 drop-shadow-lg">DGCA</div>
                  <div className="text-xs sm:text-sm text-white font-bold leading-tight">Approved Training</div>
                </div>
                <div className="bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border-2 border-white/30 hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-xl">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-secondary-300 mb-1 sm:mb-2 drop-shadow-lg">Max 10</div>
                  <div className="text-xs sm:text-sm text-white font-bold leading-tight">Students Per Batch</div>
                </div>
                <div className="bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border-2 border-white/30 hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-xl">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-secondary-300 mb-1 sm:mb-2 drop-shadow-lg">100%</div>
                  <div className="text-xs sm:text-sm text-white font-bold leading-tight">Placement Support</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section - Professional Layout */}
        <section 
          ref={introRef}
          id="intro"
          className="py-10 md:py-12 lg:py-14 bg-gradient-to-br from-white via-brand-neutral-50/50 to-white relative"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                {/* Image Section */}
                <div className={`order-2 lg:order-1 transition-all duration-700 delay-100 ${
                  isVisible.intro ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}>
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group w-full">
                    <div className="relative w-full pb-[125%] sm:pb-[120%] lg:pb-[110%]">
                      <img 
                        src={pilotImage} 
                        alt="Professional pilot training at Vayu Vega Aviation Academy - hands-on cockpit experience with licensed instructors"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-900/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 right-4 sm:right-6 md:right-8">
                      <div className="bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/30 shadow-xl">
                        <p className="text-sm sm:text-base font-bold text-brand-neutral-900 mb-1">✨ Real-World Training</p>
                        <p className="text-xs sm:text-sm text-brand-neutral-600">Learn from active commercial pilots</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`order-1 lg:order-2 space-y-6 transition-all duration-700 delay-200 ${
                  isVisible.intro ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}>
                  <div>
                    {/* <span className="inline-block px-4 py-1.5 bg-brand-primary-50 text-brand-primary-600 text-xs font-bold rounded-full mb-6">
                      ABOUT VAYU VEGA
                    </span> */}
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 mb-4 leading-tight">
                      Why Vayu Vega
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 rounded-full mb-4"></div>
                  </div>
                  
                  <div className="space-y-4 text-base text-black leading-relaxed">
                    <p>
                      At <span className="text-brand-primary-900 font-bold">Vayu Vega Aviation Academy</span>, we don't just teach aviation—we live it. 
                      Unlike traditional flight schools, our licensed commercial pilots don't just lecture—they 
                      sit beside you, sharing real flight experiences, decision-making scenarios, and industry insights from their daily cockpit operations.
                    </p>
                    <p>
                      This isn't textbook learning. This is real-world aviation training that prepares you for 
                      the challenges you'll face as a professional pilot. Every lesson is backed by actual flight experience, every concept explained through 
                      real scenarios, and every student mentored by someone who's currently flying commercial aircraft.
                    </p>
                  </div>
                  
                  {/* Feature Highlights */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-4">
                    <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                      <div className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Real</div>
                      <div className="text-xs sm:text-sm font-bold opacity-90 leading-tight">Pilot-Led Training</div>
                      <div className="mt-1 sm:mt-2 text-xs opacity-75 leading-tight">Active commercial pilots teach</div>
                    </div>
                    <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                      <div className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Max 10</div>
                      <div className="text-xs sm:text-sm font-bold opacity-90 leading-tight">Students Per Class</div>
                      <div className="mt-1 sm:mt-2 text-xs opacity-75 leading-tight">Personalized attention</div>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    to="/ContactUs"
                    className="block w-full bg-gradient-to-r from-brand-primary-600 to-brand-primary-700 text-white font-bold text-center py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-brand-primary-700 hover:to-brand-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 transform mt-6 sm:mt-8 text-sm sm:text-base"
                  >
                    Book Your Free Consultation →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section - Professional Cards */}
        <section 
          ref={missionRef}
          id="mission"
          className="py-10 md:py-12 lg:py-14 bg-white relative"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className={`text-center mb-10 transition-all duration-700 ${
                isVisible.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {/* <span className="inline-block px-4 py-1.5 bg-brand-primary-50 text-brand-primary-600 text-xs font-bold rounded-full mb-6">
                  OUR COMMITMENT
                </span> */}
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 mb-4 leading-tight">
                  Mission & Vision: Your Success is Our Success
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 mx-auto rounded-full mb-3"></div>
                <p className="text-lg text-black max-w-3xl mx-auto">
                  We're not just training pilots—we're building the next generation of aviation leaders
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-8">
                {/* Mission Card */}
                <div className={`bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-brand-neutral-100 group ${
                  isVisible.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{transitionDelay: '100ms'}}>
                  <div className="flex items-start mb-6 sm:mb-8">
                    <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 mr-4 sm:mr-5 shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <svg className="h-6 w-6 sm:h-8 sm:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-brand-neutral-900 mb-2">Our Mission</h3>
                      <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-brand-primary-600 to-transparent"></div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-black leading-relaxed mb-4 sm:mb-6">
                    To deliver hands-on, real-world aviation education guided by experienced, licensed pilots. 
                    We maintain small, focused class sizes (maximum 10 students) that promote personalized mentorship, interactive learning, and 
                    industry-ready skills that go beyond textbooks.
                  </p>
                  <div className="bg-brand-primary-50 rounded-lg sm:rounded-xl p-4 sm:p-5 border-l-4 border-brand-primary-600">
                    <p className="text-xs sm:text-sm font-bold text-brand-primary-800">
                      💡 "Every student deserves a mentor, not just a teacher"
                    </p>
                  </div>
                </div>

                {/* Vision Card */}
                <div className={`bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-brand-neutral-100 group ${
                  isVisible.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{transitionDelay: '200ms'}}>
                  <div className="flex items-start mb-6 sm:mb-8">
                    <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 mr-4 sm:mr-5 shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <svg className="h-6 w-6 sm:h-8 sm:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-brand-neutral-900 mb-2">Our Vision</h3>
                      <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-brand-secondary-600 to-transparent"></div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-black leading-relaxed mb-4 sm:mb-6">
                    To redefine aviation training by bridging the gap between theory and practice. 
                    We empower every student to soar as a confident, industry-ready aviation professional, equipped with real-world experience, 
                    decision-making skills, and the mindset of a commercial pilot from day one.
                  </p>
                  <div className="bg-brand-secondary-50 rounded-lg sm:rounded-xl p-4 sm:p-5 border-l-4 border-brand-secondary-600">
                    <p className="text-xs sm:text-sm font-bold text-brand-secondary-800">
                      ✈️ "From classroom to cockpit—we make it happen"
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="mt-10 text-center">
                <Link
                  to="/TrainingProgram"
                  className="inline-block px-10 py-4 bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 text-white font-bold text-base rounded-xl hover:from-brand-primary-700 hover:to-brand-secondary-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 transform"
                >
                  Explore Our Training Programs →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why VayuVega Stands Out - Premium Feature Cards */}
        <section 
          ref={whyRef}
          id="why"
          className="py-10 md:py-12 lg:py-14 bg-gradient-to-br from-white via-brand-neutral-50/30 to-white relative"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className={`text-center mb-10 transition-all duration-700 ${
                isVisible.why ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 mb-4 leading-tight">
                  Why Vayu Vega is India's #1 Choice for Pilot Training
                </h2>
                <div className="w-28 h-1.5 bg-gradient-to-r from-brand-primary-600 via-brand-primary-600 to-brand-secondary-600 mx-auto rounded-full mb-3"></div>
                <p className="text-base md:text-lg text-black max-w-3xl mx-auto font-medium">
                  Four game-changing advantages that set us apart from every other aviation academy
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                {/* Pilot-Led Training */}
                <div className={`bg-white rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 border border-brand-neutral-200/50 group ${
                  isVisible.why ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{transitionDelay: '100ms'}}>
                  <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-lg sm:rounded-xl p-4 sm:p-5 mb-4 sm:mb-5 md:mb-6 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mx-auto shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-brand-neutral-900 mb-3 sm:mb-4 text-center">
                    Pilot-Led Training
                  </h3>
                  <p className="text-xs sm:text-sm text-black text-center leading-relaxed mb-4 sm:mb-5">
                    Learn directly from active licensed commercial pilots who are currently flying. Not retired instructors—real pilots sharing real experiences.
                  </p>
                  <div className="text-center">
                    <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-primary-50 text-brand-primary-700 rounded-lg text-xs sm:text-sm font-bold border border-brand-primary-200">
                      ✅ Currently Flying
                    </span>
                  </div>
                </div>

                {/* Small Batch Size */}
                <div className={`bg-white rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 border border-brand-neutral-200/50 group ${
                  isVisible.why ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{transitionDelay: '200ms'}}>
                  <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-lg sm:rounded-xl p-4 sm:p-5 mb-4 sm:mb-5 md:mb-6 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mx-auto shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-brand-neutral-900 mb-3 sm:mb-4 text-center">
                    Small Batch Size
                  </h3>
                  <p className="text-xs sm:text-sm text-black text-center leading-relaxed mb-4 sm:mb-5">
                    Maximum 10 students per class ensures personalized attention, one-on-one mentorship, and no one gets left behind.
                  </p>
                  <div className="text-center">
                    <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-secondary-50 text-brand-secondary-700 rounded-lg text-xs sm:text-sm font-bold border border-brand-secondary-200">
                      👥 Max 10 Students
                    </span>
                  </div>
                </div>

                {/* Industry-Connected Curriculum */}
                <div className={`bg-white rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 border border-brand-neutral-200/50 group ${
                  isVisible.why ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{transitionDelay: '300ms'}}>
                  <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-lg sm:rounded-xl p-4 sm:p-5 mb-4 sm:mb-5 md:mb-6 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mx-auto shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-brand-neutral-900 mb-3 sm:mb-4 text-center">
                    Industry-Connected Curriculum
                  </h3>
                  <p className="text-xs sm:text-sm text-black text-center leading-relaxed mb-4 sm:mb-5">
                    Real-time case studies, decision-making simulations, and curriculum aligned with current airline requirements
                  </p>
                  <div className="text-center">
                    <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-primary-50 text-brand-primary-700 rounded-lg text-xs sm:text-sm font-bold border border-brand-primary-200">
                      🎯 Industry-Ready
                    </span>
                  </div>
                </div>

                {/* Professional Mindset */}
                <div className={`bg-white rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 border border-brand-neutral-200/50 group ${
                  isVisible.why ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{transitionDelay: '400ms'}}>
                  <div className="bg-gradient-to-br from-brand-secondary-500 to-brand-secondary-600 rounded-lg sm:rounded-xl p-4 sm:p-5 mb-4 sm:mb-5 md:mb-6 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mx-auto shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-brand-neutral-900 mb-3 sm:mb-4 text-center">
                    Professional Mindset from Day One
                  </h3>
                  <p className="text-xs sm:text-sm text-black text-center leading-relaxed mb-4 sm:mb-5">
                    Training that builds confidence, precision, and leadership —the mindset of a commercial pilot from your first day.
                  </p>
                  <div className="text-center">
                    <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-secondary-50 text-brand-secondary-700 rounded-lg text-xs sm:text-sm font-bold border border-brand-secondary-200">
                      💼 Leadership Focus
                    </span>
                  </div>
                </div>
              </div>

              {/* Professional CTA Section */}
              <div className="mt-12 sm:mt-16 md:mt-20 text-center px-4">
                <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 lg:p-16 text-white shadow-2xl">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">
                    Ready to Start Your Pilot Career?
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 text-white/95 max-w-2xl mx-auto">
                    Join hundreds of students training with India's most experienced pilot instructors. Limited seats available!
                  </p>
                  <Link
                    to="/ContactUs"
                    className="inline-block w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-white text-brand-primary-600 font-bold text-sm sm:text-base rounded-xl hover:bg-brand-neutral-50 transition-all duration-300 shadow-2xl hover:shadow-white/30 hover:-translate-y-1 transform"
                  >
                    Book Your Free Consultation Now →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Where Learning Takes Flight Section - Professional Layout */}
        <section 
          ref={learningRef}
          id="learning"
          className="py-10 md:py-12 lg:py-14 bg-gradient-to-br from-brand-neutral-50 via-white to-brand-neutral-50 relative"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className={`text-center mb-10 transition-all duration-700 ${
                isVisible.learning ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {/* <span className="inline-block px-4 py-1.5 bg-brand-primary-50 text-brand-primary-600 text-xs font-bold rounded-full mb-6">
                  REAL-WORLD TRAINING
                </span> */}
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 mb-6 leading-tight">
                  Where Learning Takes Flight—Differently
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 mx-auto rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                {/* Image Section */}
                <div className={`order-2 lg:order-1 transition-all duration-700 delay-100 ${
                  isVisible.learning ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}>
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                    <img 
                      src={happyPilot} 
                      alt="Successful pilot training at Vayu Vega Aviation Academy - student success stories and career outcomes"
                      className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-900/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 right-4 sm:right-6 md:right-8">
                      <div className="bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/30 shadow-xl">
                        <p className="text-sm sm:text-base font-bold text-brand-neutral-900 mb-1">🎓 Student Success Rate</p>
                        <p className="text-xs sm:text-sm text-brand-neutral-600">95%+ placement in top airlines</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`order-1 lg:order-2 space-y-8 transition-all duration-700 delay-200 ${
                  isVisible.learning ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}>
                  <div className="bg-white rounded-3xl p-10 shadow-xl border border-brand-neutral-100">
                    <h3 className="text-lg md:text-xl font-bold text-brand-neutral-900 mb-6">
                      Beyond Textbooks: Real Aviation Experience
                    </h3>
                    <div className="space-y-4 text-sm text-black  leading-relaxed">
                      <p>
                        Our personalized approach creates a deeper understanding of aviatio beyond textbook knowledge. 
                        Students are guided by active pilots who are currently flying and deeply connected with the aviation industry.
                      </p>
                      <p>
                        Gain insights into real-time situations, decision-making skills, and industry expectations —exactly 
                        what airlines look for. You're learning to think like a commercial pilot.
                      </p>
                    </div>
                  </div>

                  {/* Key Benefits */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 text-center">
                      <div className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">Real-Time</div>
                      <div className="text-xs sm:text-sm font-bold opacity-90 leading-tight">Industry Insights</div>
                    </div>
                    <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 text-center">
                      <div className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">Industry</div>
                      <div className="text-xs sm:text-sm font-bold opacity-90 leading-tight">Connected</div>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    to="/TrainingProgram"
                    className="block w-full bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 text-white font-bold text-center py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-brand-primary-700 hover:to-brand-secondary-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 transform text-sm sm:text-base"
                  >
                    See Our Training Programs →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section - Professional & Conversion-Focused */}
        <section className="py-10 md:py-12 lg:py-14 bg-gradient-to-br from-brand-primary-600 via-brand-primary-700 to-brand-primary-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '60px 60px'
            }}></div>
          </div>
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-secondary-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary-400/10 rounded-full blur-3xl"></div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6 leading-tight">
                Your Pilot Career Starts Here
              </h2>
              <p className="text-base md:text-lg mb-12 text-white/95 leading-relaxed max-w-3xl mx-auto">
                Join India's #1 DGCA-approved aviation academy. Train with active pilots. Launch your career with confidence.
              </p>
              
              {/* Social Proof Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
                <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="text-xl sm:text-2xl font-bold text-brand-secondary-300 mb-1 sm:mb-2">30,000+</div>
                  <div className="text-xs sm:text-sm text-white/90 font-medium leading-tight">Pilots Needed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="text-xl sm:text-2xl font-bold text-brand-secondary-300 mb-1 sm:mb-2">DGCA</div>
                  <div className="text-xs sm:text-sm text-white/90 font-medium leading-tight">Approved</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="text-xl sm:text-2xl font-bold text-brand-secondary-300 mb-1 sm:mb-2">100%</div>
                  <div className="text-xs sm:text-sm text-white/90 font-medium leading-tight">Placement</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
                <Link
                  to="/ContactUs"
                  className="group w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-white text-brand-primary-600 font-bold text-sm sm:text-base rounded-xl hover:bg-brand-neutral-50 transition-all duration-300 shadow-2xl hover:shadow-white/30 hover:-translate-y-1 transform text-center"
                >
                  <span className="flex items-center justify-center gap-2">
                    Start Your Journey Now
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
                <Link
                  to="/TrainingProgram"
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-transparent border-2 border-white/50 text-white font-bold text-sm sm:text-base rounded-xl hover:bg-white/10 hover:border-white transition-all duration-300 shadow-xl hover:-translate-y-1 transform backdrop-blur-sm text-center"
                >
                  Explore Programs
                </Link>
              </div>

              {/* <p className="mt-10 text-sm text-white/80">
                ⚡ Limited seats available for 2024 batch. Book your free consultation today!
              </p> */}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default AboutUs
