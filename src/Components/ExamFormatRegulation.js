import React from 'react'
import { Link } from 'react-router-dom'

const ExamFormatRegulation = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-neutral-700 to-brand-neutral-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-base md:text-4xl font-bold mb-4">Exam Format & Regulation</h1>
          <p className="text-base md:text-base">Understanding DGCA Examination Requirements</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="text-base font-bold text-brand-neutral-900 mb-6">Overview</h2>
            <p className="text-base text-brand-neutral-700 leading-relaxed mb-6">
              The Directorate General of Civil Aviation (DGCA) conducts examinations for various pilot licenses 
              to ensure that all pilots meet the required safety and proficiency standards. Understanding the 
              exam format and regulations is crucial for successful certification.
            </p>
            <p className="text-base text-brand-neutral-700 leading-relaxed">
              All examinations are conducted in accordance with DGCA regulations and cover theoretical knowledge 
              in various aviation subjects. Successful completion of these examinations is mandatory before 
              proceeding to practical flight training.
            </p>
          </div>

          {/* Exam Types */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Link
              to="/PPLExamFormat"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-brand-secondary-500"
            >
              <div className="bg-gradient-to-br from-brand-secondary-500 to-brand-secondary-600 text-white text-base font-normal py-4 px-6 rounded-lg mb-4 text-center">
                PPL Exam Format
              </div>
              <h3 className="text-base font-bold text-brand-neutral-900 mb-3">Private Pilot License</h3>
              <p className="text-brand-neutral-700">
                Learn about the examination format, subjects, and requirements for obtaining your Private Pilot License.
              </p>
              <span className="text-brand-secondary-600 font-medium mt-4 inline-block hover:underline">
                Learn More →
              </span>
            </Link>

            <Link
              to="/CPLExamFormat"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-brand-primary-700"
            >
              <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 text-white text-base font-normal py-4 px-6 rounded-lg mb-4 text-center">
                CPL Exam Format
              </div>
              <h3 className="text-base font-bold text-brand-neutral-900 mb-3">Commercial Pilot License</h3>
              <p className="text-brand-neutral-700">
                Understand the comprehensive examination requirements for Commercial Pilot License certification.
              </p>
              <span className="text-brand-primary-800 font-medium mt-4 inline-block hover:underline">
                Learn More →
              </span>
            </Link>
          </div>

          {/* General Information */}
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="text-base font-bold text-gray-900 mb-6">General Examination Information</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-3">Examination Authority</h3>
                <p className="text-gray-700">
                  All pilot license examinations are conducted by the Directorate General of Civil Aviation (DGCA), 
                  the regulatory body for civil aviation in India.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-brand-neutral-900 mb-3">Examination Format</h3>
                <ul className="list-disc list-inside space-y-2 text-brand-neutral-700">
                  <li>Multiple-choice questions (MCQ) format</li>
                  <li>Computer-based or paper-based examinations</li>
                  <li>Time-limited examinations</li>
                  <li>Minimum passing score as per DGCA regulations</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-brand-neutral-900 mb-3">Subjects Covered</h3>
                <p className="text-brand-neutral-700 mb-3">
                  Examinations typically cover the following subjects:
                </p>
                <ul className="list-disc list-inside space-y-2 text-brand-neutral-700">
                  <li>Aviation Regulations and Air Law</li>
                  <li>Air Navigation</li>
                  <li>Meteorology</li>
                  <li>Aircraft Technical Knowledge</li>
                  <li>Radio Telephony</li>
                  <li>Human Performance and Limitations</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-normal text-brand-neutral-900 mb-3">Preparation</h3>
                <p className="text-brand-neutral-700">
                  Vayu Vega Aviation Academy provides comprehensive ground school training, study materials, 
                  and mock tests to help you prepare for DGCA examinations. Our experienced instructors guide 
                  you through each subject to ensure thorough understanding.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-brand-neutral-700 to-brand-neutral-900 rounded-xl shadow-lg p-8 md:p-12 text-white text-center">
            <h2 className="text-base font-bold mb-4">Ready to Start Your Training?</h2>
            <p className="text-base mb-8">Contact us to learn more about our exam preparation programs</p>
            <Link
              to="/ContactUs"
              className="inline-block px-8 py-3 bg-white text-brand-neutral-900 font-normal rounded-lg hover:bg-brand-neutral-100 transition-colors shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ExamFormatRegulation
