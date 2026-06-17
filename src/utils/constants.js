export const BUSINESS = {
  name: "RUDRA SELF DRIVE CAR'S",
  shortName: 'Rudra Self Drive',
  tagline: 'Drive More, Pay Less, Live More!',
  phone: '9666952520',
  phoneIntl: '+919666952520',
  whatsapp: '919666952520',
  attachmentPhone: '9666952523',
  attachmentPhoneIntl: '+919666952523',
  attachmentWhatsapp: '919666952523',
  emails: ['saikiranpeddapuram@gmail.com', 'Rudraselfdrivecars9@gmail.com'],
  startingPrice: 999,
  address: {
    line1: 'Police Station Back Side',
    line2: 'Vivekanand Nagar Colony',
    area: 'Medipally',
    city: 'Hyderabad',
    pincode: '500098',
    state: 'Telangana',
    country: 'India',
  },
  mapsEmbed:
    'https://www.google.com/maps?q=Medipally,Hyderabad,Telangana%20500098&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Medipally+Hyderabad+500098',
}

export const WHATSAPP_LINK = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
  "Hi Rudra Self Drive Cars! I'd like to book a self-drive car. Please share availability."
)}`

export const CALL_LINK = `tel:${BUSINESS.phoneIntl}`

export const ATTACHMENT_CALL_LINK = `tel:${BUSINESS.attachmentPhoneIntl}`

export const ATTACHMENT_WHATSAPP_LINK = `https://wa.me/${BUSINESS.attachmentWhatsapp}?text=${encodeURIComponent(
  "Hi! I want to attach my car to the Rudra Self Drive Cars fleet. Please share the details and requirements."
)}`

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
