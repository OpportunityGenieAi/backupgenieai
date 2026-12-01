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
  storyTitle: string;
  story: string;         // about 70 words, based only on facts the student has confirmed
  facts: { label: string; value: string }[];
  photo: any;
}

export const HEROES: Hero[] = [
  {
    id: 'patience-agbo',
    storyTitle: 'Her story',
    story: "Patience Agbo is from Nigeria and is now continuing her studies at the University of Manitoba in Canada, supported by a fully funded scholarship. Her journey shows what becomes possible when a student looks beyond home for opportunities and applies with determination. A fully funded award removes the cost barrier to studying abroad and opens the door to a world-class education. Her story is proof that scholarships are within reach for African students.",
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
    storyTitle: 'Her story',
    story: "Joyce M. Chembo is a 23-year-old Kenyan and a beneficiary of the 2025/2026 Chevening Scholarship, the UK government's global scholarship programme. Chevening selects awardees from countries around the world, so her success shows that young Kenyans can compete for leading international opportunities. Joyce's story proves that age is no barrier. With clear goals, careful preparation and persistence, a talented student can earn a place to study in the United Kingdom.",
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
    storyTitle: 'His story',
    story: "Narendra Khan comes from Pakistan and has taken his place at the University of Dundee in Scotland, pursuing an international education far from home. His story shows that students from South Asia can find their way to respected universities abroad. Every journey begins with exploring opportunities, understanding the requirements and taking the first step. Narendra's path encourages students everywhere to research widely, prepare well and aim for their own place at a global university.",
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

// Success statistic. It stays HIDDEN while this is null.
// Only fill it in when you have real survey data, and describe it honestly, for example:
//   { value: '91%', label: 'of surveyed users reported securing a scholarship, admission or interview',
//     basis: 'Survey of 120 users, January to November 2026' }
export interface SuccessStat { value: string; label: string; basis: string }
export const SUCCESS_STAT: SuccessStat | null = null;
