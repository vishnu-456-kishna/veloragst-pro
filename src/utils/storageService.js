const STORAGE_KEYS = {
  FINGERPRINT: 'velora_fingerprint',
  PROFILE: 'velora_profile',
  INVOICES: 'velora_invoices',
  DAILY_PREFIX: 'velora_daily_'
}

export const storageService = {
  // Get or create browser fingerprint
  getFingerprint: () => {
    let fingerprint = localStorage.getItem(STORAGE_KEYS.FINGERPRINT)
    if (!fingerprint) {
      fingerprint = 'velora_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem(STORAGE_KEYS.FINGERPRINT, fingerprint)
    }
    return fingerprint
  },

  // Get today's daily count key
  getTodayKey: () => {
    const today = new Date().toDateString()
    return STORAGE_KEYS.DAILY_PREFIX + today
  },

  // Get daily invoice count
  getDailyCount: () => {
    const key = storageService.getTodayKey()
    return parseInt(localStorage.getItem(key) || '0')
  },

  // Increment daily count
  incrementDailyCount: () => {
    const key = storageService.getTodayKey()
    const currentCount = storageService.getDailyCount()
    const newCount = currentCount + 1
    localStorage.setItem(key, newCount.toString())
    return newCount
  },

  // Check if daily limit reached
  isDailyLimitReached: () => {
    return storageService.getDailyCount() >= 3
  },

  // Save business profile
  saveProfile: (profile) => {
    console.log('storageService - Saving profile:', profile)
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile))
    console.log('storageService - Profile saved to localStorage')
  },

  // Get business profile
  getProfile: () => {
    // Try velora_profile first (original key)
    let profile = localStorage.getItem(STORAGE_KEYS.PROFILE)
    console.log('storageService - Raw profile from localStorage (velora_profile):', profile)
    
    // If velora_profile doesn't exist, try businessProfile (fallback key)
    if (!profile) {
      profile = localStorage.getItem('businessProfile')
      console.log('storageService - Raw profile from localStorage (businessProfile):', profile)
    }
    
    const parsed = profile ? JSON.parse(profile) : null
    console.log('storageService - Parsed profile:', parsed)
    return parsed
  },

  // Save invoice
  saveInvoice: (invoice) => {
    const invoices = storageService.getInvoices()
    invoices.push(invoice)
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices))
    return invoice
  },

  // Get all invoices
  getInvoices: () => {
    const invoices = localStorage.getItem(STORAGE_KEYS.INVOICES)
    return invoices ? JSON.parse(invoices) : []
  },

  // Update invoice status
  updateInvoiceStatus: (invoiceId, status) => {
    const invoices = storageService.getInvoices()
    const index = invoices.findIndex(inv => inv.id === invoiceId)
    if (index !== -1) {
      invoices[index].status = status
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices))
    }
  },

  // Get invoice statistics
  getStats: () => {
    const invoices = storageService.getInvoices()
    const today = new Date()
    const currentMonth = today.getMonth()
    const currentYear = today.getFullYear()
    
    const totalInvoices = invoices.length
    const monthlyInvoices = invoices.filter(inv => {
      const invDate = new Date(inv.date)
      return invDate.getMonth() === currentMonth && invDate.getFullYear() === currentYear
    }).length
    
    const todayInvoices = invoices.filter(inv => {
      const invDate = new Date(inv.date)
      return invDate.toDateString() === today.toDateString()
    }).length

    return {
      total: totalInvoices,
      monthly: monthlyInvoices,
      today: todayInvoices
    }
  }
}
