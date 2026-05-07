const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'your-api-key-here'

const businessPrompt = `Extract business details from this image. Return ONLY valid JSON no markdown:
{
  "business_name": "",
  "owner_name": "",
  "phone": "",
  "email": "",
  "address": "",
  "city": "",
  "state": "",
  "pincode": "",
  "gst_number": "",
  "upi_id": "",
  "bank_name": "",
  "account_number": "",
  "ifsc_code": ""
}`

const clientPrompt = `Extract client and invoice details from this image.
The image may contain text in any Indian language like Hindi, Tamil, Telugu, Marathi, Bengali.
Extract and translate to English. Return ONLY valid JSON:
{
  "client_name": "",
  "client_phone": "",
  "client_email": "",
  "client_address": "",
  "client_gst": "",
  "items": [{
    "description": "",
    "quantity": 1,
    "rate": 0,
    "gst_percent": 18
  }]
}`

export async function extractFromImage(base64Image, type = 'client') {
  try {
    const prompt = type === 'business' ? businessPrompt : clientPrompt
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [
              { 
                inline_data: { 
                  mime_type: 'image/jpeg', 
                  data: base64Image 
                }
              },
              { text: prompt }
            ]
          }]
        })
      }
    )
    
    if (!response.ok) {
      throw new Error('Failed to extract data from image')
    }
    
    const data = await response.json()
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
    const clean = text.replace(/```json|```/g, '').trim()
    
    try {
      return JSON.parse(clean)
    } catch (parseError) {
      console.error('Failed to parse AI response:', clean)
      return type === 'business' ? {} : { items: [] }
    }
  } catch (error) {
    console.error('Gemini API error:', error)
    throw error
  }
}
