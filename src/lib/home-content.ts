// Fallback content shown until the homepage-content tables have been set up.
export const TRUST_POINTS = [
  { icon: 'support', title: '24/7 support', text: 'Questions about an order or a size? We are here around the clock.' },
  { icon: 'delivery', title: 'Delivery in 2 days', text: 'Dispatched within 24 hours and at your door in about 2 days.' },
  { icon: 'cod', title: 'Cash on delivery', text: 'Pay when your order arrives, anywhere in Pakistan.' },
  { icon: 'quality', title: 'Tarnish-resistant', text: '18K gold plating made to keep its shine through daily wear.' },
] as const;

export type Testimonial = {
  id?: number;
  name: string;
  city: string;
  quote: string;
  item: string;
  sort_order?: number;
  is_active?: number;
};

export type FAQ = {
  id?: number;
  q: string;
  a: string;
  sort_order?: number;
  is_active?: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Areeba K.',
    city: 'Lahore',
    quote: 'I built my paperclip bracelet with five charms and it arrived in a velvet box, every charm exactly where I placed it.',
    item: 'Custom bracelet, size M',
  },
  {
    name: 'Zoya M.',
    city: 'Karachi',
    quote: 'Wore my silver curb bracelet all summer, humidity and all. No tarnish so far, and the size S fits perfectly.',
    item: 'Chunky curb silver, size S',
  },
  {
    name: 'Hira S.',
    city: 'Islamabad',
    quote: 'Ordered the kundan choker and a pearl bracelet for my sister’s birthday. It felt like opening a boutique order.',
    item: 'Kundan choker and pearl bracelet',
  },
];

export const FAQS: FAQ[] = [
  {
    q: 'Will the jewelry tarnish or turn my skin green?',
    a: 'Our pieces use tarnish-resistant 18K gold, rose gold and rhodium plating over stainless steel and brass. Keep them away from perfume and harsh chemicals and the shine lasts much longer.',
  },
  {
    q: 'How do I choose between sizes S, M and L?',
    a: 'S fits 15–16 cm wrists, M fits 17–18 cm and L fits 19–20 cm. Every custom chain also comes with a 2 cm adjustable extender.',
  },
  {
    q: 'Will my charms arrive in the order I designed?',
    a: 'Yes. Our studio receives a diagram of your bracelet with the chain finish, link style, size and the left-to-right position of every charm, and we assemble it exactly that way.',
  },
  {
    q: 'How long does delivery take, and how do I pay?',
    a: 'Custom bracelets are assembled within 24 hours and delivered in about 2 days. You pay in cash when the parcel arrives, anywhere in Pakistan.',
  },
];
