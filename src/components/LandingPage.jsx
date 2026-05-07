import React, { useState } from 'react'



const LandingPage = ({ onGetStarted }) => {

  const [activeSection, setActiveSection] = useState('how-it-works')
  const [isDarkMode, setIsDarkMode] = useState(false)

  const navigateToPage = (page) => {
    window.location.hash = page
    // Trigger page change through hash change
    const event = new HashChangeEvent('hashchange')
    window.dispatchEvent(event)
  }

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (

    <div style={{

      padding: '20px',

      textAlign: 'center',

      minHeight: '100vh',

      background: isDarkMode 
        ? 'linear-gradient(135deg, #1e293b, #0f172a)' 
        : 'linear-gradient(135deg, #f8fafc, #e2e8f0)',

      backgroundAttachment: 'fixed',

      color: isDarkMode ? '#f1f5f9' : '#0f172a',

      transition: 'all 0.3s ease',

      position: 'relative'

    }}>

      {/* Theme Toggle */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        zIndex: 100
      }}>
        <button
          onClick={toggleDarkMode}
          style={{
            width: '60px',
            height: '30px',
            borderRadius: '15px',
            background: isDarkMode 
              ? 'linear-gradient(135deg, #475569, #334155)' 
              : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
            border: '2px solid ' + (isDarkMode ? '#64748b' : '#f59e0b'),
            cursor: 'pointer',
            position: 'relative',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
            transform: 'translateZ(0)',
            backdropFilter: 'blur(10px)'
          }}
        onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.1)'
            e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)'
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)'
            e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)'
          }}
        >
          <div style={{
            position: 'absolute',
            top: '3px',
            left: isDarkMode ? '32px' : '3px',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'white',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
          }}>
            {isDarkMode ? '🌙' : '☀️'}
          </div>
        </button>
      </div>

      <style>{`
        @keyframes glow {
          from {
            filter: brightness(1);
          }
          to {
            filter: brightness(1.3);
          }
        }

        .mobile-scrollable-benefits {
          /* Mobile: horizontal scroll only */
          overflow-x: auto !important;
          overflow-y: hidden !important;
          max-height: none !important;
        }

        /* Desktop: no scrolling, show all content */
        @media (min-width: 768px) {
          .mobile-scrollable-benefits {
            overflow-x: visible !important;
            overflow-y: visible !important;
            max-height: none !important;
          }
        }

        /* Mobile specific styling */
        @media (max-width: 767px) {
          .mobile-scrollable-benefits {
            -webkit-overflow-scrolling: touch;
            scrollbar-width: thin;
          }
        }
      `}</style>

      {/* Simple Navigation */}
      <div style={{
        marginBottom: '40px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => scrollToSection('how-it-works')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0',
              background: isDarkMode ? '#1e293b' : 'white',
              color: isDarkMode ? '#cbd5e1' : '#64748b',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '14px'
            }}
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection('benefits')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0',
              background: isDarkMode ? '#1e293b' : 'white',
              color: isDarkMode ? '#cbd5e1' : '#64748b',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '14px'
            }}
          >
            Benefits
          </button>
        </div>
      </div>

      {/* Hero Section */}

      <div style={{ paddingTop: '20px', maxWidth: '1200px', margin: '0 auto' }}>

        <h1 style={{

          color: isDarkMode ? '#f1f5f9' : '#1e293b',

          fontSize: 'clamp(32px, 8vw, 56px)',

          fontWeight: '800',

          marginBottom: '24px',

          fontFamily: 'Georgia, serif',

          lineHeight: '1.2'

        }}>

          Velora - Professional GST Invoices

          <span style={{ color: '#3b82f6' }}> Without Limits</span>

        </h1>

        <p style={{

          color: isDarkMode ? '#cbd5e1' : '#475569',

          fontSize: 'clamp(18px, 4vw, 22px)',

          fontWeight: '500',

          marginBottom: '48px',

          lineHeight: '1.6'

        }}>

          Create unlimited professional GST invoices in seconds. No registration, no daily limits, completely free forever.

        </p>

        <button

          onClick={onGetStarted}

          style={{

            background: 'linear-gradient(to right, #10b981, #059669)',

            color: 'white',

            padding: '16px 32px',

            borderRadius: '16px',

            fontWeight: '700',

            border: 'none',

            cursor: 'pointer',

            fontSize: 'clamp(16px, 4vw, 20px)',

            minWidth: 'clamp(150px, 40vw, 250px)',

            boxShadow: isDarkMode 

              ? '0 10px 25px rgba(16, 185, 129, 0.4)' 

              : '0 10px 25px rgba(16, 185, 129, 0.3)',

            transition: 'all 0.3s ease'

          }}

          onMouseOver={(e) => {

            e.target.style.transform = 'translateY(-2px)'

            e.target.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.4)'

          }}

          onMouseOut={(e) => {

            e.target.style.transform = 'translateY(0)'

            e.target.style.boxShadow = isDarkMode 

              ? '0 10px 25px rgba(16, 185, 129, 0.4)' 

              : '0 10px 25px rgba(16, 185, 129, 0.3)'

          }}

        >

          🚀 Get Started Now →

        </button>

      </div>

{/* How It Works */}
      <div id="how-it-works" style={{
        margin: '60px auto',
        maxWidth: '1000px'
      }}>
        <h2 style={{ 
          fontSize: 'clamp(20px, 5vw, 28px)', 
          fontWeight: 'bold', 
          color: isDarkMode ? '#f1f5f9' : '#0f172a', 
          marginBottom: '40px' 
        }}>
          How It Works
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '24px',
              marginBottom: '15px',
              color: '#10b981'
            }}>1</div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: 'bold', 
              color: isDarkMode ? '#f1f5f9' : '#0f172a', 
              marginBottom: '12px' 
            }}>Setup Business</h3>
            <p style={{ 
              fontSize: '14px', 
              color: isDarkMode ? '#cbd5e1' : '#64748b' 
            }}>Complete your business profile in just 2 minutes</p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '24px',
              marginBottom: '15px',
              color: '#f59e0b'
            }}>2</div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: 'bold', 
              color: isDarkMode ? '#f1f5f9' : '#0f172a', 
              marginBottom: '12px' 
            }}>Create Invoice</h3>
            <p style={{ 
              fontSize: '14px', 
              color: isDarkMode ? '#cbd5e1' : '#64748b' 
            }}>Generate professional GST invoice in under 60 seconds</p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '24px',
              marginBottom: '15px',
              color: '#8b5cf6'
            }}>3</div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: 'bold', 
              color: isDarkMode ? '#f1f5f9' : '#0f172a', 
              marginBottom: '12px' 
            }}>Share & Download</h3>
            <p style={{ 
              fontSize: '14px', 
              color: isDarkMode ? '#cbd5e1' : '#64748b' 
            }}>Download PDF or share instantly via WhatsApp</p>
          </div>
        </div>
      </div>

      
      {/* Benefits Comparison */}
      <div id="benefits" style={{
        margin: '60px auto',
        maxWidth: '1200px'
      }}>
        <h2 style={{ 
          fontSize: 'clamp(24px, 6vw, 32px)', 
          fontWeight: 'bold', 
          color: isDarkMode ? '#f1f5f9' : '#0f172a', 
          marginBottom: '40px', 
          textAlign: 'center' 
        }}>
          Velora Benefits (Not Available Elsewhere)
        </h2>
        
        <div style={{
          background: isDarkMode ? '#1e293b' : 'white',
          borderRadius: '16px',
          boxShadow: isDarkMode 
            ? '0 4px 6px rgba(0, 0, 0, 0.3)' 
            : '0 4px 6px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden'
        }}
        className="mobile-scrollable-benefits"
        onTouchStart={(e) => {
          e.stopPropagation();
        }}
        onTouchMove={(e) => {
          e.stopPropagation();
        }}
        >
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 'clamp(14px, 3vw, 16px)'
          }}>
            <thead>
              <tr style={{ 
                background: isDarkMode ? '#334155' : '#f8fafc' 
              }}>
                <th style={{ 
                  padding: '20px', 
                  textAlign: 'left', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a', 
                  borderBottom: isDarkMode ? '2px solid #475569' : '2px solid #e2e8f0' 
                }}>Feature</th>
                <th style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a', 
                  borderBottom: isDarkMode ? '2px solid #475569' : '2px solid #e2e8f0' 
                }}>Other Platforms</th>
                <th style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a', 
                  borderBottom: isDarkMode ? '2px solid #475569' : '2px solid #e2e8f0', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}>This Platform</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>One-Time Business Setup</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Required every time</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> Setup once, use forever</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Instant Generate Image of Invoice</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Save & refresh required</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> Instant image generation</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Real-Time Editing</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Manual updates only</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> Live preview as you edit</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Copyable UPI Payments</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Manual copy required</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> Click to copy UPI ID instantly</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Share Instantly with Anyone</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Download & email only</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> WhatsApp & PDF share</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Your Branding on Each Invoice</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> No branding</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> Your business name</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{
                  padding: '20px',
                  fontWeight: 'bold',
                  color: isDarkMode ? '#f1f5f9' : '#0f172a'
                }}>Works on Slow Networks</td>
                <td style={{
                  padding: '20px',
                  textAlign: 'center',
                  color: isDarkMode ? '#94a3b8' : '#64748b'
                }}> Requires stable internet</td>
                <td style={{
                  padding: '20px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  color: '#10b981',
                  background: isDarkMode ? '#064e3b' : '#f0fdf4'
                }}> Works after first browser load</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{
                  padding: '20px',
                  fontWeight: 'bold',
                  color: isDarkMode ? '#f1f5f9' : '#0f172a'
                }}>Mobile Friendly</td>
                <td style={{
                  padding: '20px',
                  textAlign: 'center',
                  color: isDarkMode ? '#94a3b8' : '#64748b'
                }}> Desktop only</td>
                <td style={{
                  padding: '20px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  color: '#10b981',
                  background: isDarkMode ? '#064e3b' : '#f0fdf4'
                }}> Responsive on all devices</td>
              </tr>
              <tr style={{ borderBottom: isDarkMode ? '1px solid #475569' : '1px solid #e2e8f0' }}>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Automatic GST Calculation</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Manual calculation</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> CGST/SGST/IGST auto-calculated</td>
              </tr>
              <tr>
                <td style={{ 
                  padding: '20px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#f1f5f9' : '#0f172a' 
                }}>Free and Limitless</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  color: isDarkMode ? '#94a3b8' : '#64748b' 
                }}> Daily limits & fees</td>
                <td style={{ 
                  padding: '20px', 
                  textAlign: 'center', 
                  fontWeight: 'bold', 
                  color: '#10b981', 
                  background: isDarkMode ? '#064e3b' : '#f0fdf4' 
                }}> Free and limitless</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{
        background: 'linear-gradient(to right, #10b981, #059669)',
        padding: '60px 20px',
        borderRadius: '16px',
        margin: '40px auto',
        maxWidth: '800px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{ 
          fontSize: 'clamp(24px, 6vw, 32px)', 
          fontWeight: 'bold', 
          marginBottom: '20px' 
        }}>
          Get Started Today
        </h2>
        <p style={{ 
          fontSize: 'clamp(16px, 4vw, 20px)', 
          marginBottom: '30px', 
          opacity: 0.9 
        }}>
          Ready to create professional GST invoices?
        </p>
        <button
          onClick={onGetStarted}
          style={{
            background: 'white',
            color: '#10b981',
            padding: '12px 20px',
            borderRadius: '16px',
            fontWeight: '700',
            border: 'none',
            cursor: 'pointer',
            fontSize: 'clamp(16px, 4vw, 20px)',
            minWidth: 'clamp(150px, 40vw, 250px)',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
          }}
        >
          Get Started Now →
        </button>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '60px',
        padding: '40px 20px',
        textAlign: 'center',
        fontSize: '14px',
        color: isDarkMode ? '#94a3b8' : '#94a3b8',
        position: 'relative'
      }}>
        <div>
          © 2026 Velora GST. All rights reserved. Made with ❤️ in India
        </div>
        <div style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          gap: '15px',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => navigateToPage('privacy-policy')}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: 'none',
              background: 'transparent',
              color: isDarkMode ? '#cbd5e1' : '#64748b',
              cursor: 'pointer',
              fontSize: '12px',
              textDecoration: 'underline',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#10b981'
            }}
            onMouseOut={(e) => {
              e.target.style.color = isDarkMode ? '#cbd5e1' : '#64748b'
            }}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => navigateToPage('terms-and-conditions')}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: 'none',
              background: 'transparent',
              color: isDarkMode ? '#cbd5e1' : '#64748b',
              cursor: 'pointer',
              fontSize: '12px',
              textDecoration: 'underline',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#10b981'
            }}
            onMouseOut={(e) => {
              e.target.style.color = isDarkMode ? '#cbd5e1' : '#64748b'
            }}
          >
            Terms & Conditions
          </button>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
