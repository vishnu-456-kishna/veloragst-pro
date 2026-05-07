import React, { useState, useEffect } from 'react'
import { storageService } from '../utils/storageService'

// Cache refresh: 2025-05-03-08-10

export default function CreateInvoice({ onBack }) {
  const [profile, setProfile] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [dailyCount, setDailyCount] = useState(0)
  
  // Business details (from one-time setup)
  const [businessDetails, setBusinessDetails] = useState({
    businessName: '',
    address: '',
    phone: '',
    email: '',
    gstNumber: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    upiId: ''
  })
  
  // Client details
  const [clientDetails, setClientDetails] = useState({
    name: '',
    address: '',
    state: '',
    gstNumber: ''
  })
  
  // Item details
  const [itemDetails, setItemDetails] = useState({
    description: '',
    quantity: '',
    hsnCode: '',
    rate: '',
    gstPercent: 18,
    sameState: true
  })
  
  const [showPreview, setShowPreview] = useState(false)
  const [invoiceImage, setInvoiceImage] = useState(null)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)

  useEffect(() => {
    const savedProfile = storageService.getProfile()
    setProfile(savedProfile)
    setDailyCount(storageService.getDailyCount())
    
    // Auto-fill business details from one-time setup
    if (savedProfile) {
      setBusinessDetails({
        businessName: savedProfile.businessName || '',
        address: savedProfile.address || '',
        phone: savedProfile.phone || '',
        email: savedProfile.email || '',
        gstNumber: savedProfile.gstNumber || '',
        bankName: savedProfile.bankName || '',
        accountNumber: savedProfile.accountNumber || '',
        ifscCode: savedProfile.ifscCode || '',
        upiId: savedProfile.upiId || ''
      })
    }
  }, [])

  // Calculate GST based on same/different state selection
  const calculateGST = () => {
    const quantity = itemDetails.quantity === '' ? 0 : parseFloat(itemDetails.quantity) || 0
    const rate = itemDetails.rate === '' ? 0 : parseFloat(itemDetails.rate) || 0
    const amount = quantity * rate
    let cgst = 0, sgst = 0, igst = 0
    
    // Use manual same/different state selection
    if (itemDetails.sameState) {
      // Same state - CGST + SGST (split equally with perfect accuracy)
      cgst = (amount * itemDetails.gstPercent / 100) / 2
      sgst = (amount * itemDetails.gstPercent / 100) / 2
    } else {
      // Different state - IGST
      igst = amount * itemDetails.gstPercent / 100
    }
    
    const subtotal = amount
    const total = subtotal + cgst + sgst + igst
    
    return {
      subtotal,
      cgst,
      sgst,
      igst,
      total
    }
  }

  const generateInvoiceImage = async () => {
    setIsGeneratingImage(true)
    
    try {
      const gst = calculateGST()
      
      // Create a canvas element
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      
      // Set canvas size
      canvas.width = 800
      canvas.height = 600
      
      // White background
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Set font styles
      ctx.fillStyle = '#333'
      ctx.font = 'bold 24px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('TAX INVOICE', canvas.width / 2, 50)
      
      // Business details
      ctx.font = '14px Arial'
      ctx.textAlign = 'left'
      ctx.fillStyle = '#333'
      ctx.fillText('From:', 50, 100)
      ctx.font = 'bold 16px Arial'
      ctx.fillText(businessDetails.businessName, 50, 120)
      ctx.font = '12px Arial'
      ctx.fillText(businessDetails.address, 50, 140)
      ctx.fillText(`Phone: ${businessDetails.phone}`, 50, 155)
      ctx.fillText(`GSTIN: ${businessDetails.gstNumber}`, 50, 170)
      
      // Client details
      ctx.font = '14px Arial'
      ctx.fillText('To:', 450, 100)
      ctx.font = 'bold 16px Arial'
      ctx.fillText(clientDetails.name, 450, 120)
      ctx.font = '12px Arial'
      ctx.fillText(clientDetails.address, 450, 140)
      ctx.fillText(`State: ${clientDetails.state}`, 450, 155)
      ctx.fillText(`GSTIN: ${clientDetails.gstNumber}`, 450, 170)
      
      // Invoice details
      ctx.font = '12px Arial'
      ctx.fillText(`Invoice #: INV-${Date.now()}`, 50, 200)
      ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, 50, 215)
      
      // Item table
      ctx.strokeStyle = '#ddd'
      ctx.strokeRect(50, 230, 700, 80)
      
      // Table headers
      ctx.font = 'bold 12px Arial'
      ctx.fillText('Description', 60, 250)
      ctx.fillText('HSN', 250, 250)
      ctx.fillText('Qty', 350, 250)
      ctx.fillText('Rate', 450, 250)
      ctx.fillText('Amount', 600, 250)
      
      // Table content
      ctx.font = '12px Arial'
      ctx.fillText(itemDetails.description, 60, 280)
      ctx.fillText(itemDetails.hsnCode, 250, 280)
      ctx.fillText(itemDetails.quantity.toString(), 350, 280)
      const rateValue = itemDetails.rate === '' ? 0 : parseFloat(itemDetails.rate) || 0
      ctx.fillText(`₹${rateValue.toFixed(2)}`, 450, 280)
      ctx.fillText(`₹${gst.subtotal.toFixed(2)}`, 600, 280)
      
      // Tax breakdown
      ctx.font = 'bold 14px Arial'
      ctx.fillText('Tax Breakup:', 50, 350)
      ctx.font = '12px Arial'
      ctx.fillText(`Subtotal: ₹${gst.subtotal.toFixed(2)}`, 50, 370)
      if (gst.cgst > 0) ctx.fillText(`CGST: ₹${gst.cgst.toFixed(2)}`, 50, 385)
      if (gst.sgst > 0) ctx.fillText(`SGST: ₹${gst.sgst.toFixed(2)}`, 50, 400)
      if (gst.igst > 0) ctx.fillText(`IGST: ₹${gst.igst.toFixed(2)}`, 50, 415)
      ctx.font = 'bold 14px Arial'
      ctx.fillText(`Total: ₹${gst.total.toFixed(2)}`, 50, 435)
      
      // Bank details
      ctx.font = 'bold 14px Arial'
      ctx.fillText('Bank Details:', 50, 470)
      ctx.font = '12px Arial'
      ctx.fillText(`Bank: ${businessDetails.bankName}`, 50, 490)
      ctx.fillText(`A/C: ${businessDetails.accountNumber}`, 50, 505)
      ctx.fillText(`UPI: ${businessDetails.upiId}`, 50, 520)
      
      // Convert canvas to blob
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
      const imageUrl = URL.createObjectURL(blob)
      
      setInvoiceImage(imageUrl)
      return imageUrl
      
    } catch (error) {
      console.error('Error generating image:', error)
      alert('Error generating invoice image')
    } finally {
      setIsGeneratingImage(false)
    }
  }

  const handleShareImage = async () => {
    if (!invoiceImage) {
      const imageUrl = await generateInvoiceImage()
      if (!imageUrl) return
    }
    
    try {
      // Convert image URL to blob
      const response = await fetch(invoiceImage)
      const blob = await response.blob()
      const file = new File([blob], 'invoice.png', { type: 'image/png' })
      
      // Use Web Share API if available
      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Invoice',
          text: `Invoice from ${businessDetails.businessName}`,
          files: [file]
        })
      } else {
        // Fallback: download the image
        const link = document.createElement('a')
        link.href = invoiceImage
        link.download = 'invoice.png'
        link.click()
      }
    } catch (error) {
      console.error('Error sharing:', error)
      alert('Error sharing invoice')
    }
  }

  const handleDownloadPDF = async () => {
    const { jsPDF } = window.jspdf
    const doc = new jsPDF()
    
    const gst = calculateGST()
    
    // Add content to PDF
    doc.setFontSize(20)
    doc.text('TAX INVOICE', 105, 20, { align: 'center' })
    
    doc.setFontSize(10)
    doc.text(`Invoice #: INV-${Date.now()}`, 20, 40)
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 50)
    
    // Business details
    doc.text('From:', 20, 70)
    doc.setFont(undefined, 'bold')
    doc.text(businessDetails.businessName, 20, 80)
    doc.setFont(undefined, 'normal')
    doc.text(businessDetails.address, 20, 90)
    doc.text(`Phone: ${businessDetails.phone}`, 20, 100)
    doc.text(`GSTIN: ${businessDetails.gstNumber}`, 20, 110)
    
    // Client details
    doc.text('To:', 120, 70)
    doc.setFont(undefined, 'bold')
    doc.text(clientDetails.name, 120, 80)
    doc.setFont(undefined, 'normal')
    doc.text(clientDetails.address, 120, 90)
    doc.text(`State: ${clientDetails.state}`, 120, 100)
    doc.text(`GSTIN: ${clientDetails.gstNumber}`, 120, 110)
    
    // Item details
    doc.text('Item Details:', 20, 130)
    doc.text(itemDetails.description, 20, 140)
    doc.text(`HSN: ${itemDetails.hsnCode}`, 20, 150)
    doc.text(`Quantity: ${itemDetails.quantity}`, 20, 160)
    const rateValue = itemDetails.rate === '' ? 0 : parseFloat(itemDetails.rate) || 0
    doc.text(`Rate: ₹${rateValue.toFixed(2)}`, 20, 170)
    doc.text(`Amount: ₹${gst.subtotal.toFixed(2)}`, 20, 180)
    
    // Tax details
    doc.text('Tax Breakup:', 20, 200)
    doc.text(`Subtotal: ₹${gst.subtotal.toFixed(2)}`, 20, 210)
    if (gst.cgst > 0) doc.text(`CGST: ₹${gst.cgst.toFixed(2)}`, 20, 220)
    if (gst.sgst > 0) doc.text(`SGST: ₹${gst.sgst.toFixed(2)}`, 20, 230)
    if (gst.igst > 0) doc.text(`IGST: ₹${gst.igst.toFixed(2)}`, 20, 240)
    doc.setFont(undefined, 'bold')
    doc.text(`Total: ₹${gst.total.toFixed(2)}`, 20, 250)
    
    // Bank details
    doc.setFont(undefined, 'normal')
    doc.text('Bank Details:', 20, 270)
    doc.text(`Bank: ${businessDetails.bankName}`, 20, 280)
    doc.text(`A/C: ${businessDetails.accountNumber}`, 20, 290)
    doc.text(`IFSC: ${businessDetails.ifscCode}`, 20, 300)
    doc.text(`UPI: ${businessDetails.upiId}`, 20, 310)
    
    doc.save(`invoice-${Date.now()}.pdf`)
  }

  const gst = calculateGST()

  if (dailyCount >= 3) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Daily Limit Reached</h2>
          <p className="text-gray-600 mb-6">You've used all 3 free invoices for today. Come back tomorrow!</p>
          <button onClick={onBack} className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium">
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="text-gray-600 hover:text-gray-900 flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back</span>
            </button>
            <span className="text-sm text-gray-600">Daily: {dailyCount}/3</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input Form */}
          <div className="space-y-6">
            {/* From Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                From (Auto-filled)
              </h3>
              <div className="text-sm">
                <p className="text-gray-700">{businessDetails.businessName}</p>
              </div>
            </div>

            {/* Client Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Client Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-gray-600 mb-1">Client Name *</label>
                  <input 
                    type="text" 
                    value={clientDetails.name}
                    onChange={(e) => setClientDetails({...clientDetails, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    placeholder="Enter client name"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">State *</label>
                  <input 
                    type="text" 
                    value={clientDetails.state}
                    onChange={(e) => setClientDetails({...clientDetails, state: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    placeholder="Enter state"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-gray-600 mb-1">Address</label>
                  <input 
                    type="text" 
                    value={clientDetails.address}
                    onChange={(e) => setClientDetails({...clientDetails, address: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    placeholder="Enter client address"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">GSTIN</label>
                  <input 
                    type="text" 
                    value={clientDetails.gstNumber}
                    onChange={(e) => setClientDetails({...clientDetails, gstNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    placeholder="Enter client GSTIN"
                  />
                </div>
              </div>
            </div>

            {/* Item Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Item Details
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <label className="block text-gray-600 mb-1">Description *</label>
                  <textarea
                    value={itemDetails.description}
                    onChange={(e) => setItemDetails({...itemDetails, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    rows={3}
                    placeholder="Enter item description"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-600 mb-1">Quantity *</label>
                    <input
                      type="number"
                      value={itemDetails.quantity}
                      onChange={(e) => setItemDetails({...itemDetails, quantity: e.target.value === '' ? '' : parseInt(e.target.value) || ''})}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                      min=""
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 mb-1">HSN Code</label>
                    <input
                      type="text"
                      value={itemDetails.hsnCode}
                      onChange={(e) => setItemDetails({...itemDetails, hsnCode: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                      placeholder="Enter HSN"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 mb-1">Rate (₹) *</label>
                    <input
                      type="number"
                      value={itemDetails.rate}
                      onChange={(e) => setItemDetails({...itemDetails, rate: e.target.value === '' ? '' : parseFloat(e.target.value) || ''})}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                      min=""
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-600 mb-1">GST Percentage</label>
                    <select
                      value={itemDetails.gstPercent}
                      onChange={(e) => setItemDetails({...itemDetails, gstPercent: parseFloat(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    >
                      <option value="0">0%</option>
                      <option value="5">5%</option>
                      <option value="12">12%</option>
                      <option value="18">18%</option>
                      <option value="20">20%</option>
                      <option value="28">28%</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-600 mb-1">State Type</label>
                    <select
                      value={itemDetails.sameState ? 'same' : 'different'}
                      onChange={(e) => setItemDetails({...itemDetails, sameState: e.target.value === 'same'})}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                    >
                      <option value="same">Same State</option>
                      <option value="different">Different State</option>
                    </select>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mt-1">
                    {itemDetails.sameState 
                      ? `Same State: CGST ${(itemDetails.gstPercent/2).toFixed(1)}% + SGST ${(itemDetails.gstPercent/2).toFixed(1)}%` 
                      : `Different State: IGST ${itemDetails.gstPercent}%`}
                  </p>
                </div>
                <div className="mt-4 p-4 bg-gradient-to-r from-sky-50 via-sky-100 to-sky-50 rounded-xl border-2 border-sky-300 shadow-lg">
                  <h4 className="text-sm font-bold text-sky-900 mb-3 flex items-center">
                    <span className="w-2 h-2 bg-sky-600 rounded-full mr-2 animate-pulse"></span>
                    Professional GST Calculator
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-2 bg-white/50 px-3 rounded-lg">
                      <span style={{color: '#20B2AA', fontWeight: 'bold'}}>Amount:</span>
                      <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{(itemDetails.quantity * itemDetails.rate).toFixed(2)}</span>
                    </div>
                    {itemDetails.sameState ? (
                      <>
                        <div className="flex justify-between items-center py-2 bg-gradient-to-r from-sky-100 to-sky-50 px-3 rounded-lg">
                          <span style={{color: '#20B2AA', fontWeight: 'bold'}}>CGST ({(itemDetails.gstPercent/2).toFixed(1)}%):</span>
                          <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{((itemDetails.quantity * itemDetails.rate) * itemDetails.gstPercent / 100 / 2).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 bg-gradient-to-r from-sky-100 to-sky-50 px-3 rounded-lg">
                          <span style={{color: '#20B2AA', fontWeight: 'bold'}}>SGST ({(itemDetails.gstPercent/2).toFixed(1)}%):</span>
                          <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{((itemDetails.quantity * itemDetails.rate) * itemDetails.gstPercent / 100 / 2).toFixed(2)}</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex justify-between items-center py-2 bg-gradient-to-r from-sky-100 to-sky-50 px-3 rounded-lg">
                        <span style={{color: '#20B2AA', fontWeight: 'bold'}}>IGST ({itemDetails.gstPercent}%):</span>
                        <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{((itemDetails.quantity * itemDetails.rate) * itemDetails.gstPercent / 100).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center py-3 bg-gradient-to-r from-sky-200 to-sky-100 px-3 rounded-lg border-2 border-sky-400 mt-2">
                      <span style={{color: '#4682B4', fontWeight: 'bold', fontSize: '1.25rem'}}>Total:</span>
                      <span style={{color: '#4682B4', fontWeight: 'bold', fontSize: '1.25rem'}}>₹{gst.total.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="mt-2 text-center">
                    <p className="text-xs text-sky-600 italic">✓ Free Professional GST Calculator</p>
                  </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">HSN Code</label>
              <input
                type="text"
                value={itemDetails.hsnCode}
                onChange={(e) => setItemDetails({...itemDetails, hsnCode: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                placeholder="Enter HSN"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Rate (₹) *</label>
              <input
                type="number"
                value={itemDetails.rate}
                onChange={(e) => setItemDetails({...itemDetails, rate: e.target.value === '' ? '' : parseFloat(e.target.value) || ''})}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                min=""
                step="0.01"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 mb-1">GST Percentage</label>
              <select
                value={itemDetails.gstPercent}
                onChange={(e) => setItemDetails({...itemDetails, gstPercent: parseFloat(e.target.value) || 0})}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
              >
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="20">20%</option>
                <option value="28">28%</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">State Type</label>
              <select
                value={itemDetails.sameState ? 'same' : 'different'}
                onChange={(e) => setItemDetails({...itemDetails, sameState: e.target.value === 'same'})}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
              >
                <option value="same">Same State</option>
                <option value="different">Different State</option>
              </select>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mt-1">
              {itemDetails.sameState 
                ? `Same State: CGST ${(itemDetails.gstPercent/2).toFixed(1)}% + SGST ${(itemDetails.gstPercent/2).toFixed(1)}%` 
                : `Different State: IGST ${itemDetails.gstPercent}%`}
            </p>
          </div>
          <div className="mt-4 p-4 bg-gradient-to-r from-sky-50 via-sky-100 to-sky-50 rounded-xl border-2 border-sky-300 shadow-lg">
            <h4 className="text-sm font-bold text-sky-900 mb-3 flex items-center">
              <span className="w-2 h-2 bg-sky-600 rounded-full mr-2 animate-pulse"></span>
              Professional GST Calculator
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 bg-white/50 px-3 rounded-lg">
                <span style={{color: '#20B2AA', fontWeight: 'bold'}}>Amount:</span>
                <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{(itemDetails.quantity * itemDetails.rate).toFixed(2)}</span>
              </div>
              {itemDetails.sameState ? (
                <>
                  <div className="flex justify-between items-center py-2 bg-gradient-to-r from-sky-100 to-sky-50 px-3 rounded-lg">
                    <span style={{color: '#20B2AA', fontWeight: 'bold'}}>CGST ({(itemDetails.gstPercent/2).toFixed(1)}%):</span>
                    <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{((itemDetails.quantity * itemDetails.rate) * itemDetails.gstPercent / 100 / 2).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 bg-gradient-to-r from-sky-100 to-sky-50 px-3 rounded-lg">
                    <span style={{color: '#20B2AA', fontWeight: 'bold'}}>SGST ({(itemDetails.gstPercent/2).toFixed(1)}%):</span>
                    <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{((itemDetails.quantity * itemDetails.rate) * itemDetails.gstPercent / 100 / 2).toFixed(2)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center py-2 bg-gradient-to-r from-sky-100 to-sky-50 px-3 rounded-lg">
                  <span style={{color: '#20B2AA', fontWeight: 'bold'}}>IGST ({itemDetails.gstPercent}%):</span>
                  <span style={{color: '#20B2AA', fontWeight: 'bold', fontSize: '1.1rem'}}>₹{((itemDetails.quantity * itemDetails.rate) * itemDetails.gstPercent / 100).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-center py-3 bg-gradient-to-r from-sky-200 to-sky-100 px-3 rounded-lg border-2 border-sky-400 mt-2">
                <span style={{color: '#4682B4', fontWeight: 'bold', fontSize: '1.25rem'}}>Total:</span>
                <span style={{color: '#4682B4', fontWeight: 'bold', fontSize: '1.25rem'}}>₹{gst.total.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs text-sky-600 italic">✓ Free Professional GST Calculator</p>
            </div>
          </div>
        </div>
      </div>

      
      {/* Invoice Image */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoice Image</h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
          <img 
            src={invoiceImage || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0id2hpdGUiLz4KICA8dGV4dCB4PSI0MDAiIHk9IjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIj5UQVggSU5WT0lDRTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjNjY2Ij5Gcm9tPC90ZXh0PgogIDx0ZXh0IHg9IjUwIiB5PSIxMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzMzMiPjx0c3BhbiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCI+e3t1c2VyLmJ1c2luZXNzTmFtZX19PC90c3Bhbj48L3RleHQ+CiAgPHRleHQgeD0iNTAiIHk9IjE0MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNjY2Ij57e3VzZXIuYWRkcmVzc319PC90ZXh0PgogIDx0ZXh0IHg9IjUwIiB5PSIxNTUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzY2NiI+UGhvbmU6IHt7dXNlci5waG9uZX19PC90ZXh0PgogIDx0ZXh0IHg9IjUwIiB5PSIxNzAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzY2NiI+R1NUSU46IHt7dXNlci5nc3ROdW1iZXJ9fTwvdGV4dD4KICA8dGV4dCB4PSI0NTAiIHk9IjEwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzY2NiI+VG86PC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMzMzIj5UQVggSU5WT0lDRTwvdGV4dD4KICA8dGV4dCB4PSI0NTAiIHk9IjE0MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNjY2Ij57e2NsaWVudC5zdGF0ZX19PC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMTU1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPkRTVElOOiB7e2NsaWVudC5nc3ROdW1iZXJ9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iMjAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPk5vOiB7e2ludm9pY2VOdW1iZXJ9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iMjE1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPkRhdGU6IHt7ZGF0ZX19PC90ZXh0PgogIDxyZWN0IHg9IjUwIiB5PSIyMzAiIHdpZHRoPSI3MDAiIGhlaWdodD0iODAiIHN0cm9rZT0iI2RkZCIgZmlsbD0ibm9uZSIvPgogIDx0ZXh0IHg9IjYwIiB5PSIyNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzMzMiPkRlc2NyaXB0aW9uPC90ZXh0PgogIDx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMzMzIj5IU048L3RleHQ+CiAgPHRleHQgeD0iMzUwIiB5PSIyNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzMzMiPjx0c3BhbiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCI+e3tpdGVtLmRlc2NyaXB0aW9ufX08L3RleHQ+CiAgPHRleHQgeD0iMzUwIiB5PSIyNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzMzMiPjx0c3BhbiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCI+e3tpdGVtLmhzbkNvZGV9fTwvdGV4dD4KICA8dGV4dCB4PSI0NTAiIHk9IjI1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNjY2Ij57e2l0ZW0ucXVhbnRpdHl9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPnt7aXRlbS5yYXRlfX08L3RleHQ+CiAgPHRleHQgeD0iNjAiIHk9IjI1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNjY2Ij7igJx7e2l0ZW0uYW1vdW50fX08L3RleHQ+CiAgPHRleHQgeD0iNTAiIHk9IjM1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzMzMyI+VGF4IEJyZWFrdXA6PC90ZXh0PgogIDx0ZXh0IHg9IjUwIiB5PSIzNzAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzY2NiI+U3VidG90YWw6IOKCrHt7c3VidG90YWx9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iMzg1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPjx0c3BhbiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCI+e3tpZiBjc2d0fSBDR1NUOiDigJx7e2Nnc3R9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iNDAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPjx0c3BhbiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCI+e3tpZiBzZ3N0fSBTR1NUOiDigJx7e3Nnc3R9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iNDE1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPjx0c3BhbiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCI+e3tpZiBpZ3N0fSBJR1NUOiDigJx7e2lnc3R9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iNDM1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMzMzIj5Ub3RhbDog4oCue3t0b3RhbH19PC90ZXh0PgogIDx0ZXh0IHg9IjUwIiB5PSI0NzAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzMzMiPkJhbmsgRGV0YWlsczo8L3RleHQ+CiAgPHRleHQgeD0iNTAiIHk9IjQ5MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNjY2Ij5CYW5rOiB7e3VzZXIuYmFua05hbWV9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iNTA1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPkEvQzoge3t1c2VyLmFjY291bnROdW1iZXJ9fTwvdGV4dD4KICA8dGV4dCB4PSI1MCIgeT0iNTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiPlVQSToge3t1c2VyLnVwaUlkfX08L3RleHQ+Cjwvc3ZnPg=='} 
                  alt="Invoice Preview" 
                  className="w-full h-auto max-h-96 object-contain bg-white" 
                />
              </div>
              <div className="space-y-3">
                <button
                  onClick={() => generateInvoiceImage()}
                  disabled={!itemDetails.description || itemDetails.rate <= 0 || isGeneratingImage}
                  className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
                >
                  {isGeneratingImage ? 'Generating...' : 'Generate Image'}
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    disabled={!itemDetails.description || itemDetails.rate <= 0}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={handleShareImage}
                    disabled={!invoiceImage}
                    className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
                  >
                    Share on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}