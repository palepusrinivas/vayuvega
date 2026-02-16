import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import womanCopilot from '../assest/woman-copilot-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import pilotInCockpit from '../assest/male-pilot-uniform-leaning-seat-while-standing-inside-airplane-flight-cockpit.webp'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import airplaneRunway from '../assest/airplane-runway.webp'
import teamPilots from '../assest/cpl.jpg'

const CommericalPilotLicense = () => {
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
      <section className="relative bg-gradient-to-br from-brand-primary-700 via-brand-primary-800 to-brand-primary-900 text-white py-16 md:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={womanCopilot} 
            alt="Woman copilot in cockpit"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-secondary-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-base md:text-lg lg:text-4xl font-bold mb-4 drop-shadow-lg">
                Commercial Pilot License (CPL)
              </h1>
              <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-6"></div>
              <h2 className="text-base md:text-lg lg:text-2xl font-bold text-brand-primary-100">
                Professional Ground School Training Program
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
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-8">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <img 
                    src={teamPilots} 
                    alt="Team of pilots"
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-900/60 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-brand-neutral-200">
                  <p className="text-sm md:text-base text-brand-neutral-700 leading-relaxed mb-6">
                    The <span className="text-brand-primary-700">Commercial Pilot License (CPL)</span> is a professional qualification that permits the holder to act as a pilot of an aircraft and be paid for their work. Before taking to the skies commercially, every aspiring pilot must undergo comprehensive Ground School training, covering <span className="text-brand-primary-700">9 core theoretical subjects</span> as prescribed by the Directorate General of Civil Aviation (DGCA), India.
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-brand-primary-300 to-transparent my-6"></div>
                  <p className="text-sm md:text-base text-brand-neutral-700 leading-relaxed">
                    CPL Ground School forms the academic backbone of a commercial pilot's training, ensuring a thorough understanding of aviation rules, aircraft systems, meteorology, navigation, and safety protocols.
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
                What You'll Learn in CPL Ground School
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            {/* Air Regulations */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-bold text-brand-neutral-900 group-hover:text-brand-primary-700 transition-colors">Air Regulations</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Learn the laws governing aviation and flight operations in Indian and international airspace.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>ICAO & DGCA roles and responsibilities</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Civil Aviation Requirements (CARs)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Licensing, logbooks, and pilot responsibilities</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Classification of airspaces (A to G)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>VFR, IFR, and ATC clearance procedures</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Rules of the Air, collision avoidance</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Wake turbulence and separation minima</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Emergency procedures and communication protocols</span></li>
                </ul>
              </div>
            </div>

            {/* Air Navigation */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-300 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-bold text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Air Navigation</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Master navigational techniques for accurate route planning, execution, and safety assurance.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Dead reckoning and pilotage</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Radio navigation aids (VOR, ADF, DME, GPS, INS)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Airspace structure, routes, and charts (Jeppesen, ICAO)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Time calculations (UTC, LMT)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Compass errors, variation & deviation</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>RNAV and GNSS procedures</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Use of flight computers (E6B or CRP-5)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Position fixing and diversions</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>PBN (Performance Based Navigation) concepts</span></li>
                </ul>
              </div>
            </div>

            {/* Aviation Meteorology */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Aviation Meteorology</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Understand weather patterns and apply meteorological knowledge to flight planning and in-flight decision-making.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Atmospheric structure and pressure systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Clouds, precipitation, and visibility</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Wind shear, turbulence, icing, and fog</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Thunderstorms, jet streams, and frontal systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Weather charts, METARs, TAFs, and SIGMETs</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Climatology and seasonal variations</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>QNH/QFE settings and altimetry</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Interpretation of aviation weather reports and forecasts</span></li>
                </ul>
              </div>
            </div>

            {/* Aircraft Technical General */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-500 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-700 transition-colors">Aircraft Technical General (ATG)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Gain deep insights into the mechanical and electronic systems of various aircraft types.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Airframe and engine types (piston, turboprop, jet)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Aircraft electrical, hydraulic, pneumatic, and fuel systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Propellers, turbine engines, and performance curves</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Avionics and autopilot systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Pressurization and environmental control systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Anti-icing and de-icing systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Landing gear systems and brakes</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Aircraft limitations and operational checks</span></li>
                </ul>
              </div>
            </div>

            {/* Aircraft Specific */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-600 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-800 to-brand-primary-900 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-800 transition-colors">Aircraft Specific (Type Technical)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Study in detail the aircraft used for CPL flight training (e.g., Cessna 172, DA-42, Piper Seneca).</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Systems and controls of your training aircraft</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Limitations and performance figures</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Pre-flight, in-flight, and post-flight procedures</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Normal and emergency checklists</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Aircraft instrumentation layout and troubleshooting</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Manufacturer's POH (Pilot Operating Handbook)</span></li>
                </ul>
              </div>
            </div>

            {/* Radio Telephony */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.212 0" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Radio Telephony – RT (Restricted/General)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Communicate confidently and clearly with Air Traffic Control using ICAO-standard phraseology.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>RT call signs and transmission techniques</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Standard phraseology for all phases of flight</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>VHF/UHF radio usage</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Communication during emergencies</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>ATIS, tower, ground, and approach procedures</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>RT license (RTR(A)) prep – conducted by WPC (Wireless Planning Commission)</span></li>
                </ul>
              </div>
            </div>

            {/* Air Navigation Radio Aids */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-300 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Air Navigation Radio Aids</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Focus on the technical and operational use of radio navigation aids used in IFR/VFR flying.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Theory and working of VOR, NDB, ILS, DME</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Use of GPS and RNAV systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Instrument approach procedures</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Limitations and errors in navigation systems</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Holding procedures, STARs, and SIDs</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Use of navigational displays and cockpit instrumentation</span></li>
                </ul>
              </div>
            </div>

            {/* Flight Planning and Performance */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-700 transition-colors">Flight Planning and Performance</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Efficiently plan and calculate aircraft performance for safe operations under varying conditions.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Fuel planning, payload, and weight & balance</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Takeoff and landing distance calculations</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Climb performance, cruise performance</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Use of performance charts</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Alternate airports and route selection</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Flight plans (VFR/IFR), NOTAMs, and enroute documentation</span></li>
                </ul>
              </div>
            </div>

            {/* Human Performance & Limitations */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-500 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-800 to-brand-primary-900 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900 group-hover:text-brand-primary-800 transition-colors">Human Performance & Limitations (HPL)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-base text-brand-neutral-700 leading-relaxed ml-4">Understand the physiological and psychological factors affecting pilot performance.</p>
              </div>
              <div>
                <h5 className="text-base font-normal text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Effects of altitude, G-forces, and spatial disorientation</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Vision, hearing, hypoxia, hyperventilation</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Fatigue, alcohol, and medication effects</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>CRM (Crew Resource Management)</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Decision-making under pressure</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Stress management and situational awareness</span></li>
                  <li className="flex items-start"><span className="text-brand-primary-600 mr-2 mt-1">✓</span><span>Mental health and fatigue monitoring</span></li>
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
            <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-primary-200 shadow-xl">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-sm md:text-base font-normal text-brand-neutral-900">Duration</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <p className="text-sm md:text-base text-brand-neutral-700 leading-relaxed mb-4">
                <span className="text-brand-primary-700">4 to 6 Months</span> (Full-Time)
              </p>
              <p className="text-base text-brand-neutral-700 leading-relaxed">
                Fast-track and modular options available based on student preference and availability.
              </p>
            </div>
          </div>

          {/* Why Ground School Matters */}
          <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-primary-200 shadow-xl mb-16">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="text-sm md:text-base font-normal text-brand-neutral-900">Why Ground School Matters</h4>
            </div>
            <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
            <p className="text-sm md:text-base text-brand-neutral-800 font-normal mb-6">
              A strong theoretical foundation ensures:
            </p>
            <ul className="space-y-4 text-base text-brand-neutral-700">
              <li className="flex items-start">
                <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                <span><span className="text-brand-neutral-900">Better decision-making in flight</span></span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                <span><span className="text-brand-neutral-900">Improved safety and awareness</span></span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                <span><span className="text-brand-neutral-900">Higher pass rate in DGCA CPL written and oral exams</span></span>
              </li>
            </ul>
          </div>

          {/* CTA Section */}
          <div className="relative bg-gradient-to-br from-brand-primary-700 via-brand-primary-800 to-brand-primary-900 rounded-2xl shadow-2xl p-12 md:p-16 text-white text-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={confidentPilot} 
                alt="Confident pilot"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-base md:text-lg lg:text-4xl font-normal mb-6">Launch Your Professional Flying Career</h2>
              <p className="text-sm md:text-base mb-10 text-brand-primary-100 max-w-2xl mx-auto">
                Contact us today to learn more about our CPL program and become part of India's aviation future
              </p>
              <Link
                to="/ContactUs"
                className="inline-block px-10 py-4 bg-white text-brand-primary-800 font-normal rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform text-base"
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

export default CommericalPilotLicense
