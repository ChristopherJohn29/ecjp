// Centralized SEO metadata per section/view.
// Update titles/descriptions to match business messaging.

export const BASE_URL = 'https://eastcoastjunkpros.com'; // TODO: confirm production URL

export const seoMeta = {
  home: {
    title: 'Triangle & North Carolina Junk Removal | East Coast Junk Pros',
    description: 'Fast, eco-friendly junk removal in Raleigh, Durham, Chapel Hill, Cary & Apex NC. Same & next-day pickups, transparent pricing, residential & commercial hauling.',
    ogTitle: 'Triangle & NC Junk Removal | East Coast Junk Pros',
    ogDescription: 'Same & next-day junk removal across Raleigh, Durham, Chapel Hill and the North Carolina Triangle. Volume-based pricing. Eco-friendly & professional.',
    ogImage: '/images/image1.webp',
    twitterImage: '/images/image1.webp',
    canonicalPath: '/'
  },
  why: {
    title: 'Why Choose East Coast Junk Pros | Trusted NC Junk Removal',
    description: 'Licensed, insured, eco-conscious junk removal with fast scheduling, transparent pricing, and a courteous local crew serving the Triangle.',
    ogTitle: 'Why NC Homeowners Trust East Coast Junk Pros',
    ogDescription: 'Discover what sets our junk removal team apart—speed, transparency, sustainability, and 5-star service across Raleigh, Durham, and Chapel Hill.',
    ogImage: '/images/image7.webp',
    twitterImage: '/images/image7.webp',
    canonicalPath: '/why-us'
  },
  services: {
    title: 'Junk Removal Services in Raleigh, Durham, Chapel Hill & NC',
    description: 'Residential and commercial junk hauling, cleanouts, construction debris, yard waste, furniture & appliance removal across North Carolina. Same/next-day service.',
    ogTitle: 'North Carolina Junk Removal Services | East Coast Junk Pros',
    ogDescription: 'From single-item pickup to full property cleanouts—fast, eco-conscious hauling across the Triangle and central NC.',
    ogImage: '/images/image3.webp',
    twitterImage: '/images/image3.webp',
    canonicalPath: '/services'
  },
  pricing: {
    title: 'North Carolina Junk Removal Pricing | Volume-Based Rates',
    description: 'Transparent pricing confirmed on-site anywhere we operate in NC. Single item to full truckload. Free no-obligation estimates.',
    ogTitle: 'NC Junk Removal Pricing',
    ogDescription: 'Clear, upfront pricing—only pay for the space your items occupy in the truck across North Carolina.',
    ogImage: '/images/image5.webp',
    twitterImage: '/images/image5.webp',
    canonicalPath: '/pricing'
  },
  process: {
    title: 'How North Carolina Junk Removal Works | East Coast Junk Pros',
    description: 'Call or text, on-site quote, we remove & load, and dispose responsibly for NC homes, rentals & job sites. Easy and efficient from start to finish.',
    ogTitle: 'How NC Junk Removal Works',
    ogDescription: 'Fast scheduling, upfront quotes, full-service loading, and eco-friendly disposal across the Triangle.',
    ogImage: '/images/image7.webp',
    twitterImage: '/images/image7.webp',
    canonicalPath: '/process'
  },
  areas: {
    title: 'Service Areas | Raleigh, Durham, Chapel Hill and North Carolina',
    description: 'Full-service junk removal across the Triangle including Cary, Apex, Morrisville, Holly Springs, Wake Forest, Garner, Clayton & more NC towns.',
    ogTitle: 'NC Areas We Serve',
    ogDescription: 'Reliable local junk hauling across Wake, Durham, Orange, Johnston & Chatham Counties.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/areas'
  },
  reviews: {
    title: 'Customer Reviews for NC Junk Removal | East Coast Junk Pros',
    description: 'Real customer feedback on fast response times, professionalism, and clean results throughout North Carolina.',
    ogTitle: 'What NC Customers Say',
    ogDescription: 'Consistently highly rated for fast, courteous, eco-conscious service in the Triangle.',
    ogImage: '/images/image2.webp',
    twitterImage: '/images/image2.webp',
    canonicalPath: '/reviews'
  },
  faq: {
    title: 'Junk Removal FAQs for NC | Pricing, Scheduling, Disposal',
    description: 'Answers to common questions about costs, scheduling, what we take, and how we dispose of items across North Carolina.',
    ogTitle: 'Frequently Asked Questions (NC)',
    ogDescription: 'Everything you need to know about booking, pricing, and responsible disposal for junk removal in NC.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/faq'
  },
  cta: {
    title: 'Get a Free North Carolina Junk Removal Estimate',
    description: 'Call, text photos, or book online for a fast, no-obligation quote anywhere in NC we serve.',
    ogTitle: 'Ready for a Clutter-Free Space in NC?',
    ogDescription: 'Same & next-day availability. Licensed, insured, and eco-conscious across North Carolina.',
    ogImage: '/images/image4.webp',
    twitterImage: '/images/image4.webp',
    canonicalPath: '/cta'
  },
  blog: {
    title: 'Junk Removal Blog | Tips & Guides | East Coast Junk Pros',
    description: 'Expert junk removal tips, eco-friendly disposal advice, and answers to common hauling questions across North Carolina.',
    ogTitle: 'Junk Removal Tips & Guides',
    ogDescription: 'Get practical junk removal advice, service checklists, and eco-friendly disposal tips from East Coast Junk Pros.',
    ogImage: '/images/image6.webp',
    twitterImage: '/images/image6.webp',
    canonicalPath: '/blog'
  },
  privacy: {
    title: 'Privacy Policy | East Coast Junk Pros',
    description: 'Learn how East Coast Junk Pros collects, uses, and protects your personal information. Read our privacy practices and your rights.',
    ogTitle: 'Privacy Policy | East Coast Junk Pros',
    ogDescription: 'Our commitment to protecting your personal data. Read how we collect, use, and safeguard information.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/privacy'
  },
  terms: {
    title: 'Terms and Conditions | East Coast Junk Pros',
    description: 'Read the terms and conditions for using East Coast Junk Pros services, including pricing, cancellations, responsibilities, and liability.',
    ogTitle: 'Terms and Conditions | East Coast Junk Pros',
    ogDescription: 'Service terms including estimates, cancellations, responsibilities, and liability.',
    ogImage: '/images/logo.webp',
    twitterImage: '/images/logo.webp',
    canonicalPath: '/terms'
  }
};

export function buildCanonical(path){
  const base = BASE_URL?.replace(/\/$/, '') || '';
  if(!path) return base + '/';
  return base + (path.startsWith('/') ? path : `/${path}`);
}
