import React, { useState } from 'react'

const Sidebar = ({ isOpen, onToggle, currentPage, onPageChange, businessProfile }) => {
  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: '📊',
      description: 'View overview and stats'
    },
    { 
      id: 'business-setup', 
      label: 'Business Setup', 
      icon: '⚙️',
      description: 'Manage your business details'
    },
    { 
      id: 'create-invoice', 
      label: 'Create Invoice', 
      icon: '🧾',
      description: 'Generate new GST invoice'
    }
  ]

  return (
    <>
      {/* Floating Amber Button */}
      <button
        onClick={onToggle}
        className="floating-amber-btn"
        style={{
          position: 'fixed',
          top: '20px',
          left: '20px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          color: 'white',
          border: '3px solid white',
          cursor: 'pointer',
          fontSize: '20px',
          boxShadow: '0 8px 25px rgba(245, 158, 11, 0.6)',
          transition: 'all 0.3s ease',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'scale(1.1)'
          e.target.style.boxShadow = '0 12px 35px rgba(245, 158, 11, 0.5)'
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'scale(1)'
          e.target.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.4)'
        }}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar */}
      <div
        className={`sidebar ${isOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          top: '0',
          left: isOpen ? '0' : '-320px',
          width: '300px',
          height: '100vh',
          background: 'white',
          boxShadow: '2px 0 25px rgba(0, 0, 0, 0.1)',
          transition: 'left 0.3s ease',
          zIndex: 1000,
          overflowY: 'auto'
        }}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b" style={{ borderBottom: '1px solid #e5e7eb' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark" style={{ fontFamily: 'Syne' }}>
              Velora GST
            </h2>
            <button
              onClick={onToggle}
              className="text-gray hover:text-dark transition-colors"
              style={{
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
          </div>
          {businessProfile && (
            <div className="mt-3">
              <div className="text-sm text-gray">Business</div>
              <div className="font-semibold text-dark">{businessProfile.businessName}</div>
            </div>
          )}
        </div>

        {/* Menu Items */}
        <div className="p-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id)
                onToggle()
              }}
              className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
              style={{
                width: '100%',
                padding: '16px',
                marginBottom: '8px',
                borderRadius: '12px',
                border: 'none',
                background: currentPage === item.id 
                  ? 'linear-gradient(135deg, #10b981, #059669)' 
                  : 'transparent',
                color: currentPage === item.id ? 'white' : '#374151',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
              onMouseOver={(e) => {
                if (currentPage !== item.id) {
                  e.target.style.background = '#f3f4f6'
                }
              }}
              onMouseOut={(e) => {
                if (currentPage !== item.id) {
                  e.target.style.background = 'transparent'
                }
              }}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-semibold" style={{ fontSize: '16px' }}>
                  {item.label}
                </div>
                <div className="text-sm opacity-80">
                  {item.description}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t" style={{ borderTop: '1px solid #e5e7eb' }}>
          <div className="text-center">
            <div className="text-sm text-gray mb-2">Powered by</div>
            <div className="font-bold text-emerald">Velora GST</div>
            <div className="text-xs text-gray mt-1">Professional Invoicing</div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onToggle}
          style={{
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            bottom: '0',
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999
          }}
        />
      )}
    </>
  )
}

export default Sidebar
