import React, { useState, useEffect } from 'react'

const Dashboard = ({ businessProfile, onBusinessSetup, onCreateInvoice, currentPage }) => {
  const [stats, setStats] = useState({
    totalInvoices: 0,
    thisMonthInvoices: 0,
    recentInvoices: []
  })
  const [isLoading, setIsLoading] = useState(false)

  // Auto-update stats every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      updateStats()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const updateStats = () => {
    setIsLoading(true)

    // Load stats from localStorage
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]')

    // Calculate this month's invoices
    const thisMonth = new Date().getMonth()
    const thisYear = new Date().getFullYear()
    const thisMonthInvoices = invoices.filter(inv => {
      const invDate = new Date(inv.date)
      return invDate.getMonth() === thisMonth && invDate.getFullYear() === thisYear
    })

    setStats({
      totalInvoices: invoices.length,
      thisMonthInvoices: thisMonthInvoices.length,
      recentInvoices: invoices.slice(-5).reverse()
    })

    // Small delay to prevent flickering
    setTimeout(() => setIsLoading(false), 100)
  }

  const clearAllInvoices = () => {
    if (window.confirm('Are you sure you want to delete ALL generated invoices? This will only remove invoices, not your business setup.')) {
      // Only remove invoices, keep business profile and other data
      localStorage.removeItem('invoices')
      updateStats()
      alert('All generated invoices have been deleted successfully! Your business setup is preserved.')
    }
  }

  useEffect(() => {
    updateStats()
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f0fdf4',
      backgroundImage: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
      padding: '12px 8px',
      overflowX: 'hidden'
    }}>
      {/* Main Content */}
      <div style={{ paddingTop: '20px' }}>
        {/* Velora GST Title */}
        <div style={{
          textAlign: 'center',
          marginBottom: '24px'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#0f172a',
            fontFamily: 'Syne, sans-serif',
            marginBottom: '12px',
            lineHeight: '1.2'
          }}>
            Velora GST
          </h1>
        </div>

        {/* Welcome Header */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
          padding: '20px',
          marginBottom: '24px',
          opacity: isLoading ? 0.8 : 1,
          transition: 'opacity 0.3s ease'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#0f172a',
              fontFamily: 'Syne, sans-serif',
              marginBottom: '12px',
              lineHeight: '1.3'
            }}>
              {currentPage === 'dashboard' ? 'Dashboard' : currentPage === 'business-setup' ? 'Business Setup' : 'Create Invoice'}
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#64748b',
              marginBottom: '16px',
              lineHeight: '1.4'
            }}>
              {businessProfile
                ? `Manage invoices for ${businessProfile.businessName}`
                : 'Complete your business setup to start creating invoices'
              }
            </p>
            {businessProfile && (
              <div style={{
                display: 'inline-block',
                backgroundColor: '#d1fae5',
                padding: '12px 24px',
                borderRadius: '9999px'
              }}>
                <span style={{
                  color: '#059669',
                  fontWeight: '600'
                }}>✓ Business Ready</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '36px',
              marginBottom: '12px'
            }}>🧾</div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#0f172a',
              marginBottom: '12px',
              lineHeight: '1.3'
            }}>Create New Invoice</h3>
            <p style={{
              fontSize: '14px',
              color: '#64748b',
              marginBottom: '20px',
              lineHeight: '1.4'
            }}>
              Generate professional GST invoices in seconds with automatic calculations
            </p>
            <button
              onClick={onCreateInvoice}
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                padding: '14px 24px',
                borderRadius: '10px',
                border: 'none',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                transition: 'transform 0.2s',
                width: '100%'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              + Create Invoice
            </button>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '36px',
              marginBottom: '12px'
            }}>⚙️</div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#0f172a',
              marginBottom: '12px',
              lineHeight: '1.3'
            }}>Business Setup</h3>
            <p style={{
              fontSize: '14px',
              color: '#64748b',
              marginBottom: '20px',
              lineHeight: '1.4'
            }}>
              {businessProfile
                ? `Update ${businessProfile.businessName} details`
                : 'Setup your business information for professional invoices'
              }
            </p>
            <button
              onClick={onBusinessSetup}
              style={{
                background: businessProfile
                  ? 'linear-gradient(135deg, #6b7280, #4b5563)'
                  : 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: 'white',
                padding: '14px 24px',
                borderRadius: '10px',
                border: 'none',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)',
                transition: 'transform 0.2s',
                width: '100%'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              {businessProfile ? '✓ Edit Profile' : '⚡ Setup Profile'}
            </button>
          </div>
        </div>


        {/* Quick Tips */}
        <div style={{
          background: 'linear-gradient(to right, #dbeafe, #e0e7ff)',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#0f172a',
            marginBottom: '16px'
          }}>💡 Quick Tips</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '16px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              <span style={{
                fontSize: '24px'
              }}>✓</span>
              <div>
                <div style={{
                  fontWeight: '600',
                  color: '#0f172a'
                }}>Setup Business Profile</div>
                <div style={{
                  color: '#64748b'
                }}>Fill your details once for auto-fill in all invoices</div>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              <span style={{
                fontSize: '24px'
              }}>✓</span>
              <div>
                <div style={{
                  fontWeight: '600',
                  color: '#0f172a'
                }}>GST Calculations</div>
                <div style={{
                  color: '#64748b'
                }}>Automatic CGST/SGST based on customer state</div>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              <span style={{
                fontSize: '24px'
              }}>✓</span>
              <div>
                <div style={{
                  fontWeight: '600',
                  color: '#0f172a'
                }}>Share Instantly</div>
                <div style={{
                  color: '#64748b'
                }}>Download PDF or share via WhatsApp</div>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              <span style={{
                fontSize: '24px'
              }}>✓</span>
              <div>
                <div style={{
                  fontWeight: '600',
                  color: '#0f172a'
                }}>100% Private</div>
                <div style={{
                  color: '#64748b'
                }}>All data stored locally on your device</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
