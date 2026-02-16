import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import womanCopilot from '../assest/woman-copilot-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import teamPilots from '../assest/team-diverse-airliners-flying-airplane-with-engine-lever-power-switch-dashboard-command-using-buttons-control-panel-navigation-fly-aircraft-jet-professional-aviation-service.webp'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import airplaneRunway from '../assest/airplane-runway.webp'

const CPLExamFormat = () => {
  const [isVisible, setIsVisible] = useState({})
  const overviewRef = useRef(null)
  const examTableRef = useRef(null)
  const practicalRef = useRef(null)
  const eligibilityRef = useRef(null)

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

    const refs = [overviewRef, examTableRef, practicalRef, eligibilityRef]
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

  const examSubjects = [
    { subject: 'Air Regulations', questions: '30', duration: '1 hour', marks: '70%' },
    { subject: 'Air Navigation', questions: '40', duration: '2 hours', marks: '70%' },
    { subject: 'Meteorology', questions: '30', duration: '1 hour 30 mins', marks: '70%' },
    { subject: 'Aircraft General Knowledge', questions: '40', duration: '2 hours', marks: '70%' },
    { subject: 'Flight Performance & Planning', questions: '40', duration: '2 hours', marks: '70%' },
    { subject: 'Human Performance & Limitations', questions: '30', duration: '1 hour 30 mins', marks: '70%' },
    { subject: 'Radio Telephony', questions: '20', duration: '1 hour', marks: '70%' },
    { subject: 'Technical General (Aircraft)', questions: '30', duration: '1 hour 30 mins', marks: '70%' },
    { subject: 'Technical Specific (Aircraft Model)', questions: '40', duration: '2 hours', marks: '70%' },
  ]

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
                Commercial Pilot License (CPL) - Exam Format
              </h1>
              <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-6"></div>
              <p className="text-sm md:text-base font-normal text-brand-primary-100">
                Comprehensive Professional Examination Details
              </p>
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
                Examination Overview
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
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
                  <p className="text-sm md:text-base text-brand-neutral-700 leading-relaxed">
                    The CPL theory exam includes a greater range of subjects compared to the PPL exam. It covers <span className="text-brand-primary-700">9 comprehensive subjects</span> designed to assess your theoretical knowledge required for professional commercial flight operations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Exam Table Section */}
          <div 
            ref={examTableRef}
            id="examTable"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.examTable ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Written Examination Details
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-primary-200 overflow-hidden">
              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-normal text-base">Subjects</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Number of Questions</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Duration</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Passing Marks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-neutral-200">
                    {examSubjects.map((item, index) => (
                      <tr 
                        key={index}
                        className="hover:bg-brand-primary-50 transition-colors duration-200"
                      >
                        <td className="px-6 py-4 font-normal text-brand-neutral-900">{item.subject}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{item.questions}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{item.duration}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full font-normal">
                            {item.marks}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gradient-to-br from-brand-neutral-50 to-white border-t-2 border-brand-neutral-200">
                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-brand-primary-200">
                  <div className="flex items-center mb-3">
                    <div className="bg-brand-primary-700 rounded-lg p-3 mr-3">
                      <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="font-normal text-brand-neutral-900">Total Duration</h4>
                  </div>
                  <p className="text-xl font-normal text-brand-primary-700">12 Hours</p>
                  <p className="text-sm text-brand-neutral-600 mt-1">Approx. for all subjects</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-brand-primary-300">
                  <div className="flex items-center mb-3">
                    <div className="bg-brand-primary-600 rounded-lg p-3 mr-3">
                      <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h4 className="font-normal text-brand-neutral-900">Mode of Exam</h4>
                  </div>
                  <p className="text-base font-normal text-brand-primary-600">MCQs + Theory + Application</p>
                  <p className="text-sm text-brand-neutral-600 mt-1">Multiple formats included</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-brand-primary-200">
                  <div className="flex items-center mb-3">
                    <div className="bg-brand-primary-700 rounded-lg p-3 mr-3">
                      <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="font-normal text-brand-neutral-900">Passing Marks</h4>
                  </div>
                  <p className="text-xl font-normal text-green-600">70%</p>
                  <p className="text-sm text-brand-neutral-600 mt-1">Minimum in each subject</p>
                </div>
              </div>
            </div>

            {/* Important Notes */}
            <div className="mt-8 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-8 border-2 border-yellow-400 shadow-lg">
              <div className="flex items-start">
                <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl p-4 mr-4 flex-shrink-0">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-normal text-brand-neutral-900 mb-4">Important Notes</h4>
                  <ul className="space-y-3 text-brand-neutral-700">
                    <li className="flex items-start">
                      <span className="text-yellow-600 mr-3 mt-1 font-normal">•</span>
                      <span><span>Reattempt:</span> If the candidate does not clear any subject, they must reappear for the respective paper.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-600 mr-3 mt-1 font-normal">•</span>
                      <span>All 9 subjects must be passed individually with a minimum of 70% to proceed to the practical flight test.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Flight Test Section */}
          <div 
            ref={practicalRef}
            id="practical"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.practical ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Practical Flight Test
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-200">
              <p className="text-sm md:text-base text-brand-neutral-700 leading-relaxed mb-8">
                After successfully passing the written exams, candidates will proceed to the practical flight test for their CPL. The practical test is more detailed and includes:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-lg p-4 mb-4 w-16 h-16 flex items-center justify-center mx-auto shadow-lg">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 text-center">Pre-flight Briefing</h4>
                  <p className="text-brand-neutral-700 text-center text-sm">The candidate provides a flight plan, details on navigation, emergency procedures, and aircraft performance.</p>
                </div>

                <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-300 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-lg p-4 mb-4 w-16 h-16 flex items-center justify-center mx-auto shadow-lg">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 text-center">Flight Operations</h4>
                  <p className="text-brand-neutral-700 text-center text-sm">The candidate demonstrates skills such as navigation, communication, emergency procedures, and overall aircraft handling.</p>
                </div>

                <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-lg p-4 mb-4 w-16 h-16 flex items-center justify-center mx-auto shadow-lg">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.212 0" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 text-center">ATC Communications</h4>
                  <p className="text-brand-neutral-700 text-center text-sm">The candidate must display proficiency in radio communication, particularly in busy airspace.</p>
                </div>

                <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-brand-primary-800 to-brand-primary-900 rounded-lg p-4 mb-4 w-16 h-16 flex items-center justify-center mx-auto shadow-lg">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 text-center">Post-flight Debriefing</h4>
                  <p className="text-brand-neutral-700 text-center text-sm">An analysis of the flight performance and a discussion on any areas for improvement.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Exam Regulations Section */}
          <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-primary-200 shadow-xl mb-16">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-base md:text-lg lg:text-4xl font-normal text-brand-neutral-900">CPL Exam Regulations</h3>
            </div>
            <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="font-normal text-brand-neutral-900 mb-3 flex items-center text-base">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Exam Centers
                </h4>
                <p className="text-brand-neutral-700 text-sm">CPL exams are conducted at DGCA-approved centers (e.g., Delhi, Mumbai, Chennai).</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="font-normal text-brand-neutral-900 mb-3 flex items-center text-base">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Mode of Conduct
                </h4>
                <p className="text-brand-neutral-700 text-sm">Most exams are conducted in written format followed by a practical flight test.</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="font-normal text-brand-neutral-900 mb-3 flex items-center text-base">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Medical Requirement
                </h4>
                <p className="text-brand-neutral-700 text-sm">A <span className="text-brand-primary-700">Class 1 medical certificate</span> is required for CPL.</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="font-normal text-brand-neutral-900 mb-3 flex items-center text-base">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Language Proficiency
                </h4>
                <p className="text-brand-neutral-700 text-sm">The exam is conducted in English, and candidates must be proficient in both speaking and understanding English, especially for the Radio Telephony exam.</p>
              </div>
            </div>
          </div>

          {/* General Tips Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-200 mb-16">
            <div className="text-center mb-8">
              <h3 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">General Tips for CPL Exams</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-200">
                <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 flex items-center">
                  <span className="bg-brand-primary-700 rounded-lg p-2 mr-3">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </span>
                  Thorough Preparation
                </h4>
                <p className="text-brand-neutral-700 ml-12 text-sm">A strong focus on air regulations, navigation, meteorology, and aircraft systems is crucial for CPL exams.</p>
              </div>

              <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-300">
                <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 flex items-center">
                  <span className="bg-brand-primary-600 rounded-lg p-2 mr-3">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  Simulators and Mock Tests
                </h4>
                <p className="text-brand-neutral-700 ml-12 text-sm">Practice on flight simulators and participate in mock tests to get familiar with the practical aspects of the exams.</p>
              </div>

              <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-400">
                <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 flex items-center">
                  <span className="bg-brand-primary-700 rounded-lg p-2 mr-3">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.212 0" />
                    </svg>
                  </span>
                  Radio Telephony Practice
                </h4>
                <p className="text-brand-neutral-700 ml-12 text-sm">Proficiency in radio communication is essential, so engage in real-world RT practice with instructors and peers.</p>
              </div>

              <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-xl p-6 border-2 border-brand-primary-200">
                <h4 className="text-lg font-normal text-brand-neutral-900 mb-3 flex items-center">
                  <span className="bg-brand-primary-800 rounded-lg p-2 mr-3">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </span>
                  Flight Training
                </h4>
                <p className="text-brand-neutral-700 ml-12 text-sm">A significant portion of CPL is practical flight training. Completing the required flying hours and mastering flight maneuvers are critical.</p>
              </div>
            </div>
          </div>

          {/* Eligibility Criteria Section */}
          <div 
            ref={eligibilityRef}
            id="eligibility"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.eligibility ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Eligibility Criteria
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* General Eligibility */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-brand-primary-200">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base font-normal text-brand-neutral-900">General Eligibility</h4>
                </div>
                <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                    <div className="text-sm">
                      <span className="text-brand-neutral-900">Age:</span> The candidate must be at least <span className="text-brand-primary-700">18 years old</span>.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                    <div className="text-sm">
                      <span className="text-brand-neutral-900">Medical Fitness:</span> The candidate must hold a valid <span className="text-brand-primary-700">Class 1 Medical Certificate</span> issued by a DGCA-authorized medical examiner.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                    <div className="text-sm">
                      <span className="text-brand-neutral-900">Educational Qualification:</span> The candidate must have passed at least the <span className="text-brand-primary-700">10+2 level</span> of education with Physics and Mathematics from a recognized board.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1 font-normal text-lg">✓</span>
                    <div className="text-sm">
                      <span className="text-brand-neutral-900">Language Proficiency:</span> The candidate must be proficient in English (spoken and written), as it is the language of communication in aviation.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Flying Experience & Requirements */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-brand-primary-300">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base font-normal text-brand-neutral-900">Flying Experience Requirements</h4>
                </div>
                <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
                <p className="text-base text-brand-neutral-700 mb-4">
                  A minimum of <span className="text-brand-primary-700 text-lg">200 hours</span> of total flying time, including:
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1">•</span>
                    <span className="text-sm"><span>100 hours</span> as pilot-in-command (PIC)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1">•</span>
                    <span className="text-sm"><span>20 hours</span> of cross-country flying</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1">•</span>
                    <span className="text-sm"><span>10 hours</span> of instrument flying</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-3 mt-1">•</span>
                    <span className="text-sm"><span>5 hours</span> of night flying</span>
                  </li>
                </ul>

                <div className="mt-6 pt-6 border-t border-brand-neutral-200">
                  <h5 className="font-normal text-brand-neutral-900 mb-3 text-base">Ground School Requirements:</h5>
                  <p className="text-brand-neutral-700 mb-3 text-sm">The candidate must complete ground training in subjects such as:</p>
                  <ul className="space-y-2 text-brand-neutral-700">
                    <li className="flex items-start">
                      <span className="text-brand-primary-600 mr-2">✓</span>
                      <span className="text-sm">Air Regulation, Aviation Meteorology, Air Navigation, Aircraft and Engine, Radio Telephony (RT), Flight Planning and Performance</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-brand-neutral-200">
                  <h5 className="font-normal text-brand-neutral-900 mb-3 text-base">Examination:</h5>
                  <p className="text-brand-neutral-700 mb-2 text-sm">The candidate must pass the DGCA's written exams in the following subjects:</p>
                  <p className="text-xs text-brand-neutral-600 mb-3">Air Regulations, Aviation Meteorology, Air Navigation, Technical Block (Aircraft and Engine), Radio Telephony (RT)</p>
                  <p className="text-brand-neutral-700 text-sm"><span>Skill Test:</span> After meeting the required flight hours and passing the theoretical exams, the candidate must undergo a flight test (Skill Test) conducted by a DGCA examiner.</p>
                </div>
              </div>
            </div>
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/CommericalPilotLicense"
                  className="inline-block px-10 py-4 bg-white text-brand-primary-800 font-normal rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform text-base"
                >
                  Learn About CPL Program
                </Link>
                <Link
                  to="/ContactUs"
                  className="inline-block px-10 py-4 bg-transparent border-2 border-white text-white font-normal rounded-lg hover:bg-white/10 transition-all duration-300 text-base"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CPLExamFormat
