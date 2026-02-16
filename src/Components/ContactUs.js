import React, { useState, useEffect, useRef } from 'react'
import SEO from './SEO'
import airplaneRunway from '../assest/airplane-runway.webp'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import happyPilot from '../assest/happy-confident-caucasian-pilot-airplane-salon.webp'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    program: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [isVisible, setIsVisible] = useState({})
  const formRef = useRef(null)
  const infoRef = useRef(null)
  const heroRef = useRef(null)

  const seoData = {
    title: "Contact Vayu Vega Aviation Academy | Free Consultation for Pilot Training",
    description: "Get in touch with Vayu Vega Aviation Academy for a free consultation. Contact us via phone, email, or visit our Hyderabad office. Start your pilot training journey today!",
    keywords: "contact aviation academy, pilot training consultation, aviation academy Hyderabad, contact pilot school, free consultation aviation, Vayu Vega contact, pilot training inquiry",
    ogTitle: "Contact Vayu Vega | Free Pilot Training Consultation",
    ogDescription: "Reach out to India's premier DGCA-approved aviation academy. Free consultation available. Start your pilot career today!",
    ogImage: `${window.location.origin}/confident-pilot.webp`,
    canonicalUrl: `${window.location.origin}/ContactUs`
  }

  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -80px 0px' }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
        }
      })
    }, observerOptions)
    const refs = [heroRef, formRef, infoRef]
    refs.forEach((ref) => ref.current && observer.observe(ref.current))
    return () => refs.forEach((ref) => ref.current && observer.unobserve(ref.current))
  }, [])

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Please enter a valid 10-digit phone number'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmitted(true)
      setIsSubmitting(false)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', phone: '', message: '', program: '' })
        setErrors({})
      }, 5000)
    } catch (error) {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email',
      content: 'contact@vvaa.in',
      description: 'We reply within 24 hours',
      link: 'mailto:contact@vvaa.in',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Phone',
      content: '+91 78605 09505',
      description: 'Mon–Sat, 9:00 AM – 6:00 PM',
      link: 'tel:+917860509505',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Office',
      content: '5th floor, Blumoon tower, Begumpet Rd',
      description: 'Begumpet, Hyderabad, Telangana 500016',
      link: null,
    },
  ]

  const inputBase = 'w-full px-4 py-3 rounded-lg border bg-white text-slate-800 placeholder-slate-400 transition-colors duration-200 outline-none focus:ring-2 focus:ring-offset-0'
  const inputError = 'border-red-400 focus:border-red-500 focus:ring-red-500/30'
  const inputNormal = 'border-slate-200 focus:border-brand-primary-500 focus:ring-brand-primary-500/20 hover:border-slate-300'

  return (
    <>
      <SEO {...seoData} />
      <div className="pt-16 md:pt-20 min-h-screen bg-slate-50">
        {/* Hero — clean and professional */}
        <section
          ref={heroRef}
          id="hero"
          className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-slate-900"
        >
          <div className="absolute inset-0 z-0">
            <img
              src={confidentPilot}
              alt=""
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-slate-900/75" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900/80" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              className={`max-w-3xl transition-all duration-700 ${
                isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <p className="text-brand-secondary-400 font-semibold text-sm uppercase tracking-widest mb-4">
                Get in touch
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
                Start your aviation journey
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
                Free consultation with our team. Ask about DGCA-approved programs, fees, and how we can help you become a pilot.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+917860509505"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white text-slate-900 font-semibold text-sm rounded-lg hover:bg-slate-100 transition-colors shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +91 78605 09505
                </a>
                <a
                  href="mailto:contact@vvaa.in"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-transparent border-2 border-white/60 text-white font-semibold text-sm rounded-lg hover:bg-white/10 hover:border-white transition-colors"
                >
                  contact@vvaa.in
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact strip — quick info */}
        <section className="relative z-20 -mt-10 md:-mt-14">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {contactInfo.map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-lg border border-slate-100 p-6 hover:shadow-xl hover:border-slate-200 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 flex items-center justify-center text-white">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{item.title}</p>
                        {item.link ? (
                          <a href={item.link} className="text-slate-900 font-semibold text-base hover:text-brand-primary-600 transition-colors block truncate">
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-slate-900 font-semibold text-base">{item.content}</p>
                        )}
                        <p className="text-slate-500 text-sm mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main: Form + Info */}
        <section className="py-16 md:py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
                {/* Form — 3 cols */}
                <div
                  ref={formRef}
                  id="form"
                  className={`lg:col-span-3 transition-all duration-700 ${
                    isVisible.form ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                    <div className="px-8 pt-8 pb-6 border-b border-slate-100">
                      <h2 className="text-xl md:text-2xl font-bold text-slate-900">Send a message</h2>
                      <p className="text-slate-600 text-sm mt-1">We’ll respond within 24 hours.</p>
                    </div>
                    <div className="p-8">
                      {submitted ? (
                        <div className="text-center py-10">
                          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-2">Message sent</h3>
                          <p className="text-slate-600 text-sm">Thank you for contacting Vayu Vega. We’ll get back to you shortly.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Full name *</label>
                              <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                                placeholder="Your name"
                              />
                              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                            </div>
                            <div>
                              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                              <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                                placeholder="you@example.com"
                              />
                              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">Phone *</label>
                              <input
                                type="tel"
                                id="phone"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                                placeholder="10-digit number"
                              />
                              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                            </div>
                            <div>
                              <label htmlFor="program" className="block text-sm font-medium text-slate-700 mb-1.5">Program</label>
                              <select
                                id="program"
                                name="program"
                                value={formData.program}
                                onChange={handleChange}
                                className={`${inputBase} ${inputNormal}`}
                              >
                                <option value="">Select (optional)</option>
                                <option value="SPL">Student Pilot License (SPL)</option>
                                <option value="PPL">Private Pilot License (PPL)</option>
                                <option value="CPL">Commercial Pilot License (CPL)</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">Message *</label>
                            <textarea
                              id="message"
                              name="message"
                              required
                              rows={5}
                              value={formData.message}
                              onChange={handleChange}
                              className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
                              placeholder="Your message or questions..."
                            />
                            {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                          </div>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto min-w-[180px] px-6 py-3.5 bg-brand-primary-600 hover:bg-brand-primary-700 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? (
                              <>
                                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Sending...
                              </>
                            ) : (
                              <>
                                Send message
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </>
                            )}
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sidebar — 2 cols: hours + visit */}
                <div
                  ref={infoRef}
                  id="info"
                  className={`lg:col-span-2 space-y-6 transition-all duration-700 ${
                    isVisible.info ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Office hours</h3>
                    </div>
                    <ul className="space-y-3 text-sm">
                      <li className="flex justify-between">
                        <span className="text-slate-600">Mon – Sat</span>
                        <span className="font-medium text-slate-900">9:00 AM – 6:00 PM</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-600">Sunday</span>
                        <span className="font-medium text-slate-500">Closed</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-slate-100 shadow-xl">
                    <img
                      src={happyPilot}
                      alt=""
                      className="w-full h-48 object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-lg font-bold mb-2">Visit our academy</h3>
                      <p className="text-sm text-slate-200 mb-3">
                        Tour our facilities and meet our instructors. Schedule a free consultation.
                      </p>
                      <p className="text-brand-secondary-400 font-semibold text-sm">Begumpet, Hyderabad</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA — professional footer strip */}
        <section className="py-14 md:py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
                Ready to take off?
              </h2>
              <p className="text-slate-400 text-base md:text-lg mb-8">
                Free consultation — no obligation. Discuss programs, fees, and your path to a pilot career.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:+917860509505"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand-primary-600 hover:bg-brand-primary-500 text-white font-semibold rounded-lg transition-colors"
                >
                  Call +91 78605 09505
                </a>
                <a
                  href="mailto:contact@vvaa.in"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-lg transition-colors"
                >
                  Email us
                </a>
              </div>
              <p className="mt-6 text-slate-500 text-sm">Response within 24 hours · DGCA-approved training</p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default ContactUs
