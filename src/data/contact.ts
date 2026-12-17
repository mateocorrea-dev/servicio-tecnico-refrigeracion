export const businessContact = {
  whatsappNumber: '573128584320',
  phoneNumber: '',
}

const phoneDigits = businessContact.phoneNumber.replace(/\D/g, '')
const whatsappDigits = businessContact.whatsappNumber.replace(/\D/g, '')

export const phoneHref = phoneDigits
  ? `tel:${businessContact.phoneNumber.trim().startsWith('+') ? '+' : ''}${phoneDigits}`
  : undefined

export const whatsappHref = whatsappDigits ? `https://wa.me/${whatsappDigits}` : undefined
