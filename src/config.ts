// Every contact detail, URL and placeholder value on the site lives here.
// Values in [SQUARE BRACKETS] are placeholders still waiting for the real value.

export const SITE_URL = 'https://akadalms.com'

// Contact
export const PHONE_NUMBER = '234XXXXXXXXXX'
export const EMAIL_ADDRESS = 'hello@akadalms.com'
export const CITY = 'Lagos'

// WhatsApp: number in international format, without the plus sign
export const WHATSAPP_NUMBER = '234XXXXXXXXXX'
export const WHATSAPP_MESSAGE = "Hello, I'd like to know more about the Akada pilot."
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

// Copy placeholders
export const RESPONSE_TIME = '[RESPONSE TIME]'
export const PILOT_PRICE = '[PILOT PRICE]'
export const CONCURRENT_USERS_PER_HUB = '[CONCURRENT USERS PER HUB]'
export const HARDWARE_SCOPE = '[CONFIRM HARDWARE SCOPE]'

// Privacy policy (draft)
export const PRIVACY_URL = '/privacy'
export const COMPANY_NAME = '[COMPANY NAME]'
export const PRIVACY_EMAIL = '[EMAIL ADDRESS]'

// Environment
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() ?? ''
export const DEMO_URL = import.meta.env.VITE_DEMO_URL?.trim() ?? ''
