import React from 'react'

const PrivacyPolicy = ({ onBack }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        padding: '40px'
      }}>
        <button
          onClick={onBack}
          style={{
            marginBottom: '20px',
            padding: '8px 16px',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            background: 'white',
            color: '#64748b',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          ← Back
        </button>

        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#1e293b',
          marginBottom: '20px'
        }}>
          Privacy Policy
        </h1>

        <p style={{
          fontSize: '14px',
          color: '#64748b',
          marginBottom: '30px',
          lineHeight: '1.6'
        }}>
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div style={{ fontSize: '16px', lineHeight: '1.8', color: '#334155' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            1. Information We Collect
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Velora GST is a completely offline application that operates entirely within your browser. 
            We do not collect, store, or transmit any personal data to external servers. All your business 
            information, invoices, and client data remain on your device.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            2. Local Storage
          </h2>
          <p style={{ marginBottom: '20px' }}>
            The application uses browser's local storage to save your business profile and invoice data locally. 
            This data is stored only on your device and is not accessible to us or any third parties.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            3. No Data Sharing
          </h2>
          <p style={{ marginBottom: '20px' }}>
            We do not share, sell, or rent your personal information to third parties. Since the application 
            works offline, there is no data transmission to external services.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            4. Cookies and Tracking
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Velora GST does not use cookies or any tracking technologies. The application runs entirely 
            in your browser without any external dependencies.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            5. Data Security
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Your data is as secure as your device. We recommend keeping your device secure with passwords 
            and regular backups to protect your business information.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            6. Children's Privacy
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Velora GST is not intended for use by children under 13. We do not knowingly collect any 
            personal information from children.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            7. Changes to This Policy
          </h2>
          <p style={{ marginBottom: '20px' }}>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            8. Contact Us
          </h2>
          <p style={{ marginBottom: '20px' }}>
            If you have any questions about this Privacy Policy, please contact us through our 
            website or application interface.
          </p>

          <h2 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#0f172a',
            marginTop: '40px',
            marginBottom: '15px'
          }}>
            Contact Information
          </h2>
          <p style={{
            fontSize: '16px',
            lineHeight: '1.6',
            color: '#64748b',
            marginBottom: '10px'
          }}>
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p style={{
            fontSize: '16px',
            lineHeight: '1.6',
            color: '#64748b'
          }}>
            <strong>Email:</strong> <a
              href="mailto:veloraai123@gmail.com"
              style={{
                color: '#10b981',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.textDecoration = 'underline'
              }}
              onMouseOut={(e) => {
                e.target.style.textDecoration = 'none'
              }}
            >
              veloraai123@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy

