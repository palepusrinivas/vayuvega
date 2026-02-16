import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const Redirect = ({ to, delay = 1000 }) => {
  const navigate = useNavigate()
  const location = useLocation()

  // Get redirect target from URL params if provided, otherwise use 'to' prop
  const searchParams = new URLSearchParams(location.search)
  const redirectTo = searchParams.get('to') || to || '/'

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(redirectTo, { replace: true })
    }, delay)

    return () => clearTimeout(timer)
  }, [navigate, redirectTo, delay])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-primary-600 via-brand-primary-700 to-brand-primary-800 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-brand-secondary-500/20 rounded-full blur-3xl"></div>

      <div className="text-center text-white relative z-10">
        <div className="mb-8">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent"></div>
        </div>
        <h2 className="text-2xl md:text-3xl font-normal mb-4">Redirecting...</h2>
        <p className="text-brand-primary-100">Please wait while we redirect you</p>
      </div>
    </div>
  )
}

export default Redirect

