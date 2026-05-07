import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { extractFromImage } from '../services/geminiService'
import { storageService } from '../utils/storageService'

export default function BusinessSetup() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('manual')
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    business_name: '',
    owner_name: '',
    phone: '',
    email: '',
    business_type: 'shop',
    address: '',
    city: '',
    state: '',
    pincode: '',
    has_gst: false,
    gst_number: '',
    default_gst_rate: '18',
    upi_id: '',
    bank_name: '',
    account_number: '',
    ifsc_code: '',
    logo: '',
    signature: '',
    invoice_prefix: 'VLR',
    starting_number: '001',
    terms: '',
    notes: ''
  })

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry'
  ]

  const handleImageUpload = async (e, type) => {
    const file = e.target.files[0]
    if (!file) return

    setLoading(true)
    try {
      const base64 = await fileToBase64(file)
      
      if (type === 'business') {
        const extracted = await extractFromImage(base64, 'business')
        setFormData(prev => ({
          ...prev,
          ...extracted,
          has_gst: !!extracted.gst_number
        }))
        setActiveTab('manual')
      } else if (type === 'logo') {
        setFormData(prev => ({ ...prev, logo: base64 }))
      } else if (type === 'signature') {
        setFormData(prev => ({ ...prev, signature: base64 }))
      }
    } catch (error) {
      console.error('Error processing image:', error)
      alert('Failed to process image. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = error => reject(error)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Combine address fields for complete address
    const completeAddress = `${formData.address || ''}, ${formData.city || ''}, ${formData.state || ''} - ${formData.pincode || ''}`
    
    const profileData = {
      ...formData,
      address: completeAddress // Override with complete address
    }
    
    console.log('BusinessSetup - Saving profile data:', profileData)
    console.log('BusinessSetup - Address being saved:', completeAddress)
    
    // Force save without any validation
    try {
      storageService.saveProfile(profileData)
      console.log('BusinessSetup - Profile saved to localStorage successfully')
      
      // Verify save worked
      const verify = storageService.getProfile()
      console.log('BusinessSetup - Verification - Profile loaded:', verify)
      
      if (verify) {
        console.log('BusinessSetup - Navigating to dashboard')
        navigate('/dashboard')
      } else {
        console.error('BusinessSetup - Save verification failed')
        alert('Save failed! Try again.')
      }
    } catch (error) {
      console.error('BusinessSetup - Error saving profile:', error)
      alert('Error saving profile: ' + error.message)
    }
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">Setup Your Business Once ✨</h1>
          <p className="text-xl text-gray-600">Fill once → auto fills every invoice forever!</p>
          <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mt-4">
            <span className="mr-2">🔒</span>
            <span className="text-sm">Saved locally on your device</span>
          </div>
        </div>

        {/* Option Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div 
            className={`glass-card p-6 cursor-pointer transition-all ${activeTab === 'upload' ? 'ring-2 ring-purple-500' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-xl font-bold mb-2 text-purple-600">Upload Business Card or Screenshot</h3>
            <p className="text-gray-600">Click → show image upload box<br />Send to Gemini API → auto fill form</p>
          </div>
          <div 
            className={`glass-card p-6 cursor-pointer transition-all ${activeTab === 'manual' ? 'ring-2 ring-purple-500' : ''}`}
            onClick={() => setActiveTab('manual')}
          >
            <div className="text-4xl mb-4">✏️</div>
            <h3 className="text-xl font-bold mb-2 text-purple-600">Fill Manually</h3>
            <p className="text-gray-600">Click → show form directly<br />Enter all business details yourself</p>
          </div>
        </div>

        {/* Upload Section */}
        {activeTab === 'upload' && (
          <div className="glass-card p-8 mb-8">
            <h3 className="text-xl font-bold mb-4 text-center">Upload Business Card</h3>
            <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, 'business')}
                className="hidden"
                id="business-upload"
              />
              <label htmlFor="business-upload" className="cursor-pointer">
                <div className="text-4xl mb-4">📸</div>
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
              </label>
            </div>
          </div>
        )}

        {/* Manual Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Details */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Basic Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Name *</label>
                <input
                  type="text"
                  required
                  value={formData.business_name}
                  onChange={(e) => setFormData({...formData, business_name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Owner Name *</label>
                <input
                  type="text"
                  required
                  value={formData.owner_name}
                  onChange={(e) => setFormData({...formData, owner_name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                <select
                  value={formData.business_type}
                  onChange={(e) => setFormData({...formData, business_type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="shop">Shop</option>
                  <option value="freelancer">Freelancer</option>
                  <option value="agency">Agency</option>
                  <option value="tutor">Tutor</option>
                  <option value="mechanic">Mechanic</option>
                  <option value="salon">Salon</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Address</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1 *</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                <select
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({...formData, state: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select State</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Tax Details */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Tax Details</h3>
            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.has_gst}
                  onChange={(e) => setFormData({...formData, has_gst: e.target.checked})}
                  className="mr-2"
                />
                <span className="font-medium">I have GST Registration</span>
              </label>
            </div>
            {formData.has_gst && (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                  <input
                    type="text"
                    value={formData.gst_number}
                    onChange={(e) => setFormData({...formData, gst_number: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="29ABCDE1234F1ZV"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Default GST Rate</label>
                  <select
                    value={formData.default_gst_rate}
                    onChange={(e) => setFormData({...formData, default_gst_rate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="0">0%</option>
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18">18%</option>
                    <option value="28">28%</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Payment Details */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Payment Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID *</label>
                <input
                  type="text"
                  required
                  value={formData.upi_id}
                  onChange={(e) => setFormData({...formData, upi_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="name@okicici"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                <input
                  type="text"
                  value={formData.bank_name}
                  onChange={(e) => setFormData({...formData, bank_name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                <input
                  type="text"
                  value={formData.account_number}
                  onChange={(e) => setFormData({...formData, account_number: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code</label>
                <input
                  type="text"
                  value={formData.ifsc_code}
                  onChange={(e) => setFormData({...formData, ifsc_code: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Branding */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Branding</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'logo')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {formData.logo && (
                  <img src={`data:image/jpeg;base64,${formData.logo}`} alt="Logo" className="mt-2 h-20 object-contain" />
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Signature (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'signature')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {formData.signature && (
                  <img src={`data:image/jpeg;base64,${formData.signature}`} alt="Signature" className="mt-2 h-20 object-contain" />
                )}
              </div>
            </div>
          </div>

          {/* Invoice Settings */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Invoice Settings</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Prefix</label>
                <input
                  type="text"
                  value={formData.invoice_prefix}
                  onChange={(e) => setFormData({...formData, invoice_prefix: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Starting Number</label>
                <input
                  type="text"
                  value={formData.starting_number}
                  onChange={(e) => setFormData({...formData, starting_number: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Terms & Conditions</label>
                <textarea
                  value={formData.terms}
                  onChange={(e) => setFormData({...formData, terms: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows="3"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Default Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows="2"
                />
              </div>
            </div>
          </div>

          <button type="submit" className="w-full btn-gold text-lg py-4" disabled={loading}>
            {loading ? 'Processing...' : 'Save & Start Creating ⚡'}
          </button>
          
          {/* Emergency Save Button */}
          <button 
            type="button" 
            onClick={() => {
              console.log('EMERGENCY SAVE - formData:', formData)
              storageService.saveProfile(formData)
              console.log('EMERGENCY SAVE - Profile forced to localStorage')
              alert('EMERGENCY SAVE COMPLETED! Try Create Invoice now.')
            }}
            className="w-full mt-4 bg-red-600 text-white text-lg py-4"
          >
            🚨 EMERGENCY SAVE (Click if normal save fails)
          </button>
        </form>
      </div>
    </div>
  )
}
