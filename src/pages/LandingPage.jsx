import React from 'react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
                ⚡ Velora AI
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-purple-600 transition">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-purple-600 transition">How it Works</a>
              <a href="#pricing" className="text-gray-700 hover:text-purple-600 transition">Pricing</a>
              <Link to="/dashboard" className="btn-gold">Start Free</Link>
            </div>
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-purple-50 opacity-50"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-lg">
            <span className="text-lg mr-2">🇮🇳</span>
            <span className="text-sm font-medium text-gray-700">Made for Indian Businesses</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Create Professional GST<br />
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              Invoices in Just 10 Seconds
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Upload client screenshot → AI reads automatically → Beautiful PDF ready → Share on WhatsApp.<br />
            Setup once, use forever. <span className="font-bold text-green-600">FREE!</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/dashboard" className="btn-gold text-lg px-8 py-4">
              🚀 Start Free Now
            </Link>
            <a href="#how-it-works" className="btn-primary text-lg px-8 py-4">
              See How It Works
            </a>
          </div>

          {/* Floating Invoice Mockup */}
          <div className="relative max-w-md mx-auto">
            <div className="glass-card p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="bg-white rounded-lg p-4 shadow-inner">
                <div className="border-b-2 border-purple-500 pb-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-purple-600">TAX INVOICE</span>
                    <span className="text-sm text-gray-500">#VLR-001</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Web Design Services</span>
                    <span>₹5,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CGST (9%)</span>
                    <span>₹450</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-gold-600">
                    <span>Total</span>
                    <span>₹10,900</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-bold text-purple-600">10 Seconds</div>
              <div className="text-sm text-gray-600">Generation</div>
            </div>
            <div>
              <div className="text-3xl mb-2">🇮🇳</div>
              <div className="font-bold text-purple-600">Made for India</div>
              <div className="text-sm text-gray-600">GST Compliant</div>
            </div>
            <div>
              <div className="text-3xl mb-2">🤖</div>
              <div className="font-bold text-purple-600">AI Powered</div>
              <div className="text-sm text-gray-600">Smart Extraction</div>
            </div>
            <div>
              <div className="text-3xl mb-2">💰</div>
              <div className="font-bold text-purple-600">100% Free</div>
              <div className="text-sm text-gray-600">No Hidden Costs</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🏢</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-purple-600">Setup Once</h3>
              <p className="text-gray-600">Fill business details one time.<br />AI can read your business card too!</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📸</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-purple-600">Add Client</h3>
              <p className="text-gray-600">Upload any screenshot or photo.<br />AI extracts details automatically!<br />Any language supported!</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-purple-600">Share Instantly</h3>
              <p className="text-gray-600">Beautiful PDF in 10 seconds.<br />Share on WhatsApp in one tap!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3 text-purple-600">AI Screenshot Reading</h3>
              <p className="text-gray-600">Upload any photo - AI reads client details automatically</p>
            </div>
            <div className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-xl font-bold mb-3 text-purple-600">Any Language Support</h3>
              <p className="text-gray-600">Type in Hindi Tamil Telugu - get English PDF automatically</p>
            </div>
            <div className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🧮</div>
              <h3 className="text-xl font-bold mb-3 text-purple-600">Auto GST Calculation</h3>
              <p className="text-gray-600">CGST SGST everything calculated automatically. Zero manual math</p>
            </div>
            <div className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3 text-purple-600">UPI QR Code Built-in</h3>
              <p className="text-gray-600">Client scans QR and pays instantly. UPI ID copyable in one tap</p>
            </div>
            <div className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold mb-3 text-purple-600">WhatsApp Share</h3>
              <p className="text-gray-600">Share invoice on WhatsApp Email or anywhere in one tap</p>
            </div>
            <div className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3 text-purple-600">10 Second Invoice</h3>
              <p className="text-gray-600">Fastest invoice generator in India. No more wasting time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Velora AI */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Why Velora AI?</h2>
          <div className="glass-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-purple-50">
                  <th className="px-6 py-4 text-left text-purple-600">Feature</th>
                  <th className="px-6 py-4 text-center text-gray-600">Others</th>
                  <th className="px-6 py-4 text-center text-purple-600 font-bold">Velora AI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-6 py-4">Fill details every time</td>
                  <td className="px-6 py-4 text-center text-red-500">❌</td>
                  <td className="px-6 py-4 text-center text-green-500">✅ Once only</td>
                </tr>
                <tr className="border-t">
                  <td className="px-6 py-4">AI screenshot reading</td>
                  <td className="px-6 py-4 text-center text-red-500">❌</td>
                  <td className="px-6 py-4 text-center text-green-500">✅ Yes</td>
                </tr>
                <tr className="border-t">
                  <td className="px-6 py-4">Any language input</td>
                  <td className="px-6 py-4 text-center text-red-500">❌</td>
                  <td className="px-6 py-4 text-center text-green-500">✅ Yes</td>
                </tr>
                <tr className="border-t">
                  <td className="px-6 py-4">No login needed</td>
                  <td className="px-6 py-4 text-center text-red-500">❌</td>
                  <td className="px-6 py-4 text-center text-green-500">✅ Yes</td>
                </tr>
                <tr className="border-t">
                  <td className="px-6 py-4">100% Free</td>
                  <td className="px-6 py-4 text-center text-red-500">❌</td>
                  <td className="px-6 py-4 text-center text-green-500">✅ Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Free Plan */}
      <section id="pricing" className="py-20 px-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-900">100% Free Forever</h2>
          <div className="glass-card p-8 bg-gradient-to-br from-purple-50 to-gold-50">
            <div className="text-6xl mb-6">💰</div>
            <h3 className="text-2xl font-bold mb-6 text-purple-600">Free Plan</h3>
            <div className="space-y-3 text-left max-w-md mx-auto mb-8">
              <div className="flex items-center">
                <span className="text-green-500 mr-3">✅</span>
                <span>3 Free Invoices Every Day</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-3">✅</span>
                <span>AI Screenshot Reading</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-3">✅</span>
                <span>Any Language Support</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-3">✅</span>
                <span>WhatsApp Share</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-3">✅</span>
                <span>No Login Required</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-3">✅</span>
                <span>No Credit Card Ever</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gold-600 mb-6">100% FREE FOREVER</div>
            <Link to="/setup" className="btn-gold text-lg px-8 py-4">
              Start Free Now
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-6">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-gold-500">⭐</span>)}
              </div>
              <p className="text-gray-600 mb-4 italic">"Pehle invoice banane mein 10 minute lagte the. Ab sirf 10 second!"</p>
              <div className="font-bold text-purple-600">- Ramesh Kumar, Delhi</div>
            </div>
            <div className="glass-card p-6">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-gold-500">⭐</span>)}
              </div>
              <p className="text-gray-600 mb-4 italic">"Screenshot upload karo aur invoice ready! Kamaal hai!"</p>
              <div className="font-bold text-purple-600">- Priya Sharma, Mumbai</div>
            </div>
            <div className="glass-card p-6">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-gold-500">⭐</span>)}
              </div>
              <p className="text-gray-600 mb-4 italic">"Tamil mein type kiya aur English PDF mil gaya! Amazing!"</p>
              <div className="font-bold text-purple-600">- Suresh Kumar, Chennai</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="glass-card p-6">
              <h3 className="font-bold text-purple-600 mb-2">Is Velora AI completely free?</h3>
              <p className="text-gray-600">Yes 100% free forever. 3 invoices daily no limits.</p>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold text-purple-600 mb-2">Do I need to create an account?</h3>
              <p className="text-gray-600">No login needed ever. Just open and start!</p>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold text-purple-600 mb-2">How does AI screenshot work?</h3>
              <p className="text-gray-600">Upload any photo - WhatsApp chat, visiting card, anything. AI reads and fills invoice automatically!</p>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold text-purple-600 mb-2">Which languages are supported?</h3>
              <p className="text-gray-600">Any language! Hindi Tamil Telugu Marathi Bengali - all work!</p>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold text-purple-600 mb-2">Does UPI payment work?</h3>
              <p className="text-gray-600">Your UPI ID shows with QR code. Client scans and pays instantly!</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 bg-gradient-to-br from-purple-100 to-gold-100">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Ready to Create Your First Invoice?</h2>
            <p className="text-xl text-gray-600 mb-8">Join thousands of Indian businesses</p>
            <Link to="/setup" className="btn-gold text-lg px-8 py-4">
              Start Free - No Login Needed
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-2xl font-bold mb-2">⚡ Velora AI</div>
            <div className="text-gray-400">India's Fastest Invoice Generator</div>
          </div>
          <div className="text-center mb-8">
            <div className="text-gray-400 mb-2">Made with ❤️ in India</div>
            <div className="flex justify-center space-x-6 text-sm">
              <a href="#" className="hover:text-purple-400 transition">Privacy</a>
              <a href="#" className="hover:text-purple-400 transition">Terms</a>
              <a href="#" className="hover:text-purple-400 transition">Contact</a>
            </div>
          </div>
          <div className="text-center text-gray-500 text-sm">
            Copyright 2025 Velora AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
