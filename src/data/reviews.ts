// Verbatim review text (emojis removed only). [CONFIRM client is happy to feature them]
// Older reviews exist: swap in newer ones the client chooses.

export interface Review {
  id: string;
  name: string;
  /** breed or context, only where the review itself says so */
  breed: string | null;
  text: string;
  reply: string | null;
}

/** Shown large, as the section's pull-quote (Meg R.). Two sentences only. */
export const pullQuote = {
  name: 'Meg R.',
  breed: 'Puppy',
  text: 'Absolutely thrilled with the cut. He looks delightful.',
};

/** The score cards in the hand. */
export const reviews: Review[] = [
  {
    id: 'yan',
    name: 'Yan W.',
    breed: null,
    text: 'We’ve been going there for 5yrs. Lovely people with highest grooming skills in Adelaide. And the doggies love their place too.',
    reply: 'And we love you guys. Thank you for the great review Yan xx',
  },
  {
    id: 'jo',
    name: 'Jo C.',
    breed: 'Westie',
    text: 'Am absolutely thrilled with Sage Blossom’s cut and style. Elisa did a wonderful job with my very sassy young Westie (and gave me some great advice!). Many thanks. We will definitely be back!!!',
    reply: 'she will mature into a lovely little lady with a wonderful mum like yourself. See you soon x',
  },
  {
    id: 'cj',
    name: 'CJ Y.',
    breed: 'Puppy, first groom',
    text: 'Brought my puppy Frankie to the Spoilt Dog for his first groom and couldn’t be happier. He was so comfortable when we picked him up and looks like they really take care of their clients.',
    reply: null,
  },
  {
    id: 'shannon',
    name: 'Shannon O.',
    breed: 'King Charles Cavalier',
    text: 'When you finally find a Dog Groomer who listens to you and knows how to groom a King Charles Cavalier … the place is welcoming, the staff understanding',
    reply: null,
  },
];
