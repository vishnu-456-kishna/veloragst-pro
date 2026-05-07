import React from 'react'

const Debug = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1 style={{ color: '#10b981', fontSize: '48px' }}>Debug Test</h1>
      <p style={{ fontSize: '24px', color: '#374151' }}>If you can see this, React is working!</p>
      <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '20px' }}>
        <p>✅ App is loading correctly</p>
        <p>✅ Components are working</p>
        <p>✅ CSS is applied</p>
      </div>
    </div>
  )
}

export default Debug
