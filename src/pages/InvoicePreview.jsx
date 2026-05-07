import React, { useState, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import QRCode from 'qrcode'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { storageService } from '../utils/storageService'

export default function InvoicePreview() {
  const location = useLocation()
  const navigate = useNavigate()
  const invoiceRef = useRef()
  const [generatingPDF, setGeneratingPDF] = useState(false)
  
  const invoice = location.state?.invoice

  if (!invoice) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-purple-600">No Invoice Found</h2>
          <p className="text-gray-600 mb-6">Please create an invoice first.</p>
          <button 
            onClick={() => navigate('/create')}
            className="btn-gold"
          >
            Create Invoice
          </button>
        </div>
      </div>
    )
  }

  const handleShare = async () => {
    try {
      setGeneratingPDF(true)
      
      // Generate PDF
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      })
      
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const imgWidth = 210
      const pageHeight = 295
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      
      let position = 0
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }
      
      const pdfBlob = pdf.output('blob')
      const file = new File([pdfBlob], `invoice-${invoice.invoiceNumber}.pdf`, {
        type: 'application/pdf'
      })
      
      // Use Web Share API
      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Invoice from ${invoice.business.business_name}`,
          text: `Please find invoice #${invoice.invoiceNumber}`,
          files: [file]
        })
      } else {
        // Fallback: download the file
        const url = URL.createObjectURL(file)
        const a = document.createElement('a')
        a.href = url
        a.download = `invoice-${invoice.invoiceNumber}.pdf`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error sharing invoice:', error)
      alert('Failed to share invoice. Please try again.')
    } finally {
      setGeneratingPDF(false)
    }
  }

  const handleDownload = async () => {
    try {
      setGeneratingPDF(true)
      
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      })
      
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const imgWidth = 210
      const pageHeight = 295
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      
      let position = 0
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }
      
      pdf.save(`invoice-${invoice.invoiceNumber}.pdf`)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Failed to download PDF. Please try again.')
    } finally {
      setGeneratingPDF(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleMarkAsPaid = () => {
    storageService.updateInvoiceStatus(invoice.id, 'paid')
    invoice.status = 'paid'
  }

  const copyUPI = () => {
    navigator.clipboard.writeText(invoice.business.upi_id)
    alert('UPI ID copied to clipboard!')
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Action Buttons */}
        <div className="mb-6 flex flex-wrap gap-4 justify-center">
          <button
            onClick={handleShare}
            disabled={generatingPDF}
            className="btn-gold text-lg px-6 py-3 disabled:opacity-50"
          >
            📤 Share Invoice
          </button>
          <button
            onClick={handleDownload}
            disabled={generatingPDF}
            className="btn-primary text-lg px-6 py-3 disabled:opacity-50"
          >
            ⬇️ Download PDF
          </button>
          <button
            onClick={handlePrint}
            className="btn-primary text-lg px-6 py-3"
          >
            🖨️ Print
          </button>
          {invoice.status !== 'paid' && (
            <button
              onClick={handleMarkAsPaid}
              className="btn-primary text-lg px-6 py-3 bg-green-500 hover:bg-green-600"
            >
              ✅ Mark as Paid
            </button>
          )}
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary text-lg px-6 py-3"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Invoice Preview */}
        <div ref={invoiceRef} className="bg-white p-8 shadow-lg">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="flex-1">
              {invoice.business.logo && (
                <img 
                  src={`data:image/jpeg;base64,${invoice.business.logo}`} 
                  alt="Logo" 
                  className="h-16 mb-4 object-contain"
                />
              )}
              <h1 className="text-2xl font-bold text-purple-600 mb-2">
                {invoice.business.business_name}
              </h1>
              <div className="text-sm text-gray-600 space-y-1">
                <div>{invoice.business.address}</div>
                <div>{invoice.business.city}, {invoice.business.state} - {invoice.business.pincode}</div>
                <div>Phone: {invoice.business.phone} | Email: {invoice.business.email}</div>
                {invoice.business.gst_number && (
                  <div>GST: {invoice.business.gst_number}</div>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-purple-600 mb-2">TAX INVOICE</div>
              <div className="text-sm text-gray-600 space-y-1">
                <div><strong>Invoice #:</strong> {invoice.invoiceNumber}</div>
                <div><strong>Date:</strong> {new Date(invoice.date).toLocaleDateString()}</div>
                <div><strong>Due:</strong> {invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : 'Due on Receipt'}</div>
                <div className="mt-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    invoice.status === 'paid' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {invoice.status === 'paid' ? 'PAID' : 'PENDING'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Purple Gold Divider */}
          <div className="h-1 bg-gradient-to-r from-purple-500 to-gold-500 mb-8"></div>

          {/* Bill To */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-purple-600 mb-3">BILL TO:</h2>
            <div className="text-sm text-gray-700">
              <div className="font-bold text-base mb-1">{invoice.client_name}</div>
              {invoice.client_address && <div>{invoice.client_address}</div>}
              {invoice.client_state && <div>{invoice.client_state}</div>}
              {(invoice.client_phone || invoice.client_email) && (
                <div className="mt-1">
                  {invoice.client_phone && <span>Phone: {invoice.client_phone}</span>}
                  {invoice.client_phone && invoice.client_email && <span> | </span>}
                  {invoice.client_email && <span>Email: {invoice.client_email}</span>}
                </div>
              )}
              {invoice.client_gst && <div>GST: {invoice.client_gst}</div>}
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-purple-100">
                  <th className="border border-purple-300 px-4 py-2 text-left text-purple-700">#</th>
                  <th className="border border-purple-300 px-4 py-2 text-left text-purple-700">Description</th>
                  <th className="border border-purple-300 px-4 py-2 text-center text-purple-700">Qty</th>
                  <th className="border border-purple-300 px-4 py-2 text-right text-purple-700">Rate</th>
                  <th className="border border-purple-300 px-4 py-2 text-center text-purple-700">GST%</th>
                  <th className="border border-purple-300 px-4 py-2 text-right text-purple-700">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="border border-gray-300 px-4 py-2">{index + 1}</td>
                    <td className="border border-gray-300 px-4 py-2">{item.description}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center">{item.quantity}</td>
                    <td className="border border-gray-300 px-4 py-2 text-right">₹{item.rate.toLocaleString()}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center">{item.gst_percent}%</td>
                    <td className="border border-gray-300 px-4 py-2 text-right">₹{(item.quantity * item.rate).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-64">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{invoice.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST ({(invoice.totalGST/2)/invoice.subtotal * 100}%):</span>
                  <span>₹{invoice.cgst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST ({(invoice.totalGST/2)/invoice.subtotal * 100}%):</span>
                  <span>₹{invoice.sgst.toLocaleString()}</span>
                </div>
                {invoice.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-₹{invoice.discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t-2 border-gold-500 pt-2">
                  <div className="flex justify-between text-xl font-bold text-gold-600">
                    <span>GRAND TOTAL:</span>
                    <span>₹{invoice.grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-purple-600 mb-4">Payment Information</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="mb-4">
                  <div className="flex justify-center mb-2">
                    <QRCode 
                      value={`upi://pay?pa=${invoice.business.upi_id}&pn=${encodeURIComponent(invoice.business.business_name)}&am=${invoice.grandTotal}&cu=INR&tn=${encodeURIComponent(`Invoice ${invoice.invoiceNumber}`)}`}
                      size={120}
                      level="H"
                    />
                  </div>
                  <p className="text-center text-sm text-gray-600 mb-2">Scan to Pay Instantly 📱</p>
                  <div className="text-center">
                    <span className="font-medium">UPI: {invoice.business.upi_id}</span>
                    <button 
                      onClick={copyUPI}
                      className="ml-2 text-purple-600 hover:text-purple-800 text-sm"
                    >
                      📋 Copy UPI ID
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-purple-600 mb-4">Bank Details</h3>
              <div className="bg-gray-50 p-4 rounded-lg text-sm">
                {invoice.business.bank_name && (
                  <div className="mb-2"><strong>Bank:</strong> {invoice.business.bank_name}</div>
                )}
                {invoice.business.account_number && (
                  <div className="mb-2"><strong>Account:</strong> XXXXXXXX{invoice.business.account_number.slice(-4)}</div>
                )}
                {invoice.business.ifsc_code && (
                  <div className="mb-2"><strong>IFSC:</strong> {invoice.business.ifsc_code}</div>
                )}
                <div><strong>Account Holder:</strong> {invoice.business.owner_name}</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-6">
            {invoice.business.signature && (
              <div className="mb-4">
                <img 
                  src={`data:image/jpeg;base64,${invoice.business.signature}`} 
                  alt="Signature" 
                  className="h-16 object-contain"
                />
              </div>
            )}
            <div className="text-center text-gray-600 mb-4">
              Thank you for your business! 🙏
            </div>
            {invoice.business.terms && (
              <div className="text-xs text-gray-500 text-center mb-4">
                {invoice.business.terms}
              </div>
            )}
            {invoice.notes && (
              <div className="text-sm text-gray-600 text-center mb-4">
                <strong>Notes:</strong> {invoice.notes}
              </div>
            )}
            
            {/* Watermark */}
            <div className="text-center text-xs text-gray-400 pt-4 border-t">
              ⚡ Created with Velora AI<br />
              India's Fastest Invoice Generator<br />
              velora-ai.vercel.app | 100% Free
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        {generatingPDF && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="glass-card p-6 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mb-4"></div>
              <p className="text-gray-600">Generating PDF...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
