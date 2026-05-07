import React from 'react'

const TermsAndConditions = ({ onBack }) => {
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
          Terms and Conditions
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
            1. Acceptance of Terms
          </h2>
          <p style={{ marginBottom: '20px' }}>
            By using Velora GST, you agree to these Terms and Conditions. If you do not agree to these terms, 
            please do not use our application.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            2. Description of Service
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Velora GST is a free, offline GST invoice generation application that allows users to:
          </p>
          <ul style={{ marginBottom: '20px', paddingLeft: '20px' }}>
            <li>Create professional GST invoices</li>
            <li>Calculate CGST, SGST, and IGST automatically</li>
            <li>Generate PDF invoices for download</li>
            <li>Share invoices via WhatsApp or other platforms</li>
            <li>Store business profiles locally</li>
          </ul>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            3. User Responsibilities
          </h2>
          <p style={{ marginBottom: '20px' }}>
            As a user of Velora GST, you are responsible for:
          </p>
          <ul style={{ marginBottom: '20px', paddingLeft: '20px' }}>
            <li>Providing accurate business and client information</li>
            <li>Ensuring GST calculations comply with applicable tax laws</li>
            <li>Maintaining the security of your device and data</li>
            <li>Using the application for legitimate business purposes only</li>
          </ul>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            4. Accuracy of Information
          </h2>
          <p style={{ marginBottom: '20px' }}>
            While Velora GST provides automatic GST calculations, users are solely responsible for the 
            accuracy of all information entered into invoices, including business details, client information, 
            and tax calculations. We recommend consulting with a tax professional for complex tax situations.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            5. Intellectual Property
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Velora GST and its original content, features, and functionality are and will remain the exclusive 
            property of Velora. You may not modify, copy, distribute, transmit, display, perform, reproduce, 
            publish, license, create derivative works from, transfer, or sell any information obtained from 
            the application.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            6. Disclaimer of Warranties
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Velora GST is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, expressed 
            or implied, and hereby disclaim all other warranties including, without limitation, implied warranties 
            of merchantability, fitness for a particular purpose, or non-infringement.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            7. Limitation of Liability
          </h2>
          <p style={{ marginBottom: '20px' }}>
            In no event shall Velora, our directors, employees, partners, agents, suppliers, or affiliates be 
            liable for any indirect, incidental, special, consequential, or punitive damages, including without 
            limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your 
            use of the application.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            8. Termination
          </h2>
          <p style={{ marginBottom: '20px' }}>
            We may terminate or suspend your access immediately, without prior notice or liability, for any 
            reason whatsoever, including without limitation if you breach the Terms.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            9. Governing Law
          </h2>
          <p style={{ marginBottom: '20px' }}>
            These Terms shall be interpreted and governed by the laws of the country in which Velora operates, 
            without regard to its conflict of law provisions.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            10. Changes to Terms
          </h2>
          <p style={{ marginBottom: '20px' }}>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
            If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.
          </p>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginTop: '30px', marginBottom: '15px' }}>
            11. Contact Information
          </h2>
          <p style={{ marginBottom: '10px' }}>
            If you have any questions about these Terms and Conditions, please contact us at:
          </p>
          <p style={{ marginBottom: '20px' }}>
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

export default TermsAndConditions
