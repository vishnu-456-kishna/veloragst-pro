import React, { useState, useEffect } from 'react'



import { storageService } from '../utils/storageService'



import { jsPDF } from 'jspdf'







// Cache refresh: 2025-05-03-08-10







// Add CSS animation for tooltip



const style = document.createElement('style')



style.textContent = `



  @keyframes fadeInOut {



    0% { opacity: 0; transform: translateX(-50%) translateY(10px); }



    20% { opacity: 1; transform: translateX(-50%) translateY(0); }



    80% { opacity: 1; transform: translateX(-50%) translateY(0); }



    100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }



  }



`



if (!document.head.querySelector('style[data-upi-tooltip]')) {



  style.setAttribute('data-upi-tooltip', 'true')



  document.head.appendChild(style)



}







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



  const [showFullImage, setShowFullImage] = useState(false)







  useEffect(() => {



    // Test localStorage functionality



    console.log('CreateInvoice - Testing localStorage...')



    const testKey = 'test_velora'



    localStorage.setItem(testKey, 'test_value')



    const testResult = localStorage.getItem(testKey)



    console.log('CreateInvoice - localStorage test:', testResult)



    localStorage.removeItem(testKey)



    



    const savedProfile = storageService.getProfile()



    console.log('CreateInvoice - Loading profile:', savedProfile)



    setProfile(savedProfile)



    setDailyCount(storageService.getDailyCount())



    



    // Auto-fill business details from one-time setup



    if (savedProfile) {



      const businessData = {



        businessName: savedProfile.business_name || savedProfile.businessName || '',



        address: savedProfile.address || '',



        phone: savedProfile.phone || '',



        email: savedProfile.email || '',



        gstNumber: savedProfile.gst_number || savedProfile.gstin || '',



        bankName: savedProfile.bank_name || savedProfile.bankName || '',



        accountNumber: savedProfile.account_number || savedProfile.accountNumber || '',



        ifscCode: savedProfile.ifsc_code || savedProfile.ifscCode || '',



        upiId: savedProfile.upi_id || savedProfile.upiId || ''



      }



      console.log('CreateInvoice - Setting business details:', businessData)



      setBusinessDetails(businessData)



    } else {



      console.log('CreateInvoice - No saved profile found')



      



      // Check what's actually in localStorage



      const allKeys = Object.keys(localStorage)



      console.log('CreateInvoice - All localStorage keys:', allKeys)



      console.log('CreateInvoice - Total localStorage items:', localStorage.length)



      allKeys.forEach(key => {



        const value = localStorage.getItem(key)



        console.log(`CreateInvoice - ${key}:`, value)



        if (key.includes('velora') || key.includes('profile')) {



          console.log(`CreateInvoice - ${key} (velora key):`, value)



        }



      })



      



      // Try direct localStorage access



      console.log('CreateInvoice - Direct localStorage.velora_profile:', localStorage.getItem('velora_profile'))



    }



  }, [])







  // Monitor businessDetails changes



  useEffect(() => {



    console.log('CreateInvoice - businessDetails changed:', businessDetails)



  }, [businessDetails])







  // Real-time regeneration when form data changes



  useEffect(() => {



    if (invoiceImage && clientDetails.name && itemDetails.description && itemDetails.quantity && itemDetails.rate) {



      generateInvoiceImage()



    }



  }, [clientDetails, itemDetails, businessDetails])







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



      console.log('generateInvoiceImage - businessDetails:', businessDetails)



      const gst = calculateGST()



      



      // Create a canvas element



      const canvas = document.createElement('canvas')



      const ctx = canvas.getContext('2d')



      



      // Set canvas size with higher resolution



      canvas.width = 1200



      canvas.height = 900



      



      // Premium gradient background



      const gradient = ctx.createLinearGradient(0, 0, 0, 100)



      gradient.addColorStop(0, '#1e3a8a')



      gradient.addColorStop(1, '#3b82f6')



      ctx.fillStyle = gradient



      ctx.fillRect(0, 0, canvas.width, 100)



      



      // White main content area



      ctx.fillStyle = '#ffffff'



      ctx.fillRect(0, 100, canvas.width, canvas.height - 100)



      



      // Professional border with shadow effect



      ctx.strokeStyle = '#e5e7eb'



      ctx.lineWidth = 1



      ctx.strokeRect(30, 110, canvas.width - 60, canvas.height - 140)



      



      // Premium header styling



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 36px Georgia'



      ctx.textAlign = 'center'



      ctx.fillText('TAX INVOICE', canvas.width / 2, 60)



      



      // Subtitle



      ctx.font = '14px Arial'



      ctx.fillText('Original for Recipient', canvas.width / 2, 85)



      



      // Invoice number and date in header



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 20px Arial'



      ctx.textAlign = 'left'



      



      // Professional invoice number with Indian format - BIGGER AND ABOVE



      const invoiceNumber = `INV-${String(Date.now()).slice(-3).padStart(3, '0')}`



      ctx.fillText(`Invoice #: ${invoiceNumber}`, 50, 70)



      



      // Big date below invoice number



      ctx.font = 'bold 18px Arial'



      ctx.fillText(`Date: ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}`, 50, 95)



      



      // Business details with premium styling



      ctx.fillStyle = '#1f2937'



      ctx.font = 'bold 16px Georgia'



      ctx.fillText('BILL FROM:', 60, 150)



      



      ctx.font = 'bold 22px Georgia'



      ctx.fillStyle = '#111827'



      ctx.fillText(businessDetails.businessName || 'Business Name', 60, 180)



      



      ctx.font = '15px Arial'



      ctx.fillStyle = '#4b5563'



      ctx.fillText(`Address: ${businessDetails.address || 'Business Address'}`, 60, 205)



      ctx.fillText(`Phone: ${businessDetails.phone || 'Phone Number'}`, 60, 225)



      ctx.fillText(`Email: ${businessDetails.email || 'email@business.com'}`, 60, 245)



      ctx.fillText(`GSTIN: ${businessDetails.gstNumber || 'GST Number'}`, 60, 265)



      



      // Client details with premium styling



      ctx.fillStyle = '#1f2937'



      ctx.font = 'bold 16px Georgia'



      ctx.fillText('BILL TO:', 700, 150)



      



      ctx.font = 'bold 22px Georgia'



      ctx.fillStyle = '#111827'



      ctx.fillText(clientDetails.name, 700, 180)



      



      ctx.font = '15px Arial'



      ctx.fillStyle = '#4b5563'



      ctx.fillText(`Address: ${clientDetails.address}`, 700, 205)



      ctx.fillText(`State: ${clientDetails.state}`, 700, 225)



      ctx.fillText(`GSTIN: ${clientDetails.gstNumber}`, 700, 245)



      



      // BUSINESS NAME WATERMARK - USER OWNERSHIP & RETENTION BOOST



      const businessName = businessDetails.businessName || 'YOUR BUSINESS NAME'



      ctx.save()  // Save current context state



      



      // Set watermark properties



      ctx.globalAlpha = 0.08  // Very transparent (watermark effect)



      ctx.fillStyle = '#000000'  // Black color with transparency



      ctx.font = 'bold 36px Georgia'  // Large font for watermark



      ctx.textAlign = 'right'



      



      // Watermark further down to avoid collision with client GSTIN



      ctx.fillText(businessName.toUpperCase(), 1140, 320)



      



      ctx.restore()  // Restore context state



      ctx.textAlign = 'left'



      



      // Premium table header with gradient



      const tableGradient = ctx.createLinearGradient(60, 340, 1140, 340)



      tableGradient.addColorStop(0, '#1e40af')



      tableGradient.addColorStop(1, '#3b82f6')



      ctx.fillStyle = tableGradient



      ctx.fillRect(60, 340, 1080, 50)



      



      // Table headers with white text



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 18px Georgia'



      ctx.fillText('DESCRIPTION', 100, 370)



      ctx.fillText('HSN CODE', 400, 370)



      ctx.fillText('QTY', 600, 370)



      ctx.fillText('RATE', 800, 370)



      ctx.fillText('AMOUNT', 950, 370)



      



      // Table content background



      ctx.fillStyle = '#f9fafb'



      ctx.fillRect(60, 390, 1080, 70)



      



      // Table content



      ctx.fillStyle = '#111827'



      ctx.font = 'bold 16px Arial'



      ctx.fillText(itemDetails.description, 100, 420)



      ctx.fillText(itemDetails.hsnCode || '-', 400, 420)



      ctx.fillText(itemDetails.quantity.toString(), 600, 420)



      const rateValue = itemDetails.rate === '' ? 0 : parseFloat(itemDetails.rate) || 0



      ctx.fillText(`₹${rateValue.toFixed(2)}`, 800, 420)



      ctx.fillText(`₹${gst.subtotal.toFixed(2)}`, 950, 420)



      



      // Premium tax section with gradient



      const taxGradient = ctx.createLinearGradient(60, 480, 560, 480)



      taxGradient.addColorStop(0, '#059669')



      taxGradient.addColorStop(1, '#10b981')



      ctx.fillStyle = taxGradient



      ctx.fillRect(60, 480, 500, 50)



      



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 20px Georgia'



      ctx.fillText('TAX BREAKUP', 80, 510)



      



      // Tax details background



      ctx.fillStyle = '#f0fdf4'



      ctx.fillRect(60, 530, 500, 130)



      



      ctx.fillStyle = '#111827'



      ctx.font = 'bold 16px Arial'



      ctx.fillText(`Subtotal: ₹${gst.subtotal.toFixed(2)}`, 80, 560)



      



      // Always show tax breakdown regardless of values



      if (itemDetails.sameState) {



        ctx.fillText(`CGST @${(itemDetails.gstPercent/2).toFixed(1)}%: ₹${gst.cgst.toFixed(2)}`, 80, 585)



        ctx.fillText(`SGST @${(itemDetails.gstPercent/2).toFixed(1)}%: ₹${gst.sgst.toFixed(2)}`, 80, 610)



      } else {



        ctx.fillText(`IGST @${itemDetails.gstPercent}%: ₹${gst.igst.toFixed(2)}`, 80, 585)



        ctx.fillText(`IGST Total: ₹${gst.igst.toFixed(2)}`, 80, 610)



      }



      



      ctx.strokeStyle = '#dc2626'



      ctx.lineWidth = 3



      ctx.strokeRect(60, 670, 500, 80)



      



      const totalGradient = ctx.createLinearGradient(60, 670, 560, 670)



      totalGradient.addColorStop(0, '#dc2626')



      totalGradient.addColorStop(1, '#ef4444')



      ctx.fillStyle = totalGradient



      ctx.fillRect(60, 670, 500, 80)



      



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 32px Georgia'



      ctx.textAlign = 'center'



      ctx.fillText('TOTAL PAYABLE', canvas.width / 2 - 250, 705)



      



      ctx.font = 'bold 36px Georgia'



      ctx.fillText(`₹${gst.total.toFixed(2)}`, canvas.width / 2 - 250, 735)



      



      ctx.textAlign = 'left'



      



      // Premium payment section



      const paymentGradient = ctx.createLinearGradient(600, 480, 1140, 480)



      paymentGradient.addColorStop(0, '#7c3aed')



      paymentGradient.addColorStop(1, '#8b5cf6')



      ctx.fillStyle = paymentGradient



      ctx.fillRect(600, 480, 540, 50)



      



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 20px Georgia'



      ctx.fillText('PAYMENT DETAILS', 620, 510)



      



      // Payment details background



      ctx.fillStyle = '#faf5ff'



      ctx.fillRect(600, 530, 540, 200)



      



      ctx.fillStyle = '#111827'



      ctx.font = 'bold 16px Arial'



      ctx.fillText(`Bank: ${businessDetails.bankName || 'Your Bank Name'}`, 620, 560)



      ctx.fillText(`A/C: ${businessDetails.accountNumber || 'Your Account Number'}`, 620, 585)



      ctx.fillText(`IFSC: ${businessDetails.ifscCode || 'Your IFSC Code'}`, 620, 610)



      



      // Premium UPI section



      const upiGradient = ctx.createLinearGradient(620, 740, 1120, 740)



      upiGradient.addColorStop(0, '#059669')



      upiGradient.addColorStop(1, '#10b981')



      ctx.fillStyle = upiGradient



      ctx.fillRect(620, 740, 500, 60)



      



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 14px Arial'



      ctx.fillText('UPI ID:', 630, 760)



      



      ctx.font = 'bold 18px Arial'



      ctx.fillText(businessDetails.upiId || 'upi@business', 630, 785)



      



      // COPY BUTTON - Clean and properly positioned



      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'



      ctx.fillRect(1040, 755, 70, 30)



      



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 12px Arial'



      ctx.textAlign = 'center'



      ctx.fillText('COPY', 1075, 775)



      ctx.textAlign = 'left'



      



      // TOP RIGHT CORNER BRANDING - 5x RETENTION - ALWAYS VISIBLE



      ctx.fillStyle = '#ffffff'



      ctx.font = 'bold 18px Arial'



      ctx.textAlign = 'right'



      ctx.fillText('Generated with velora gst', canvas.width - 50, 50)



      ctx.font = 'bold 16px Arial'



      ctx.fillText('Get more orders • Share your invoice', canvas.width - 50, 70)



      ctx.textAlign = 'left'



      



      // Convert canvas to blob



      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))



      const imageUrl = URL.createObjectURL(blob)



      



      setInvoiceImage(imageUrl)



      return imageUrl



      



    } catch (error) {



      console.error('Error generating image:', error)



      alert('Error generating invoice image')



    }



  }







  const handleCopyUPI = async () => {



    const upiId = businessDetails.upiId || 'upi@business'



    try {



      await navigator.clipboard.writeText(upiId)



      // Show success feedback



      const button = document.getElementById('copy-upi-btn')



      if (button) {



        const originalText = button.textContent



        button.textContent = '✓ Copied!'



        button.classList.add('text-green-600')



        setTimeout(() => {



          button.textContent = originalText



          button.classList.remove('text-green-600')



        }, 2000)



      }



    } catch (error) {



      // Fallback for older browsers



      const textArea = document.createElement('textarea')



      textArea.value = upiId



      document.body.appendChild(textArea)



      textArea.select()



      document.execCommand('copy')



      document.body.removeChild(textArea)



      alert('UPI ID copied to clipboard!')



    }



  }







  const handleImageClick = (event) => {



    const img = event.target



    const rect = img.getBoundingClientRect()



    const x = event.clientX - rect.left



    const y = event.clientY - rect.top



    



    // Calculate relative position based on image dimensions



    const relativeX = (x / rect.width) * 1200  // Canvas width is 1200



    const relativeY = (y / rect.height) * 900  // Canvas height is 900



    



    // Check if click is within COPY button area (new position: 1040-1110, 755-785)



    // The COPY button is from x=1040 to 1110, y=755 to 785



    if (relativeX >= 1040 && relativeX <= 1110 && relativeY >= 755 && relativeY <= 785) {



      handleCopyUPI()



      // Show visual feedback



      const tooltip = document.createElement('div')



      tooltip.textContent = '✓ UPI ID Copied!'



      tooltip.style.cssText = `



        position: fixed;



        top: ${event.clientY - 40}px;



        left: ${event.clientX}px;



        background: #10b981;



        color: white;



        padding: 8px 12px;



        border-radius: 6px;



        font-size: 14px;



        font-weight: bold;



        z-index: 1000;



        pointer-events: none;



        transform: translateX(-50%);



        animation: fadeInOut 2s ease-in-out;



      `



      document.body.appendChild(tooltip)



      setTimeout(() => {



        document.body.removeChild(tooltip)



      }, 2000)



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



    // Generate the exact same beautiful invoice image as share preview



    const imageUrl = await generateInvoiceImage()



    if (!imageUrl) return



    



    try {



      // Convert the beautiful image to PDF



      const response = await fetch(imageUrl)



      const blob = await response.blob()



      



      // Create a temporary image element



      const img = new Image()



      img.src = imageUrl



      



      img.onload = () => {



        // Check if jsPDF is available



        if (!window.jspdf) {



          alert('PDF library not loaded. Please refresh the page and try again.')



          return



        }



        



        const { jsPDF } = window.jspdf



        const doc = new jsPDF({



          orientation: 'landscape',



          unit: 'px',



          format: [img.width, img.height]



        })



        



        // Add the exact beautiful image to PDF



        doc.addImage(img, 'PNG', 0, 0, img.width, img.height)



        



        // Save with professional name



        const invoiceNumber = `INV-${String(Date.now()).slice(-3).padStart(3, '0')}`



        doc.save(`invoice-${invoiceNumber}.pdf`)



      }



      



      img.onerror = () => {



        alert('Error loading invoice image for PDF')



      }



      



    } catch (error) {



      console.error('Error generating PDF:', error)



      alert('Error generating PDF')



    }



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



            {/* Left side empty for now */}



            <div></div>



            {/* Right side - Back button */}



            <button



              onClick={onBack}



              className="bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 flex items-center space-x-2 px-4 py-2 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 font-medium"



            >



              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">



                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />



              </svg>



              <span>Back</span>



            </button>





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



                From (Auto-filled from Business Setup)



              </h3>



              <div className="text-sm">



                <p className="text-gray-700 font-semibold">{businessDetails.businessName || 'No business name found'}</p>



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



          </div>







          {/* Right Column - Invoice Preview */}



          <div className="space-y-6">



            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">



              <h3 className="text-lg font-semibold text-gray-900 mb-4">



                Invoice Preview & Download



              </h3>







              {/* Generate Button */}



              <div className="mb-6">



                <button



                  onClick={generateInvoiceImage}



                  disabled={isGeneratingImage || !clientDetails.name || !itemDetails.description || !itemDetails.quantity || !itemDetails.rate}



                  className="text-purple-600 hover:text-purple-800 text-lg font-semibold disabled:text-gray-400 py-2"



                >



                  {isGeneratingImage ? 'Generating...' : 'Generate Invoice Image'}



                </button>



              </div>







              {/* Image Preview Section */}



              {invoiceImage && (



                <div className="mb-6">



                  <button



                    onClick={() => setShowFullImage(!showFullImage)}



                    className="w-full text-center text-purple-600 hover:text-purple-800 text-lg font-semibold mb-4 py-2"



                  >



                    {showFullImage ? 'Hide' : 'Show'} Invoice Preview



                  </button>







                  {showFullImage && (



                    <div className="mt-4">



                      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6 relative">



                        <img



                          src={invoiceImage}



                          alt="Full Invoice Preview"



                          className="w-full h-auto cursor-pointer"



                          onClick={handleImageClick}



                        />



                        <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">



                          💡 Click UPI icon to copy



                        </div>



                      </div>



                      <div className="flex justify-center mb-4">



                        <button



                          onClick={handleShareImage}



                          className="text-green-600 hover:text-green-800 text-lg font-semibold py-2"



                        >



                          Share Invoice Image



                        </button>



                      </div>



                    </div>



                  )}



                </div>



              )}







              {/* Download PDF Button */}



              <div className="mb-4">



                <button



                  onClick={handleDownloadPDF}



                  className="text-blue-600 hover:text-blue-800 text-lg font-semibold py-2"



                >



                  Download PDF



                </button>



              </div>



            </div>



          </div>



        </div>



      </div>



    </div>



  )



}



