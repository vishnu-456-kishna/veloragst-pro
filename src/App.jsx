import React, { useEffect, useState } from 'react'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import BusinessSetup from './components/BusinessSetup'
import CreateInvoice from './pages/CreateInvoice'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import Sidebar from './components/Sidebar'

// Add global mobile CSS optimizations
const globalMobileStyles = `
  /* Mobile-first responsive base styles */
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-text-size-adjust: 100%;
    -ms-text-size-adjust: 100%;
  }

  /* Touch-friendly interactions */
  button, input, textarea, select {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
  }

  /* Smooth scrolling for mobile */
  html {
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }

  /* Mobile viewport optimization */
  @viewport {
    width: device-width;
    initial-scale: 1.0;
    maximum-scale: 1.0;
    user-scalable: fixed;
  }

  /* iOS Safari specific fixes */
  @supports (-webkit-touch-callout: none) {
    input, textarea, select {
      font-size: 16px; /* Prevent zoom on focus */
    }
  }

  /* Responsive images */
  img {
    max-width: 100%;
    height: auto;
  }

  /* Focus states for accessibility */
  button:focus, input:focus, textarea:focus, select:focus {
    outline: 2px solid #10b981;
    outline-offset: 2px;
  }

  /* Mobile-first media queries */
  @media (max-width: 768px) {
    body {
      font-size: 14px;
    }
  }

  @media (max-width: 480px) {
    body {
      font-size: 13px;
    }
  }
`

// Inject global styles
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style')
  styleElement.textContent = globalMobileStyles
  document.head.appendChild(styleElement)
}

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [businessProfile, setBusinessProfile] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  useEffect(() => {
    // Load business profile from localStorage
    const savedProfile = localStorage.getItem('businessProfile')
    if (savedProfile) {
      setBusinessProfile(JSON.parse(savedProfile))
    }
  }, [])

  useEffect(() => {
    // Handle hash-based navigation for legal pages
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) // Remove the # symbol
      if (hash === 'privacy-policy') {
        setCurrentPage('privacy-policy')
      } else if (hash === 'terms-and-conditions') {
        setCurrentPage('terms-and-conditions')
      } else {
        setCurrentPage('landing')
      }
    }

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    // Check initial hash on page load
    handleHashChange()

    // Cleanup
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const updateBusinessProfile = (profile) => {
    setBusinessProfile(profile)
    localStorage.setItem('businessProfile', JSON.stringify(profile))
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    setSidebarOpen(false)

    // Handle hash navigation for legal pages
    if (page === 'landing') {
      window.location.hash = ''
    } else if (page === 'privacy-policy') {
      window.location.hash = '#privacy-policy'
    } else if (page === 'terms-and-conditions') {
      window.location.hash = '#terms-and-conditions'
    }
  }

  const renderPage = () => {
    try {
      switch(currentPage) {
        case 'landing':
          return <LandingPage onGetStarted={() => handlePageChange('dashboard')} />
        case 'dashboard':
          return (
            <Dashboard
              businessProfile={businessProfile}
              onBusinessSetup={() => handlePageChange('business-setup')}
              onCreateInvoice={() => handlePageChange('create-invoice')}
              currentPage={currentPage}
            />
          )
        case 'business-setup':
          return (
            <BusinessSetup
              businessProfile={businessProfile}
              onSave={(profile) => {
                updateBusinessProfile(profile)
                handlePageChange('dashboard')
              }}
              onCancel={() => handlePageChange('dashboard')}
            />
          )
        case 'create-invoice':
          return (
            <CreateInvoice
              onBack={() => handlePageChange('dashboard')}
              businessProfile={businessProfile}
            />
          )
        case 'privacy-policy':
          return (
            <PrivacyPolicy
              onBack={() => handlePageChange('landing')}
            />
          )
        case 'terms-and-conditions':
          return (
            <TermsAndConditions
              onBack={() => handlePageChange('landing')}
            />
          )
        case 'debug':
          return <Debug />
        default:
          return <LandingPage onGetStarted={() => handlePageChange('dashboard')} />
      }
    } catch (error) {
      console.error('Page render error:', error)
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#f0fdf4',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          padding: '20px'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
          <div style={{ fontSize: '20px', color: '#64748b', textAlign: 'center', marginBottom: '20px' }}>
            Something went wrong. Please refresh the page.
          </div>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 24px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Refresh Page
          </button>
        </div>
      )
    }
  }

  return (
    <div>
      {/* Show Sidebar only when not on landing page */}
      {currentPage !== 'landing' && (
        <Sidebar 
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          businessProfile={businessProfile}
        />
      )}
      {renderPage()}
    </div>
  )
}

export default App
