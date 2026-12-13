// Only the services the business's own words and reviews support.
// [CONFIRM the full service list, bath/tidy/de-shed offerings, prices, appointment
// lengths, breeds/sizes served, vaccination requirements, cancellation policy]
// Where price/duration is null the page shows "Ask Elisa".

export interface Service {
  id: string;
  no: string;
  title: string;
  /** a word of the title set in italic */
  em?: string;
  body: string;
  confirm: string | null;
  price: string | null;
  duration: string | null;
  photo: string;
  photoLabel: string;
}

export const services: Service[] = [
  {
    id: 'breed-profile',
    no: '01',
    title: 'Breed-profile grooming',
    em: 'profile',
    body: 'Cut to the profile your breed is known for, finished the way it would be for the ring. For poodles, doodles and everything with a coat worth showing off.',
    confirm: 'exact breeds',
    price: null,
    duration: null,
    photo: 'service-1',
    photoLabel: 'wire fox terrier in a breed trim',
  },
  {
    id: 'styling',
    no: '02',
    title: 'Styling & haircuts',
    em: 'Styling',
    body: 'A cut chosen with you, for your dog’s coat, lifestyle and how much brushing you really have time for.',
    confirm: null,
    price: null,
    duration: null,
    photo: 'service-2',
    photoLabel: 'a fresh lifestyle cut',
  },
  {
    id: 'puppy',
    no: '03',
    title: 'Puppy’s first groom',
    em: 'first',
    body: 'A gentle first visit, so grooming is something they learn to enjoy.',
    confirm: null,
    price: null,
    duration: null,
    photo: 'service-3',
    photoLabel: 'puppy on the table, first visit',
  },
  {
    id: 'nails',
    no: '04',
    title: 'Nail clipping',
    em: 'Nail',
    body: 'A quick tidy between grooms.',
    confirm: 'whether walk-in',
    price: null,
    duration: null,
    photo: 'service-4',
    photoLabel: 'paws, nails freshly done',
  },
];

export const ASK = 'Ask Elisa';
