import React, { useState, useEffect } from 'react'

const BusinessSetup = ({ businessProfile, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    gstin: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    email: '',
    phone: '',
    website: '',
    upiId: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    defaultGstRate: 18
  })

  useEffect(() => {
    if (businessProfile) {
      setFormData(businessProfile)
    }
  }, [businessProfile])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f0fdf4',
      backgroundImage: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
      backgroundAttachment: 'fixed',
      padding: '20px 16px'
    }}>
      {/* Welcome Header */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
        padding: '20px',
        marginBottom: '24px'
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
            Business Setup
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#64748b',
            marginBottom: '16px',
            lineHeight: '1.4'
          }}>
            Fill your business details once. These will be automatically used in all your invoices.
          </p>
          <div style={{
            display: 'inline-block',
            backgroundColor: '#fef3c7',
            padding: '12px 24px',
            borderRadius: '9999px'
          }}>
            <span style={{
              color: '#d97706',
              fontWeight: '600'
            }}>⚡ Complete Setup</span>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            {/* Business Name - Full Width (needs more space) */}
            <div>
              <label className="block text-gray text-lg font-semibold mb-4">Business Name *</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                placeholder="Enter your business name"
                style={{ fontSize: '18px' }}
              />
            </div>

            {/* GSTIN & Website - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">GSTIN *</label>
                <input
                  type="text"
                  name="gstin"
                  value={formData.gstin}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  placeholder="29ABCDE1234F1ZV"
                  maxLength={15}
                  style={{ fontSize: '18px' }}
                />
              </div>
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">Website</label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  placeholder="https://www.yourbusiness.com"
                  style={{ fontSize: '18px' }}
                />
              </div>
            </div>

            {/* Address - Full Width (needs more space) */}
            <div>
              <label className="block text-gray text-lg font-semibold mb-4">Business Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                placeholder="Enter your street address"
                style={{ fontSize: '18px' }}
              />
            </div>

            {/* City & State - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  placeholder="Bangalore"
                  style={{ fontSize: '18px' }}
                />
              </div>
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">State *</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  style={{ fontSize: '18px' }}
                >
                  <option value="">Select your state</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Haryana">Haryana</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="Chhattisgarh">Chhattisgarh</option>
                  <option value="Assam">Assam</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Goa">Goa</option>
                  <option value="Jammu & Kashmir">Jammu & Kashmir</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Tripura">Tripura</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Ladakh">Ladakh</option>
                </select>
              </div>
            </div>

            {/* Pincode & Default GST Rate - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  placeholder="560001"
                  maxLength={6}
                  style={{ fontSize: '18px' }}
                />
              </div>
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">Default GST Rate *</label>
                <select
                  name="defaultGstRate"
                  value={formData.defaultGstRate}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  style={{ fontSize: '18px' }}
                >
                  <option value={0}>0% (Exempted)</option>
                  <option value={5}>5%</option>
                  <option value={12}>12%</option>
                  <option value={18}>18%</option>
                  <option value={28}>28%</option>
                </select>
              </div>
            </div>

            {/* Email & Phone - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  placeholder="business@yourcompany.com"
                  style={{ fontSize: '18px' }}
                />
              </div>
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all"
                  placeholder="+91 98765 43210"
                  style={{ fontSize: '18px' }}
                />
              </div>
            </div>

            {/* Bank Details Section */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-dark mb-6 text-center">🏦 Bank & Payment Details</h3>
              
              {/* Bank Name & Account Holder - Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray text-lg font-semibold mb-4">Bank Name</label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all bg-white"
                    placeholder="State Bank of India"
                    style={{ fontSize: '18px' }}
                  />
                </div>
                <div>
                  <label className="block text-gray text-lg font-semibold mb-4">Account Holder Name</label>
                  <input
                    type="text"
                    name="accountHolderName"
                    value={formData.accountHolderName}
                    onChange={handleChange}
                    className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all bg-white"
                    placeholder="Your Business Name"
                    style={{ fontSize: '18px' }}
                  />
                </div>
              </div>

              {/* Account Number & IFSC Code - Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray text-lg font-semibold mb-4">Account Number</label>
                  <input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all bg-white"
                    placeholder="1234567890123456"
                    style={{ fontSize: '18px' }}
                  />
                </div>
                <div>
                  <label className="block text-gray text-lg font-semibold mb-4">IFSC Code</label>
                  <input
                    type="text"
                    name="ifscCode"
                    value={formData.ifscCode}
                    onChange={handleChange}
                    className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all bg-white"
                    placeholder="SBIN0001234"
                    maxLength={11}
                    style={{ fontSize: '18px', textTransform: 'uppercase' }}
                  />
                </div>
              </div>

              {/* UPI ID - Full Width (Last in payment section) */}
              <div>
                <label className="block text-gray text-lg font-semibold mb-4">💳 UPI ID</label>
                <input
                  type="text"
                  name="upiId"
                  value={formData.upiId}
                  onChange={handleChange}
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald focus:border-emerald transition-all bg-white"
                  placeholder="businessname@upi"
                  style={{ fontSize: '18px' }}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-6 justify-center mt-12">
            <button
              type="button"
              onClick={onCancel}
              className="px-8 py-4 text-lg border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-semibold"
              style={{ fontSize: '18px', minWidth: '150px' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-4 text-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold shadow-lg"
              style={{ fontSize: '18px', minWidth: '200px' }}
            >
              {businessProfile ? 'Update Profile' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BusinessSetup
