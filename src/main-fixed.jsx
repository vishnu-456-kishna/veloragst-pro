import React from 'react'
import ReactDOM from 'react-dom/client'

// Simple test component
const TestApp = () => {
  return (
    <div style={{
      padding: '40px',
      textAlign: 'center',
      minHeight: '100vh',
      backgroundColor: '#f0fdf4',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        color: '#0f172a',
        fontSize: '48px',
        marginBottom: '20px'
      }}>
        Velora GST
      </h1>
      <p style={{
        color: '#10b981',
        fontSize: '24px',
        marginBottom: '20px'
      }}>
        Unlimited Free Invoices
      </p>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        margin: '0 auto'
      }}>
        <p style={{ color: '#64748b', margin: '10px 0' }}>
          ✅ React is working
        </p>
        <p style={{ color: '#64748b', margin: '10px 0' }}>
          ✅ No white screen
        </p>
        <p style={{ color: '#64748b', margin: '10px 0' }}>
          ✅ App is loading
        </p>
      </div>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<TestApp />)
