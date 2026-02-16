import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import femalePilot from '../assest/female-airliner-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import pilotInCockpit from '../assest/male-pilot-uniform-leaning-seat-while-standing-inside-airplane-flight-cockpit.webp'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import airplaneRunway from '../assest/airplane-runway.webp'

const PrivatePilotLicense = () => {
  const [isVisible, setIsVisible] = useState({})
  const overviewRef = useRef(null)
  const subjectsRef = useRef(null)
  const durationRef = useRef(null)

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

    const refs = [overviewRef, subjectsRef, durationRef]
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
    <div className="pt-20 min-h-screen bg-gradient-to-br from-white via-brand-neutral-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-secondary-600 via-brand-secondary-700 to-brand-primary-700 text-white py-16 md:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={femalePilot} 
            alt="Female pilot in cockpit"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-primary-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-base md:text-lg lg:text-4xl font-bold mb-4 drop-shadow-lg">
                Private Pilot License (PPL)
              </h1>
              <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-6"></div>
              <h2 className="text-base md:text-lg lg:text-3xl font-bold text-brand-primary-100">
                Ground School Training Program
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Overview Section */}
          <div 
            ref={overviewRef}
            id="overview"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.overview ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Overview
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-secondary-600 to-brand-primary-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <img 
                    src={pilotInCockpit} 
                    alt="Pilot in cockpit"
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary-900/60 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-brand-neutral-200">
                  <p className="text-base md:text-lg text-brand-neutral-700 leading-relaxed">
                    The <span className="text-brand-secondary-700">Private Pilot License (PPL)</span> is the next step after the Student Pilot License (SPL), allowing a pilot to fly non-commercially with passengers. Before a candidate can fly solo cross-country or take the PPL flying exam, they must complete the DGCA-mandated Ground School syllabus. These subjects build a strong theoretical foundation to ensure safety, confidence, and regulatory compliance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* What You'll Learn Section */}
          <div 
            ref={subjectsRef}
            id="subjects"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.subjects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                What You'll Learn in PPL Ground School
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-secondary-600 to-brand-primary-600 mx-auto rounded-full"></div>
            </div>

            {/* Air Regulations */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-secondary-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 group-hover:text-brand-secondary-600 transition-colors">Air Regulations</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Understand the legal framework and operational guidelines for safe and regulated flying in Indian and international airspace.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-secondary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>DGCA, ICAO roles and functions</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Civil Aviation Requirements (CARs)</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Airspace classification & separation</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>VFR, IFR, right-of-way rules</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Pilot licensing rules & privileges</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Emergency protocols and ATC signals</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>General Rules of the Air</span></li>
                </ul>
              </div>
            </div>

            {/* Aviation Meteorology */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Aviation Meteorology (Basics)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Learn how to interpret and respond to weather phenomena affecting flight safety and planning.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Structure of atmosphere and pressure systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Wind patterns, clouds, fog, and precipitation</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Fronts and air masses</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Visibility, humidity, and dew point</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Thunderstorms, turbulence & icing</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Interpretation of METARs, TAFs, and synoptic charts</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Local and seasonal weather patterns</span></li>
                </ul>
              </div>
            </div>

            {/* Air Navigation */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-secondary-300 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-500 to-brand-secondary-600 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 group-hover:text-brand-secondary-600 transition-colors">Air Navigation</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Develop practical skills in navigating aircraft safely from one point to another using visual and instrument-based techniques.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-secondary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Navigation systems (VOR, ADF, GPS)</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Latitude, longitude, time calculations (UTC conversion)</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Magnetic and true headings, variation, deviation</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Dead reckoning, pilotage</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Use of navigation charts and flight computers</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Cross-country planning & navigation logs</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Visual reporting points and controlled zones</span></li>
                </ul>
              </div>
            </div>

            {/* Aircraft Technical */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-300 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Aircraft Technical General & Specific</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Understand the structure, components, and functioning of the training aircraft, both generally and type-specific.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Aircraft systems: powerplant, hydraulics, landing gear</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Airframe design and materials</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Control surfaces and their effects</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Propeller and engine types (piston/jet overview)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Aircraft instruments and limitations</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Electrical and fuel systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Type-specific systems (based on training aircraft like Cessna 172, DA-40, etc.)</span></li>
                </ul>
              </div>
            </div>

            {/* Principles of Flight */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-secondary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 group-hover:text-brand-secondary-600 transition-colors">Principles of Flight (Aerodynamics)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Gain in-depth knowledge of how an aircraft flies and the forces acting on it.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-secondary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Lift, weight, thrust, and drag</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Bernoulli's Principle and Newton's laws</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Stall, spin, load factor, and maneuvering speed</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Stability and control</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Performance and flight envelopes</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Effects of configuration changes (flaps, gear, CG shifts)</span></li>
                </ul>
              </div>
            </div>

            {/* Human Performance */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 group-hover:text-brand-primary-700 transition-colors">Human Performance & Limitations</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Understand physiological and psychological limitations that affect pilot performance.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Vision, hearing, and spatial disorientation</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Hypoxia, hyperventilation, fatigue, and dehydration</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Alcohol, medications, and G-forces</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Stress and decision-making</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Crew Resource Management (CRM) – Basic introduction</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Personal checklist (IMSAFE)</span></li>
                </ul>
              </div>
            </div>

            {/* Radio Telephony */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-secondary-500 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.212 0" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 group-hover:text-brand-secondary-600 transition-colors">Radio Telephony – RT (Restricted)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-lg text-brand-neutral-700 leading-relaxed ml-4">Master effective and clear communication with ATC and other pilots using standard aviation protocols.</p>
              </div>
              <div>
                <h5 className="text-lg font-normal text-brand-secondary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Phraseology and aviation language</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Radio procedures during normal and emergency operations</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Use of VHF radio and transponders</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Position reports and ATC interactions</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>Understanding tower, ground, approach, and enroute communications</span></li>
                  <li className="flex items-start"><span className="text-brand-secondary-600 mr-2 mt-1">✓</span><span>RT test preparation for DGCA RT (R) license</span></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Duration Section */}
          <div 
            ref={durationRef}
            id="duration"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.duration ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="bg-gradient-to-br from-brand-secondary-50 to-brand-secondary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-secondary-200 shadow-xl">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl p-4 mr-4 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900">Duration</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <p className="text-base md:text-lg text-brand-neutral-700 leading-relaxed mb-4">
                <span className="text-brand-secondary-700">6 to 12 Weeks</span> (Full-time/Part-time Options)
              </p>
              <p className="text-lg text-brand-neutral-700 leading-relaxed">
                Theory classes are often aligned with practical flying schedules for better learning integration.
              </p>
            </div>
          </div>

          {/* Why Ground School Matters */}
          <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-primary-200 shadow-xl mb-16">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="text-base md:text-lg font-normal text-brand-neutral-900">Why Ground School Matters</h4>
            </div>
            <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
            <p className="text-base md:text-lg text-brand-neutral-800 font-normal mb-6">
              A strong theoretical foundation ensures:
            </p>
            <ul className="space-y-4 text-lg text-brand-neutral-700">
              <li className="flex items-start">
                <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-xl">✓</span>
                <span><span className="text-brand-neutral-900">Better decision-making in flight</span></span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-xl">✓</span>
                <span><span className="text-brand-neutral-900">Improved safety and awareness</span></span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-xl">✓</span>
                <span><span className="text-brand-neutral-900">Higher pass rate in DGCA PPL written and oral exams</span></span>
              </li>
            </ul>
          </div>

          {/* CTA Section */}
          <div className="relative bg-gradient-to-br from-brand-secondary-600 via-brand-secondary-700 to-brand-primary-700 rounded-2xl shadow-2xl p-12 md:p-16 text-white text-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={airplaneRunway} 
                alt="Airplane on runway"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-primary-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-base md:text-lg lg:text-4xl font-normal mb-6">Ready to Advance Your Aviation Career?</h2>
              <p className="text-sm md:text-base mb-10 text-brand-primary-100 max-w-2xl mx-auto">
                Contact us today to learn more about our PPL program and take the next step toward becoming a private pilot
              </p>
              <Link
                to="/ContactUs"
                className="inline-block px-10 py-4 bg-white text-brand-secondary-600 font-normal rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivatePilotLicense
