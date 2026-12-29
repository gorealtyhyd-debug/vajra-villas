// Central SEO / GEO config for Vajra Villas by Vajra Builders & Developers.
export const SITE = {
  name: 'Vajra Villas',
  brandShort: 'Vajra',
  tagline: 'Luxury Villas in Ganapur, Hyderabad',
  alternateNames: [
    'Vajra Villas Ganapur',
    'Vajra Builders Villas',
    'Vajra Builders & Developers',
    'Vajra Ganapur Villas',
    'Vajra Luxury Villas Hyderabad',
  ],
  legalName: 'Vajra Builders & Developers',
  url: 'https://vajravillas.com',
  title: 'Vajra Villas | Luxury G+2 Villas in Ganapur, Hyderabad | Vajra Builders',
  description:
    'Vajra Villas by Vajra Builders & Developers: 339 independent G+2 triplex luxury villas on 50+ acres with private elevators, home theatres, and two clubhouses in Ganapur, Hyderabad. Plots 267 & 300 sq. yds (4,200 – 4,875 sft).',
  keywords: [
    'Vajra',
    'Vajra Villas',
    'Vajra Builders',
    'Vajra Builders & Developers',
    'Vajra Ganapur',
    'Vajra Villas Ganapur',
    'Vajra Villas Hyderabad',
    'villas in Ganapur',
    'villas in Patighanpur',
    'luxury villas Hyderabad',
    'gated community villas Hyderabad',
    '267 sq yds villas Hyderabad',
    '300 sq yds villas Hyderabad',
    'G+2 villas with lift Hyderabad',
    'east facing villas Hyderabad',
    'west facing villas Hyderabad',
    'triplex villas Hyderabad',
    'new villa projects Hyderabad 2026',
  ],
  phone: '+91-00000-00000',
  email: 'info@thevajra.in',
  rera: '', // TS RERA registration number
  address: {
    streetAddress: 'Ganapur',
    addressLocality: 'Ganapur',
    addressRegion: 'Telangana',
    subregion: 'Hyderabad',
    postalCode: '502319',
    addressCountry: 'IN',
  },
  geo: { latitude: 17.5063979, longitude: 78.2419578 },
  mapQuery: '17.5063979,78.2419578',
  mapsUrl: 'https://maps.app.goo.gl/E7ZzXFxzZ726wSA88?g_st=ic',
  ogImage: '/assets/images/villas/villa-267-east.jpg',
  crmWebhookUrl: 'https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/bKY9JFdX',
  form: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '',
  },
  whatsapp: '910000000000',
  locale: 'en_IN',
} as const;

export const mapEmbedUrl = () =>
  `https://maps.google.com/maps?q=${SITE.geo.latitude},${SITE.geo.longitude}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
export const mapLinkUrl = () =>
  SITE.mapsUrl || `https://maps.google.com/?q=${SITE.geo.latitude},${SITE.geo.longitude}`;
