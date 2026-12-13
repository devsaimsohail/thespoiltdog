// Every contact fact lives here. Anything marked `confirm` renders a visible
// [CONFIRM …] tag on the page until the client answers it; set it to null when done.

export interface Location {
  id: 'campbelltown' | 'elizabeth-vale';
  name: string;
  street: string | null;
  suburb: string;
  state: 'SA';
  postcode: string | null;
  hours: string | null;
  confirm: string | null;
  photo: string;
}

export const site = {
  name: 'The Spoilt Dog — Styled by Elisa',
  short: 'The Spoilt Dog',
  owner: 'Elisa',
  title: 'Dog Grooming in Campbelltown, Adelaide | The Spoilt Dog – Styled by Elisa',
  description:
    'Breed-profile grooming by Elisa: 24+ years behind the clippers, a lifetime of showing and breeding poodles and German shepherds. Campbelltown and Elizabeth Vale, Adelaide.',
  ownWords: '24+ years styling. Breed profile groomer. Dog lover. German shepherd and poodle exhibitor/breeder.',

  phone: { display: '0473 228 494', tel: '+61473228494', href: 'tel:+61473228494' },
  email: {
    address: 'thespoiltdog1@gmail.com',
    confirm: 'this is the public booking email' as string | null,
  },

  social: {
    facebook: 'https://www.facebook.com/thespoiltdogprospect',
    instagram: null as string | null, // [CONFIRM whether one exists]; omitted until then
  },

  maps: {
    url: 'https://maps.google.com/?cid=13457714634931691713',
    embed: 'https://maps.google.com/maps?q=-34.8801,138.6677&z=16&output=embed',
    lat: -34.8801,
    lng: 138.6677,
  },

  rating: {
    google: { score: '4.5', count: 100 },
    facebook: { recommend: 98, count: 38 },
  },

  // Google, Campbelltown listing
  hours: {
    display: 'Mon–Fri 9am–4pm',
    short: 'Mon–Fri',
    schema: 'Mo-Fr 09:00-16:00',
    confirm: 'hours, and per location' as string | null,
  },

  locations: [
    {
      id: 'campbelltown',
      name: 'Campbelltown',
      street: 'Shop 6/36 Hambledon Rd',
      suburb: 'Campbelltown',
      state: 'SA',
      postcode: '5074',
      hours: 'Mon–Fri 9am–4pm · Sat & Sun closed',
      confirm: 'which days Elisa is here',
      photo: 'venue-campbelltown',
    },
    {
      id: 'elizabeth-vale',
      name: 'Elizabeth Vale',
      street: null,
      suburb: 'Elizabeth Vale',
      state: 'SA',
      postcode: null,
      hours: null,
      confirm: 'address, days and hours',
      photo: 'venue-elizabeth-vale',
    },
  ] satisfies Location[],

  // From the Google listing
  access: ['Wheelchair-accessible parking', 'LGBTQ+ friendly'],

  // Google review topics, with counts as shown on the listing
  topics: [
    { label: 'dog-friendly', count: 5 },
    { label: 'great communication', count: 3 },
    { label: 'grooming skills', count: 2 },
    { label: 'nail clipping', count: 2 },
  ],
} as const;
