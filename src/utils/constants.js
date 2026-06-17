// Central business information for Rudra Self Drive Cars
export const BUSINESS = {
  name: "RUDRA SELF DRIVE CAR'S",
  shortName: 'Rudra Self Drive',
  tagline: 'Drive More, Pay Less, Live More!',
  phone: '9666651858',
  phoneIntl: '+919666651858',
  whatsapp: '919666651858',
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

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
