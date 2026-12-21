export const PRIMARY_CTA_LABEL = 'Watch the Free Training';
export const PRIMARY_CTA_URL = 'https://apply.theknownclub.com/watch';

export const NAV_LINKS = [
  { label: 'Training', href: '#training' },
  { label: 'Story', href: '#story' },
  { label: 'The Known Club', href: '#system' },
  { label: 'Results', href: '#results' },
  { label: 'Academy', href: '#ecosystem' },
  { label: 'YouTube', href: '#media' },
];

export const PRESS_LOGOS = [
  { name: 'Forbes', style: 'tracking-[0.06em] font-bold' },
  { name: 'AdAge', style: 'tracking-[-0.04em] font-extrabold' },
  { name: 'Inc.', style: 'tracking-[-0.03em] font-extrabold' },
  { name: 'Entrepreneur', style: 'tracking-[-0.02em] font-bold' },
  { name: 'HubSpot', style: 'tracking-[-0.03em] font-bold' },
  { name: 'LinkedIn News', style: 'tracking-[-0.02em] font-semibold' },
  { name: 'LinkedIn Top Voice', style: 'tracking-[-0.02em] font-medium' },
  { name: 'Semrush', style: 'tracking-[0.02em] font-bold' },
  { name: 'Lovable', style: 'tracking-[-0.03em] font-bold' },
  { name: 'University of Exeter', style: 'tracking-[0.01em] font-medium' },
];

export const BORING_NICHES = [
  'accounting',
  'logistics',
  'HVAC',
  'legal',
  'manufacturing',
  'cybersecurity',
  'recruitment',
];

export interface LinkedInPostSample {
  id: string;
  author: string;
  headline: string;
  avatarLabel: string;
  body: string[];
  impressions: number;
  likes: number;
  comments: number;
  reposts: number;
  timeAgo: string;
  nicheTag?: string;
  isPlaceholder?: boolean;
}

export const HERO_POSTS: LinkedInPostSample[] = [
  {
    id: 'hero-1',
    author: 'Lara Acosta',
    headline: 'Forbes 30 Under 30 · Founder, The Known Club',
    avatarLabel: 'LA',
    body: [
      'In May 2022 I deleted my LinkedIn.',
      'No safety net. Zero followers.',
      'Three years later, LinkedIn built three businesses.',
      'The secret? Specific outcomes beat generic advice.',
    ],
    impressions: 184240,
    likes: 3412,
    comments: 428,
    reposts: 196,
    timeAgo: '2d',
  },
  {
    id: 'hero-2',
    author: 'Lara Acosta',
    headline: '#1 UK Female LinkedIn Creator · Investor',
    avatarLabel: 'LA',
    body: [
      'Your niche is not too boring.',
      'Founders who think that are usually sitting on the easiest lane on LinkedIn.',
    ],
    impressions: 96480,
    likes: 1840,
    comments: 215,
    reposts: 88,
    timeAgo: '5d',
  },
  {
    id: 'hero-3',
    author: 'Lara Acosta',
    headline: 'Founder, LA Digital & Literally Academy',
    avatarLabel: 'LA',
    body: [
      'LinkedIn is the biggest networking conference in the world that never sleeps.',
      'Stop handing out flyers. Start sharing one honest story a day.',
    ],
    impressions: 142910,
    likes: 2790,
    comments: 312,
    reposts: 154,
    timeAgo: '1w',
  },
];

export const NICHE_POST_CARDS: LinkedInPostSample[] = [
  {
    id: 'niche-acc',
    author: 'Replace: Client Name',
    headline: 'Managing Partner · Accounting Firm',
    avatarLabel: 'AC',
    nicheTag: 'Accounting',
    isPlaceholder: true,
    body: [
      'A founder brought us a messy spreadsheet three weeks before year-end.',
      'Here is the one cash-flow habit that saved their Q4 runway.',
    ],
    impressions: 41200,
    likes: 412,
    comments: 64,
    reposts: 19,
    timeAgo: '3d',
  },
  {
    id: 'niche-log',
    author: 'Replace: Client Name',
    headline: 'Director · Freight & Logistics',
    avatarLabel: 'LG',
    nicheTag: 'Logistics',
    isPlaceholder: true,
    body: [
      'Everyone blames freight rates. Almost nobody audits their dock wait times.',
      'One Tuesday morning call uncovered six weeks of wasted margin.',
    ],
    impressions: 58900,
    likes: 618,
    comments: 82,
    reposts: 34,
    timeAgo: '4d',
  },
  {
    id: 'niche-hvac',
    author: 'Replace: Client Name',
    headline: 'Founder · Commercial HVAC',
    avatarLabel: 'HV',
    nicheTag: 'HVAC',
    isPlaceholder: true,
    body: [
      'Nobody posts about rooftop air units on LinkedIn.',
      'Which is why facility managers actually stop scrolling when we do.',
    ],
    impressions: 34700,
    likes: 329,
    comments: 47,
    reposts: 11,
    timeAgo: '1w',
  },
  {
    id: 'niche-cyb',
    author: 'Replace: Client Name',
    headline: 'Principal · Cybersecurity Advisory',
    avatarLabel: 'CS',
    nicheTag: 'Cybersecurity',
    isPlaceholder: true,
    body: [
      'Your board does not want another jargon deck.',
      'They want one clear question to ask before approving a new vendor.',
    ],
    impressions: 67300,
    likes: 794,
    comments: 109,
    reposts: 45,
    timeAgo: '6d',
  },
  {
    id: 'niche-mfg',
    author: 'Replace: Client Name',
    headline: 'COO · Precision Manufacturing',
    avatarLabel: 'MF',
    nicheTag: 'Manufacturing',
    isPlaceholder: true,
    body: [
      'Three buyers messaged us last month from a single shop-floor story.',
      'Zero cold emails. Just showing how we actually run QA.',
    ],
    impressions: 52100,
    likes: 504,
    comments: 71,
    reposts: 28,
    timeAgo: '2w',
  },
  {
    id: 'niche-rec',
    author: 'Replace: Client Name',
    headline: 'Founder · Executive Recruitment',
    avatarLabel: 'RC',
    nicheTag: 'Recruitment',
    isPlaceholder: true,
    body: [
      'Why great candidates ignore your InMail — and the two sentences that actually get replies.',
    ],
    impressions: 74500,
    likes: 882,
    comments: 136,
    reposts: 52,
    timeAgo: '1w',
  },
];

export const TRAINING_DISCOVERIES = [
  {
    num: '01',
    title: 'Why posting more is the slowest way to grow',
    body: 'And what business owners getting inbound clients on LinkedIn actually do instead of chasing the daily treadmill.',
  },
  {
    num: '02',
    title: 'Reach buyers without spending hours writing',
    body: 'How to structure your week so your posts land in front of the exact people who buy — while you run your company.',
  },
  {
    num: '03',
    title: 'Posts written to sound like you, not AI',
    body: 'The voice-capture workflow my team uses to turn short personal stories into sharp, human LinkedIn posts.',
  },
  {
    num: '04',
    title: 'Why a “boring” niche is your unfair edge',
    body: 'Less noise, sharper specificity, higher buyer intent. What feels dull to you is usually wide open on the feed.',
  },
  {
    num: '05',
    title: 'Inside the 1 million impressions guarantee',
    body: 'Exactly what counts, how we track it, and what happens if we do not hit 1,000,000 impressions in writing.',
  },
];

export const GUARANTEE_TILES = [
  {
    title: 'What counts',
    body: 'Organic LinkedIn impressions tracked directly from your creator analytics across posts produced inside The Known Club engagement.',
    flag: 'confirm terms',
  },
  {
    title: "What if you don't hit it",
    body: 'We stand behind the number in writing. If you do not reach 1,000,000 impressions under the agreed program scope, you pay nothing.',
    flag: 'confirm terms',
  },
  {
    title: 'Why we can offer this',
    body: 'We do not guess what works. The same system behind three businesses and 5,000+ people helped runs every client calendar.',
    flag: 'confirm terms',
  },
];

export const TIMELINE_PANELS = [
  {
    year: '2022',
    month: 'May 2022',
    title: 'Deleted everything. Started from zero.',
    body: 'I wiped my LinkedIn profile and decided to build in public with one rule: share honest lessons, not polished corporate fluff.',
    slotLabel: 'Replace: May 2022 restart photo',
    milestoneAuthor: 'Lara Acosta',
    milestoneText: 'Day 1. Zero followers. Let’s see what happens when you show up like a real person.',
    milestoneMetric: '0 → 1st post live',
  },
  {
    year: '2022',
    month: 'First Breakthrough',
    title: 'The first post that broke out.',
    body: 'A short personal story outperformed months of generic tips. That was the moment I realised specificity beats volume every single time.',
    slotLabel: 'Replace: first viral post screenshot',
    milestoneAuthor: 'Lara Acosta',
    milestoneText: 'Short personal stories beat generic advice. Every single time.',
    milestoneMetric: 'Breakout post',
  },
  {
    year: '2023',
    month: 'Business 01',
    title: 'Building LA Digital.',
    body: 'Founders started asking how to replicate the growth without quitting their day jobs to write. So I built the agency to run it for them.',
    slotLabel: 'Replace: LA Digital team photo',
    milestoneAuthor: 'LA Digital',
    milestoneText: 'Turning founder knowledge into consistent LinkedIn demand.',
    milestoneMetric: 'Personal branding agency',
  },
  {
    year: '2023',
    month: 'Business 02',
    title: 'Launching Literally Academy.',
    body: 'To help people who wanted to learn the craft themselves, I packaged the exact frameworks into a self-paced personal brand course.',
    slotLabel: 'Replace: Literally Academy workspace',
    milestoneAuthor: 'Literally Academy',
    milestoneText: 'Thousands of creators learning to own their niche in their own voice.',
    milestoneMetric: '5,000+ helped across offers',
  },
  {
    year: '2024',
    month: 'Recognition',
    title: 'Forbes 30 Under 30.',
    body: 'Named to Forbes 30 Under 30 (Media & Marketing) alongside building an MSc Digital Marketing foundation from the University of Exeter.',
    slotLabel: 'Replace: Forbes 30 Under 30 press image',
    milestoneAuthor: 'Forbes',
    milestoneText: '30 Under 30 — Media & Marketing honoree.',
    milestoneMetric: 'update with exact year if needed',
  },
  {
    year: '2025',
    month: 'Milestone',
    title: '#1 UK female LinkedIn creator.',
    body: 'From starting over at zero to becoming the #1 female LinkedIn creator — proving personal branding works online and offline.',
    slotLabel: 'Replace: stage speaking portrait',
    milestoneAuthor: 'LinkedIn Top Voice',
    milestoneText: '370K+ followers (update with latest) · London, UK.',
    milestoneMetric: '#1 UK female creator',
  },
  {
    year: 'NOW',
    month: 'Business 03 · Flagship',
    title: 'The Known Club.',
    body: 'My flagship done-for-you program where our team interviews you, captures your real voice, and gets you known for specific outcomes.',
    slotLabel: 'Replace: The Known Club portrait',
    milestoneAuthor: 'The Known Club',
    milestoneText: '1,000,000 LinkedIn impressions guaranteed in writing.',
    milestoneMetric: 'Flagship program',
  },
];

export const SYSTEM_STEPS = [
  {
    num: '01',
    title: 'Find your niche angle',
    description:
      'We strip away vague job titles and position you around the specific outcome buyers already pay for.',
  },
  {
    num: '02',
    title: 'We write posts in your voice',
    description:
      'Short capture calls feed real stories and opinions to writers who sound like you on your sharpest day — never AI mush.',
  },
  {
    num: '03',
    title: 'Reach the people who buy',
    description:
      'Content designed to stop decision-makers mid-scroll, not chase random engagement pods or empty viral trends.',
  },
  {
    num: '04',
    title: 'Inbound conversations start',
    description:
      'Profile views turn into warm DMs, referrals, and speaking invites from people who already trust how you think.',
  },
];

export const SIMULATOR_NICHES = [
  { id: 'accounting', label: 'Accounting', mult: 1.0, convRate: 0.0085 },
  { id: 'logistics', label: 'Logistics', mult: 0.92, convRate: 0.0095 },
  { id: 'cybersecurity', label: 'Cybersecurity', mult: 1.15, convRate: 0.011 },
  { id: 'recruitment', label: 'Recruitment', mult: 1.25, convRate: 0.008 },
  { id: 'legal', label: 'Legal', mult: 0.88, convRate: 0.012 },
  { id: 'manufacturing', label: 'Manufacturing', mult: 0.95, convRate: 0.01 },
];

export const SIMULATOR_GOALS = [
  { id: 'clients', label: 'Clients', profileMult: 1.0, callRatio: 0.28 },
  { id: 'authority', label: 'Authority', profileMult: 1.22, callRatio: 0.16 },
  { id: 'hiring', label: 'Hiring', profileMult: 1.08, callRatio: 0.22 },
];

export const RESULT_CARDS = [
  {
    id: 'res-1',
    niche: 'Accounting · Placeholder',
    quote: '“Replace with verified client quote describing how sharing real client stories brought inbound founder enquiries.”',
    name: 'Replace: Client Name',
    role: 'Replace: Role & Firm',
    beforeStat: 'XX K impressions',
    afterStat: 'XXX K impressions',
    followersChange: '+X,XXX followers',
  },
  {
    id: 'res-2',
    niche: 'Cybersecurity · Placeholder',
    quote: '“Replace with verified client quote about sounding unmistakably like themselves without losing hours to LinkedIn.”',
    name: 'Replace: Client Name',
    role: 'Replace: Role & Company',
    beforeStat: 'XX K impressions',
    afterStat: '1M+ impressions',
    followersChange: '+X,XXX followers',
  },
  {
    id: 'res-3',
    niche: 'Recruitment · Placeholder',
    quote: '“Replace with verified client quote covering pipeline impact and warm DM conversations.”',
    name: 'Replace: Client Name',
    role: 'Replace: Role & Agency',
    beforeStat: 'XX K impressions',
    afterStat: 'XXX K impressions',
    followersChange: '+X,XXX followers',
  },
];

export const WALL_OF_LOVE_COL_A = [
  {
    name: 'Replace: Name 01',
    role: 'Founder · Niche TBD',
    text: 'Replace with real LinkedIn DM or short testimonial from a client or academy student.',
  },
  {
    name: 'Replace: Name 02',
    role: 'Director · Niche TBD',
    text: 'Replace with real feedback on how the training shifted their posting strategy.',
  },
  {
    name: 'Replace: Name 03',
    role: 'Partner · Niche TBD',
    text: 'Replace with a real note about landing inbound enquiries from a single story post.',
  },
  {
    name: 'Replace: Name 04',
    role: 'CEO · Niche TBD',
    text: 'Replace with real feedback highlighting the voice-first writing process.',
  },
];

export const WALL_OF_LOVE_COL_B = [
  {
    name: 'Replace: Name 05',
    role: 'Consultant · Niche TBD',
    text: 'Replace with real DM screenshot text from someone who joined Literally Academy.',
  },
  {
    name: 'Replace: Name 06',
    role: 'MD · Niche TBD',
    text: 'Replace with real quote from a business owner in a “boring” B2B niche.',
  },
  {
    name: 'Replace: Name 07',
    role: 'Founder · Niche TBD',
    text: 'Replace with real feedback about time saved every week.',
  },
  {
    name: 'Replace: Name 08',
    role: 'VP · Niche TBD',
    text: 'Replace with real endorsement from a speaking event or podcast listener.',
  },
];

export const NUMBERS_BAND = [
  { value: 5000, suffix: '+', label: 'People helped build personal brands', flag: 'verify and update' },
  { value: 370, suffix: 'K+', label: 'LinkedIn followers', flag: 'update with latest' },
  { value: 3, suffix: '', label: 'Businesses built on LinkedIn', flag: 'verify and update' },
  { value: 20, suffix: 'M+', label: 'Total impressions generated', flag: 'verify and update' },
];

export const ECOSYSTEM_OFFERS = [
  {
    id: 'known-club',
    title: 'The Known Club',
    tagline: 'Done-for-you posting for business owners who want to own their niche.',
    bestFor: 'Founders & business owners',
    cta: PRIMARY_CTA_LABEL,
    href: PRIMARY_CTA_URL,
    external: true,
    featured: true,
    previewItems: ['Niche positioning', 'Ghostwriting in your voice', '1M impressions guarantee'],
  },
  {
    id: 'academy',
    title: 'Literally Academy',
    tagline: 'Self-paced personal brand course teaching the exact writing and growth system.',
    bestFor: 'DIY creators & operators',
    cta: 'Explore Literally Academy',
    href: '#training',
    external: false,
    featured: false,
    previewItems: ['Module 01: Positioning', 'Module 02: Hook systems', 'Module 03: Story posts'],
  },
  {
    id: 'mentorship',
    title: '1-to-1 Mentorship',
    tagline: 'Direct strategic input on your brand, content engine, and inbound offer.',
    bestFor: 'Established founders',
    cta: 'Enquire inside training',
    href: PRIMARY_CTA_URL,
    external: true,
    featured: false,
    previewItems: ['Private strategy calls', 'Direct feedback', 'Limited cohort'],
  },
  {
    id: 'newsletter',
    title: 'Free Newsletter',
    tagline: 'Short stories and sharp LinkedIn lessons delivered straight to your inbox.',
    bestFor: 'Weekly readers',
    cta: 'Join the Newsletter',
    href: '#newsletter-form',
    external: false,
    featured: false,
    previewItems: ['Short stories', 'No fluff', 'Once a week'],
  },
  {
    id: 'youtube',
    title: 'YouTube Channel',
    tagline: 'Deep-dive teardowns on LinkedIn growth, personal branding, and online business.',
    bestFor: 'Visual learners',
    cta: 'Subscribe on YouTube',
    href: '#media',
    external: false,
    featured: false,
    previewItems: ['Full walkthroughs', 'Post breakdowns', 'Creator interviews'],
  },
  {
    id: 'speaking',
    title: 'Speaking & Media',
    tagline: 'Keynotes, panels, and podcast conversations on building audiences that convert.',
    bestFor: 'Events & press',
    cta: 'Speaking & Media enquiries',
    href: '#contact',
    external: false,
    featured: false,
    previewItems: ['London & global', 'Keynotes & fireside', 'Podcast guesting'],
  },
];

export const YOUTUBE_VIDEOS = [
  {
    id: 'yt-1',
    title: 'How I rebuilt my LinkedIn from zero to #1 UK female creator',
    duration: '14:22',
    topic: 'Origin & Strategy',
    slotLabel: 'Replace: YouTube thumbnail 01',
  },
  {
    id: 'yt-2',
    title: 'Why your posts sound like AI (and the simple fix)',
    duration: '11:08',
    topic: 'Writing & Voice',
    slotLabel: 'Replace: YouTube thumbnail 02',
  },
  {
    id: 'yt-3',
    title: 'Boring niches win on LinkedIn — here is the proof',
    duration: '16:45',
    topic: 'Positioning',
    slotLabel: 'Replace: YouTube thumbnail 03',
  },
  {
    id: 'yt-4',
    title: 'Personal branding that turns impressions into inbound clients',
    duration: '18:10',
    topic: 'Client Acquisition',
    slotLabel: 'Replace: YouTube thumbnail 04',
  },
  {
    id: 'yt-5',
    title: 'My exact weekly content system in under 90 minutes',
    duration: '12:54',
    topic: 'Workflow',
    slotLabel: 'Replace: YouTube thumbnail 05',
  },
];

export const PODCAST_APPEARANCES = [
  { show: 'Creator Science', note: 'Growth systems' },
  { show: 'Success Story with Scott D. Clary', note: 'Personal brand' },
  { show: 'The Alpha Girl', note: 'Entrepreneurship' },
  { show: 'This Is the Way', note: 'LinkedIn craft' },
  { show: 'reWORKING', note: 'Modern work' },
  { show: 'The Diary of a Founder (Replace)', note: 'B2B audiences' },
];

export const FAQ_ITEMS = [
  {
    q: 'Who is the training for?',
    a: 'Business owners, founders, and partners — especially in B2B or “boring” niches — who want inbound clients and authority on LinkedIn without spending hours writing posts every week.',
  },
  {
    q: 'Is it really free?',
    a: 'Yes. The training is completely free to watch. At the end, if you want my team to build and run the system with you inside The Known Club, you will see how to apply.',
  },
  {
    q: "Does my niche work if it's boring?",
    a: 'That is usually your biggest advantage. Accounting, logistics, HVAC, legal, manufacturing, cybersecurity, and recruitment have far less creator noise and far higher buyer intent than generic marketing feeds.',
  },
  {
    q: 'How does the 1 million impressions guarantee work?',
    a: 'You receive a written commitment for 1,000,000 organic LinkedIn impressions inside The Known Club, or you pay nothing. Exact eligibility criteria, timeframes, and program terms are explained in the training. [update with real info]',
  },
  {
    q: 'Will the posts sound like AI?',
    a: 'No. We never hand your brand over to a generic prompt. Our team extracts your actual stories, opinions, and turns of phrase so the writing reads like you — not a robot.',
  },
  {
    q: 'How much time do I need to spend?',
    a: 'The system is built for operators running real businesses, not full-time creators. Exact weekly interview and approval cadence is covered inside the training. [update with real info]',
  },
  {
    q: "What's the difference between The Known Club and Literally Academy?",
    a: 'Literally Academy is the self-paced personal brand course if you want to learn and write everything yourself. The Known Club is our flagship done-for-you program where our team captures your voice and writes the posts for you.',
  },
];
