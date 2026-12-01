// Our Heroes: only add a student here after they have agreed (in writing) to share their name, photo and story.
// Everything shown comes from this file, so keep it to facts the student has confirmed.
export interface Hero {
  id: string;
  name: string;
  country: string;
  flag: string;
  headline: string;      // short line shown on the card
  institution: string;
  destination: string;
  award: string;         // the scholarship / funding
  facts: { label: string; value: string }[];
  photo: any;
}

export const HEROES: Hero[] = [
  {
    id: 'patience-agbo',
    name: 'Patience Agbo',
    country: 'Nigeria',
    flag: '🇳🇬',
    headline: 'From Nigeria to Canada on a fully funded scholarship',
    institution: 'University of Manitoba',
    destination: 'Canada',
    award: 'Fully funded scholarship',
    facts: [
      { label: 'From', value: 'Nigeria' },
      { label: 'Studying at', value: 'University of Manitoba, Canada' },
      { label: 'Funding', value: 'Fully funded scholarship' },
    ],
    photo: require('../../assets/heroes/patience.jpg'),
  },
  {
    id: 'joyce-chembo',
    name: 'Joyce M. Chembo',
    country: 'Kenya',
    flag: '🇰🇪',
    headline: 'A 23-year-old Kenyan with a Chevening Scholarship to the UK',
    institution: 'United Kingdom',
    destination: 'United Kingdom',
    award: 'Chevening Scholarship 2025/2026',
    facts: [
      { label: 'From', value: 'Kenya' },
      { label: 'Age', value: '23' },
      { label: 'Scholarship', value: 'Chevening Scholarship 2025/2026' },
      { label: 'Destination', value: 'United Kingdom' },
    ],
    photo: require('../../assets/heroes/joyce.jpg'),
  },
  {
    id: 'narendra-khan',
    name: 'Narendra Khan',
    country: 'Pakistan',
    flag: '🇵🇰',
    headline: 'From Pakistan to the University of Dundee',
    institution: 'University of Dundee',
    destination: 'United Kingdom',
    award: 'International study',
    facts: [
      { label: 'From', value: 'Pakistan' },
      { label: 'University', value: 'University of Dundee' },
      { label: 'Destination', value: 'United Kingdom' },
    ],
    photo: require('../../assets/heroes/narendra.jpg'),
  },
];

export const SHARE_STORY_EMAIL = 'info@opportunitygenie.org';
export const SHARE_STORY_SUBJECT = 'My scholarship success story';
export const SHARE_STORY_BODY = [
  'Hello OpportunityGenie team,',
  '',
  'I would like to share my story.',
  '',
  'Name:',
  'Country:',
  'University or institution:',
  'Scholarship or internship secured:',
  'Destination country:',
  'How I discovered the opportunity:',
  'How OpportunityGenie AI helped me:',
  '',
  'I agree that OpportunityGenie AI may publish my name, photo and story in the app after review: YES / NO',
  '',
  '(Please attach a photo of yourself and, if you can, proof of your award.)',
].join('\n');
