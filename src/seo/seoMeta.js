// Centralized SEO metadata per section/view.
// Update titles/descriptions to match business messaging.

export const BASE_URL = 'https://eastcoastjunkpros.com'; // TODO: confirm production URL

export const seoMeta = {
  home: {
    title: 'Triangle Area Junk Removal | East Coast Junk Pros',
    description: 'Fast, eco-friendly junk removal in Raleigh, Durham & Chapel Hill. Same & next-day pickups, transparent pricing, residential & commercial hauling.',
    ogTitle: 'Triangle Area Junk Removal | East Coast Junk Pros',
    ogDescription: 'Same & next-day junk removal across Raleigh, Durham & Chapel Hill. Volume-based pricing. Eco-friendly & professional.',
    ogImage: '/images/image1.webp',
    twitterImage: '/images/image1.webp',
    canonicalPath: '/'
  },
  services: {
    title: 'Junk Removal Services in Raleigh, Durham & Chapel Hill',
    description: 'Residential and commercial junk hauling, cleanouts, construction debris, yard waste, furniture & appliance removal. Same/next-day service.',
    ogTitle: 'Junk Removal Services | East Coast Junk Pros',
    ogDescription: 'From single-item pickup to full property cleanouts—fast, eco-conscious hauling across the Triangle.',
    ogImage: '/images/image3.webp',
    twitterImage: '/images/image3.webp',
    canonicalPath: '/#services'
  },
  pricing: {
    title: 'Junk Removal Pricing | Upfront Volume-Based Rates',
    description: 'Transparent pricing confirmed on-site. Single item to full truckload. Free no-obligation estimates.',
    ogTitle: 'Junk Removal Pricing',
    ogDescription: 'Clear, upfront pricing—only pay for the space your items occupy in the truck.',
    ogImage: '/images/image5.webp',
    twitterImage: '/images/image5.webp',
    canonicalPath: '/#pricing'
  },
  process: {
    title: 'How Junk Removal Works | East Coast Junk Pros',
    description: 'Call or text, on-site quote, we remove & load, and dispose responsibly. Easy and efficient from start to finish.',
    ogTitle: 'How It Works',
    ogDescription: 'Fast scheduling, upfront quotes, full-service loading, and eco-friendly disposal.',
    ogImage: '/images/image7.webp',
    twitterImage: '/images/image7.webp',
    canonicalPath: '/#process'
  },
  areas: {
    title: 'Service Areas | Raleigh, Durham, Chapel Hill and Beyond',
    description: 'Full-service junk removal across the Triangle including Cary, Apex, Morrisville, Holly Springs and Wake Forest.',
    ogTitle: 'Areas We Serve',
    ogDescription: 'Reliable local junk hauling across Wake, Durham & Orange Counties.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/#areas'
  },
  reviews: {
    title: 'Customer Reviews | East Coast Junk Pros',
    description: 'Real customer feedback on fast response times, professionalism, and clean results.',
    ogTitle: 'What Customers Say',
    ogDescription: 'Consistently highly rated for fast, courteous, eco-conscious service.',
    ogImage: '/images/image2.webp',
    twitterImage: '/images/image2.webp',
    canonicalPath: '/#reviews'
  },
  faq: {
    title: 'Junk Removal FAQs | Pricing, Scheduling, Disposal',
    description: 'Answers to common questions about costs, scheduling, what we take, and how we dispose of items.',
    ogTitle: 'Frequently Asked Questions',
    ogDescription: 'Everything you need to know about booking, pricing, and responsible disposal.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/#faq'
  },
  cta: {
    title: 'Get a Free Junk Removal Estimate',
    description: 'Call, text photos, or book online for a fast, no-obligation quote today.',
    ogTitle: 'Ready for a Clutter-Free Space?',
    ogDescription: 'Same & next-day availability. Licensed, insured, and eco-conscious.',
    ogImage: '/images/image4.webp',
    twitterImage: '/images/image4.webp',
    canonicalPath: '/#cta'
  },
  privacy: {
    title: 'Privacy Policy | East Coast Junk Pros',
    description: 'Learn how East Coast Junk Pros collects, uses, and protects your personal information. Read our privacy practices and your rights.',
    ogTitle: 'Privacy Policy | East Coast Junk Pros',
    ogDescription: 'Our commitment to protecting your personal data. Read how we collect, use, and safeguard information.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/#privacy'
  },
  terms: {
    title: 'Terms and Conditions | East Coast Junk Pros',
    description: 'Read the terms and conditions for using East Coast Junk Pros services, including pricing, cancellations, responsibilities, and liability.',
    ogTitle: 'Terms and Conditions | East Coast Junk Pros',
    ogDescription: 'Service terms including estimates, cancellations, responsibilities, and liability.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/#terms'
  }
};

export function buildCanonical(path){
  const base = BASE_URL?.replace(/\/$/, '') || '';
  if(!path) return base + '/';
  return base + (path.startsWith('/') ? path : `/${path}`);
}
