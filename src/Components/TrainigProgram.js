import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header'
import SEO from './SEO'
import studentImage from '../assest/student.avif'
import pplImage from '../assest/ppl.jpg'
import cplImage from '../assest/cpl.jpg'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'

const TrainigProgram = () => {
  const [isVisible, setIsVisible] = useState({})
  const heroRef = useRef(null)
  const programsRef = useRef(null)
  const pathwayRef = useRef(null)
  const featuresRef = useRef(null)
  const statsRef = useRef(null)
  const ctaRef = useRef(null)

  const seoData = {
    title: "Pilot Training Programs | SPL, PPL & CPL | Vayu Vega Aviation Academy",
    description: "Comprehensive DGCA-approved pilot training programs: Student Pilot License (SPL), Private Pilot License (PPL), and Commercial Pilot License (CPL). Start your aviation career today.",
    keywords: "pilot training programs, SPL training, PPL training, CPL training, DGCA approved pilot courses, aviation academy programs, pilot license training",
    ogTitle: "Training Programs | Vayu Vega Aviation Academy",
    ogDescription: "Professional pilot training programs designed to take you from beginner to commercial pilot. DGCA-approved curriculum with expert instructors.",
    ogImage: `${window.location.origin}/confident-pilot.webp`,
    canonicalUrl: `${window.location.origin}/TrainingProgram`
  }

  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
        }
      })
    }, observerOptions)

    const refs = [heroRef, programsRef, pathwayRef, featuresRef, statsRef, ctaRef]
    refs.forEach((ref) => ref.current && observer.observe(ref.current))
    return () => refs.forEach((ref) => ref.current && observer.unobserve(ref.current))
  }, [])

  const programs = [
    {
      code: 'SPL',
      title: 'Student Pilot License',
      description: 'Your first step into aviation. Master ground training, flight theory, and basic flight fundamentals under expert guidance.',
      gradient: 'from-brand-primary-500 via-brand-primary-600 to-brand-secondary-600',
      link: '/StudentPilotLicense',
      image: studentImage,
      features: ['Ground School', 'Flight Theory', 'Basic Training'],
      duration: '3-6 Months',
      eligibility: '10+2 Pass',
      icon: '🎓'
    },
    {
      code: 'PPL',
      title: 'Private Pilot License',
      description: 'Master solo flight operations. Build confidence, advanced flying skills, and experience in real cockpit environments.',
      gradient: 'from-brand-secondary-500 via-brand-secondary-600 to-brand-primary-600',
      link: '/PrivatePilotLicense',
      image: pplImage,
      features: ['Solo Flight', 'Advanced Skills', 'Confidence Building'],
      duration: '6-12 Months',
      eligibility: 'SPL Required',
      icon: '✈️'
    },
    {
      code: 'CPL',
      title: 'Commercial Pilot License',
      description: 'Professional pilot certification. Comprehensive training to become airline-ready and launch your commercial flying career.',
      gradient: 'from-brand-primary-600 via-brand-secondary-600 to-brand-primary-700',
      link: '/CommericalPilotLicense',
      image: cplImage,
      features: ['Commercial Training', 'Airline Ready', 'Career Launch'],
      duration: '12-18 Months',
      eligibility: 'PPL Required',
      icon: '👨‍✈️'
    }
  ]

  const features = [
    {
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'DGCA-Approved Curriculum',
      description: 'All programs meet DGCA standards and international aviation regulations',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Active Licensed Pilots',
      description: 'Learn from current commercial pilots with thousands of flight hours',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      title: 'Modern Facilities',
      description: 'State-of-the-art simulators, aircraft, and training equipment',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Placement Assistance',
      description: 'Strong network with airlines and aviation companies for career opportunities',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const stats = [
    { value: '30000+', label: 'Pilots Needed by 2030', icon: '👨‍✈️' },
    { value: 'DGCA', label: 'Approved Programs', icon: '✅' },
    { value: '100%', label: 'Placement Support', icon: '🎯' },
    { value: 'Expert', label: 'Instructor-Led', icon: '🏆' }
  ]

  return (
    <>
      <Header />
      <SEO {...seoData} />
      <div className="pt-16 md:pt-20 min-h-screen bg-gradient-to-br from-brand-neutral-50 via-white to-brand-secondary-50/30">
        {/* Hero Section */}
        <section 
          ref={heroRef}
          id="hero"
          className="relative bg-gradient-to-r from-brand-primary-700 via-brand-primary-800 to-brand-secondary-700 text-white overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.3)_0%,transparent_50%),linear-gradient(225deg,rgba(0,0,0,0.2)_0%,transparent_50%)]" />
          <div className="absolute inset-0 opacity-[0.05]" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }} />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 md:py-20 lg:py-24">
            <div className={`max-w-4xl transition-all duration-700 ${
              isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white mb-4">
                Your Pathway to Professional Aviation
              </h1>
              <p className="text-base md:text-lg text-white/90 leading-relaxed mb-8 max-w-3xl">
                Comprehensive DGCA-approved training programs designed to take you from beginner to commercial pilot. Structured pathway with expert guidance at every step.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/ContactUs"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand-primary-700 font-semibold rounded-lg hover:bg-brand-neutral-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Get Started Today
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  to="#programs"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/70 text-white font-semibold rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  Explore Programs
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section 
          ref={statsRef}
          id="stats"
          className="py-12 md:py-16 bg-white border-b border-brand-neutral-200"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 transition-all duration-700 ${
              isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center p-6 rounded-2xl bg-gradient-to-br from-brand-neutral-50 to-white border border-brand-neutral-100 hover:shadow-lg transition-all duration-300"
                  style={{transitionDelay: `${index * 100}ms`}}
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-xl md:text-2xl font-bold text-brand-primary-700 mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm text-slate-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Training Programs Grid */}
        <section 
          ref={programsRef}
          id="programs"
          className="py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white to-brand-neutral-50"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className={`text-center mb-12 md:mb-16 transition-all duration-700 ${
                isVisible.programs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                  Your Pathway to the Skies
                </h2>
                <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  Structured programs designed to take you from student to commercial pilot. Each program builds essential skills and knowledge for the next level.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                {programs.map((program, index) => (
                  <Link
                    key={index}
                    to={program.link}
                    className={`group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-[1.03] border-2 border-slate-100 hover:border-brand-primary-400 cursor-pointer ${
                      isVisible.programs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{transitionDelay: `${index * 150}ms`}}
                  >
                    <div className={`h-72 bg-gradient-to-br ${program.gradient} flex items-center justify-center relative overflow-hidden`}>
                      <img 
                        src={program.image} 
                        alt={program.title} 
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-8xl font-bold text-white/25 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                          {program.code}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-500"></div>
                      <div className="absolute top-4 right-4">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                          {program.icon}
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex flex-wrap gap-2">
                          {program.features.map((feature, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-white/25 backdrop-blur-md text-white text-xs font-bold rounded-lg border border-white/30 shadow-lg">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="p-6 md:p-8">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-brand-primary-600 transition-colors duration-300 leading-tight">
                          {program.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 mb-5 leading-relaxed text-sm md:text-base group-hover:text-slate-700 transition-colors duration-300">
                        {program.description}
                      </p>
                      <div className="flex items-center justify-between pt-5 border-t border-slate-100">
                        <div className="space-y-1">
                          <div className="text-xs text-slate-500 font-medium">Duration</div>
                          <div className="text-sm font-semibold text-slate-900">{program.duration}</div>
                        </div>
                        <div className="space-y-1 text-right">
                          <div className="text-xs text-slate-500 font-medium">Eligibility</div>
                          <div className="text-sm font-semibold text-slate-900">{program.eligibility}</div>
                        </div>
                      </div>
                      <div className="mt-5 flex items-center text-brand-primary-600 font-semibold text-base group-hover:gap-2 transition-all duration-300">
                        <span>Explore Program</span>
                        <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pathway Visualization */}
        <section 
          ref={pathwayRef}
          id="pathway"
          className="py-16 md:py-20 bg-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`max-w-5xl mx-auto transition-all duration-700 ${
              isVisible.pathway ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Your Aviation Journey</h2>
                <p className="text-base md:text-lg text-slate-600">A clear pathway from student to commercial pilot</p>
              </div>
              <div className="relative">
                <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary-500 via-brand-secondary-500 to-brand-primary-700 transform -translate-y-1/2"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                  {programs.map((program, index) => (
                    <div key={index} className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-brand-primary-600 to-brand-secondary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl relative z-10">
                        {index + 1}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{program.code}</h3>
                      <p className="text-slate-600 text-sm">{program.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Program Features */}
        <section 
          ref={featuresRef}
          id="features"
          className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-brand-neutral-50 via-white to-brand-secondary-50/30"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 md:mb-16 transition-all duration-700 ${
                isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                  Excellence in Every Program
                </h2>
                <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  Every program is designed with excellence, safety, and your success in mind
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className={`bg-white rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-2 border-transparent hover:border-brand-primary-100 group ${
                      isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{transitionDelay: `${index * 100}ms`}}
                  >
                    <div className="flex items-start gap-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-primary-600 transition-colors duration-300">
                          {feature.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base group-hover:text-slate-700 transition-colors duration-300">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section 
          ref={ctaRef}
          id="cta"
          className="py-16 md:py-20 lg:py-24 bg-gradient-to-r from-brand-primary-700 via-brand-primary-800 to-brand-secondary-700 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.2)_0%,transparent_50%)]" />
          <div className="absolute inset-0 opacity-[0.05]" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }} />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              isVisible.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-5 leading-tight">
                Ready to Start Your Aviation Journey?
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
                Join hundreds of successful pilots who started their journey with Vayu Vega. Get expert guidance and start your aviation career today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/ContactUs"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-primary-700 font-semibold rounded-lg hover:bg-brand-neutral-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Contact Us Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  to="/AboutUs"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/70 text-white font-semibold rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  Learn More About Us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default TrainigProgram
