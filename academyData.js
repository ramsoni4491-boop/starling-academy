import campusImage1 from './image-1.jpg';
import campusImage2 from './image-2.jpg';
import campusImage3 from './image-3.jpg';
import campusImage4 from './image-4.jpg';
import campusImage5 from './image-5.jpg';
import campusImage6 from './image-6.jpg';
import campusImage7 from './image-7.jpg';
import campusImage8 from './image-8.jpg';
import campusImage9 from './image-9.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Mission & Vision', href: '#mission-vision' },
  { label: 'Programs', href: '#programs' },
  { label: 'Study Notes', href: '#study-notes', badge: 'Free PDFs' },
  { label: 'Pay Fees Online', href: '#fee-payment', hasLock: true },
  { label: 'Campus Tour', href: '#campus-tour' },
  { label: 'Contact', href: '#contact' },
];

export const MISSION_VISION_DATA = {
  sinceBadge: 'Operating in Visnagar Since 2016',
  mission:
    'To replace rote memorization with deep conceptual clarity, visual STEM learning, and disciplined daily self-study habits—empowering every child in Visnagar to think independently and excel in CBSE & GSEB board exams.',
  vision:
    'To nurture confident, articulate, and future-ready learners by uniting strong school academics (Nursery–Class 10) with cognitive brain training, speed mathematics, and real-world English communication.',
  pillars: [
    {
      id: 'concept',
      title: 'Concept-First Pedagogy',
      description: 'Visual & practical clarity over cramming—building real understanding across Science, Maths, SST & Grammar.',
    },
    {
      id: 'loop',
      title: '45-Minute Daily Home Study Loop',
      description: 'Structured daily self-reading & worksheet accountability with parent-teacher sign-offs.',
    },
    {
      id: 'mentorship',
      title: 'Small-Batch Personal Mentorship',
      description: 'Individual attention for every student with regular diagnostic checks and instant doubt clearing.',
    },
    {
      id: 'holistic',
      title: 'Holistic Skill Integration',
      description: 'School Academics + Abacus & Vedic Maths + Brain Development + Spoken English under one roof.',
    },
  ],
};

export const STUDY_NOTE_STANDARDS = [
  'All Standards',
  '3rd Std',
  '5th Std',
  '8th Std',
  '9th Std',
  '10th Std',
];

export const STUDY_NOTE_SUBJECTS = [
  'All Subjects',
  'Science',
  'Social Science',
  'Mathematics',
  'English Grammar',
  'Abacus & Vedic Maths',
];

export const FEE_PROGRAM_OPTIONS = [
  'School Tuition (Nursery – Class 5 • CBSE/GSEB)',
  'School Tuition (Class 6 – Class 8 • CBSE/GSEB)',
  'School Tuition (Class 9 – Class 10 • CBSE/GSEB)',
  'Abacus & Mental Arithmetic',
  'Vedic Maths & Speed Calculation',
  'Brain Development Program',
  'Spoken English & Campus-to-Corporate',
];

export const SBI_UPI_ID = 'starlingeducationacademy@sbi';

export const HERO_STATS = [
  { label: 'CBSE & GSEB Aligned', accent: 'sky' },
  { label: '45-Min Daily Study Loop', accent: 'amber' },
  { label: 'Small-Batch Mentorship', accent: 'emerald' },
];

export const ADVANTAGE_COMPARISON = {
  rote: {
    label: 'Rote Memorization',
    badge: 'Old Tuition Pattern',
    points: [
      {
        subject: 'Science & Maths',
        detail: 'Blindly mugging up formulas and textbook answers without understanding why they work.',
      },
      {
        subject: 'English & SST',
        detail: 'Word-for-word paragraph cramming that collapses on twisted board exam questions.',
      },
      {
        subject: 'Exam Confidence',
        detail: 'High stress, slow manual calculations, and forgetting concepts right after unit tests.',
      },
    ],
  },
  starling: {
    label: 'Starling Concept Mastery',
    badge: 'The Starling Lab Method',
    points: [
      {
        subject: 'Science & Maths',
        detail: 'Visual models, first-principles breakdown, and Vedic speed shortcuts for zero math fear.',
      },
      {
        subject: 'English & SST',
        detail: 'Timeline mapping, applied grammar drills, and structured answer-writing frameworks.',
      },
      {
        subject: 'Exam Confidence',
        detail: 'Calm execution, rapid mental checks, and long-term conceptual retention.',
      },
    ],
  },
};

export const STUDY_LOOP_TASKS = [
  { id: 'read', time: '15 Min', title: 'Active Concept Reading', note: 'Highlighted NCERT/GSEB core recap' },
  { id: 'drill', time: '20 Min', title: 'Targeted Practice Worksheet', note: '5 core problems + 2 speed drills' },
  { id: 'sign', time: '10 Min', title: 'Parent-Teacher Sign-Off', note: 'Daily accountability check before sleep' },
];

export const PROGRAM_CATEGORIES = [
  'All Tracks',
  'School Academics (Up to Class 10)',
  'Abacus & Vedic Maths',
  'Brain & Spoken English',
];

export const PROGRAMS = [
  {
    id: 'school-tuition',
    title: 'School Tuition (Nursery to Class 10 – CBSE & GSEB)',
    category: 'School Academics (Up to Class 10)',
    badge: 'Nursery – Class 10',
    accent: 'sky',
    description:
      'Complete English-medium guidance across Science, Mathematics, English Grammar, and Social Science.',
    outcomes: [
      'Concept-first NCERT & GSEB board-aligned explanations',
      'Weekly diagnostic chapter tests with parent progress reviews',
      '45-minute daily home study habit & neat answer presentation',
    ],
  },
  {
    id: 'abacus',
    title: 'Abacus & Mental Arithmetic',
    category: 'Abacus & Vedic Maths',
    badge: 'Ages 5 – 14 Years',
    accent: 'amber',
    description:
      'Builds photographic number visualization, concentration, and bilateral brain coordination.',
    outcomes: [
      'Visual bead-imaging for lightning-fast mental arithmetic',
      'Boosts listening focus, memory span, and classroom alertness',
      'Level-wise certified milestones with speed competitions',
    ],
  },
  {
    id: 'vedic-maths',
    title: 'Vedic Maths & Speed Calculation',
    category: 'Abacus & Vedic Maths',
    badge: 'Class 4 – 10 & Competitive',
    accent: 'amber',
    description:
      'High-speed mental calculation shortcuts that eliminate exam math fear and boost accuracy.',
    outcomes: [
      'Multiply, square, and divide multi-digit numbers in seconds',
      'Instant cross-checking tricks to prevent silly exam mistakes',
      'Saves 15–20 minutes in school & Olympiad math papers',
    ],
  },
  {
    id: 'brain-dev',
    title: 'Brain Development Program',
    category: 'Brain & Spoken English',
    badge: 'Ages 6 – 16 Years',
    accent: 'sky',
    description:
      'Structured cognitive exercises sharpening focus, memory retention, logic, and problem-solving speed.',
    outcomes: [
      'Memory pegs & pattern-recognition training for faster recall',
      'Left-right brain synchronization puzzles & attention drills',
      'Noticeable boost in curiosity, observation, and self-study speed',
    ],
  },
  {
    id: 'spoken-english',
    title: 'Spoken English & Campus-to-Corporate Training',
    category: 'Brain & Spoken English',
    badge: 'Students & Young Adults',
    accent: 'emerald',
    description:
      'Practical fluency, public speaking, grammar in action, interview readiness, and personality development for students and young adults.',
    outcomes: [
      'Hesitation-free speaking drills, debates & stage confidence',
      'Functional grammar, pronunciation & vocabulary building',
      'Group discussions, resume polish & interview mastery',
    ],
  },
];

export const SPEED_CHALLENGE_QUESTIONS = [
  {
    id: 1,
    tag: 'Vedic Nikhilam Base-100',
    prompt: 'Calculate 98 × 97 mentally in under 10 seconds:',
    options: ['9,506', '9,406', '9,516', '9,604'],
    answerIndex: 0,
    trick: '98 is -2 from 100, 97 is -3 from 100. Left: 98 − 3 = 95. Right: (−2)×(−3) = 06 → 9,506!',
  },
  {
    id: 2,
    tag: 'Vedic Ekadhikena Squaring',
    prompt: 'What is 85² using the instant ending-in-5 shortcut?',
    options: ['6,825', '7,225', '7,025', '8,225'],
    answerIndex: 1,
    trick: 'Multiply 8 by next digit (8 × 9 = 72) and append 25 → 7,225!',
  },
  {
    id: 3,
    tag: 'Cognitive Pattern Logic',
    prompt: 'Spot the next number in the sequence: 3, 8, 15, 24, 35, ___',
    options: ['46', '48', '49', '52'],
    answerIndex: 1,
    trick: 'Differences grow by +2 each step (+5, +7, +9, +11, +13), or n²−1: 7² − 1 = 48!',
  },
];

export const CAMPUS_TOUR_PHOTOS = [
  {
    id: 'image-1',
    src: campusImage1,
    title: 'Visual Wall & Learning Hall',
    subtitle:
      'Inspiring study posters, world flags, maps, and science charts create a bright daily learning environment.',
  },
  {
    id: 'image-2',
    src: campusImage2,
    title: 'Dual Smart-Screen Classrooms',
    subtitle:
      'Air-conditioned small-batch rooms equipped with large smart screens for crystal-clear visual concept lessons.',
  },
  {
    id: 'image-3',
    src: campusImage3,
    title: 'Parent Lounge & Library Desk',
    subtitle:
      'Welcoming reception and counseling lounge with reference books, globe models, and comfortable seating.',
  },
  {
    id: 'image-4',
    src: campusImage4,
    title: 'Focused Concept-Writing Batch',
    subtitle:
      'Attentive CBSE and GSEB students practicing structured notes during an interactive classroom session.',
  },
  {
    id: 'image-5',
    src: campusImage5,
    title: '1-on-1 Mentor Doubt Solving',
    subtitle:
      'Personal mentor guidance reviewing notebooks step by step so every student clears doubts immediately.',
  },
  {
    id: 'image-6',
    src: campusImage6,
    title: 'Happy, Confident Young Learners',
    subtitle:
      'Students smiling in front of the Starling wall—where joyful learning builds lasting self-confidence.',
  },
  {
    id: 'image-7',
    src: campusImage7,
    title: 'Collaborative Batch Community',
    subtitle:
      'Friendly, supportive peer batches inside our modern classroom where students grow and celebrate together.',
  },
  {
    id: 'image-8',
    src: campusImage8,
    title: 'Guided Reading & Study Loop',
    subtitle:
      'Students practicing focused reading and daily revision together in a calm, distraction-free study zone.',
  },
  {
    id: 'image-9',
    src: campusImage9,
    title: 'Visual Smart-Board Storytelling',
    subtitle:
      'Mentor bringing History and Social Science to life on the smart screen for small-batch clarity.',
  },
];

export const TRANSFORMATION_STEPS = [
  {
    step: '01',
    title: 'Free Diagnostic & Demo Session',
    description:
      'Students experience a live interactive concept or speed-math class while mentors assess foundational gaps, focus span, and board readiness.',
    badge: 'Day 1 • Zero Obligation',
  },
  {
    step: '02',
    title: 'Personalized Academic + Skill Blueprint',
    description:
      'We pair the right CBSE/GSEB subject batch with optional Abacus, Vedic Maths, Brain Development, or Spoken English tracks tailored to their pace.',
    badge: 'Week 1 • Custom Roadmap',
  },
  {
    step: '03',
    title: 'Weekly Practice Loop & Measurable Growth',
    description:
      'Our 45-minute daily home study system, weekly chapter tests, and parent-teacher sign-offs turn steady habits into visible marks and confidence.',
    badge: 'Ongoing • Proven Results',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Hetalben Patel',
    role: 'Mother of Aarav (Class 8, CBSE • Visnagar)',
    quote:
      'Before joining Starling, my son feared Maths word problems and rushed through tests. Within three months of concept classes and Vedic Maths, his accuracy jumped from 68% to 91%, and he follows his 45-minute study routine on his own.',
    outcome: '+23% Maths Score Jump',
  },
  {
    name: 'Krunal Chaudhary',
    role: 'Father of Diya (Class 5, GSEB English Medium)',
    quote:
      'The Abacus and Brain Development batch transformed Diya’s concentration. She calculates faster than a calculator and actually looks forward to evening classes at Sanskruti S-Square.',
    outcome: '3x Faster Mental Calculation',
  },
  {
    name: 'Riya Prajapati',
    role: 'College Final Year • Spoken English & C2C Batch',
    quote:
      'I understood English grammar in school, but always froze during interviews. The practical speaking drills, group discussions, and body-language feedback here gave me the confidence to clear my first campus placement.',
    outcome: 'Cleared First Campus Interview',
  },
];

export const FAQS = [
  {
    question: 'Do you have separate batches for CBSE and GSEB English-medium students?',
    answer:
      'Yes. We run dedicated, syllabus-aligned batches for both CBSE (NCERT) and GSEB English-medium students from Nursery to Class 10, covering Science, Mathematics, English Grammar, and Social Science with small batch sizes.',
  },
  {
    question: 'Can a student join only Abacus, Vedic Maths, Brain Development, or Spoken English without school tuition?',
    answer:
      'Absolutely! While many school students combine academics with cognitive skill tracks, every skill program—Abacus, Vedic Maths, Brain Development, and Spoken English & Campus-to-Corporate—is open as a standalone course.',
  },
  {
    question: 'How do you support students who are currently weak or hesitant in Maths, Science, or English?',
    answer:
      'Every student starts with a gentle diagnostic check. Instead of pushing ahead blindly, mentors repair missing basics from earlier grades using visual examples, step-by-step worksheets, and our structured 45-minute daily home loop.',
  },
  {
    question: 'How can we book a Free Demo Class before enrolling?',
    answer:
      'Click "Book Free Demo" anywhere on the page or fill out the short form at the bottom. You can submit directly online or send your details in one tap via WhatsApp, and our Visnagar team will confirm your preferred slot.',
  },
  {
    question: 'What are the batch timings and exact campus location in Visnagar?',
    answer:
      'Our academy is open Monday to Saturday from 8:00 AM to 8:00 PM at SF-001/002, Sanskruti S-Square, Mehsana Cross Road, Visnagar, Gujarat 384315—with morning, afternoon, and evening batches to fit school and college schedules.',
  },
];

export const PRIMARY_PHONE = {
  display: '+91 99045 41491',
  href: 'tel:+919904541491',
};

export const SECONDARY_PHONE = {
  display: '+91 81280 22122',
  href: 'tel:+918128022122',
};

export const WHATSAPP_NUMBER = '919904541491';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_KEY';

export const SUBJECT_LAB_TABS = [
  {
    id: 'science',
    label: 'Science',
    accent: 'text-[#38BDF8]',
    glowBg: 'from-sky-500/20 via-emerald-500/10 to-violet-500/15',
    badgeClass: 'bg-sky-500/15 border-sky-400/40 text-[#38BDF8]',
    tagline: 'Visual Chemistry, Physics Waves & Concept Experiments',
    defaultHint: 'Tap the Flask or Orbiting Atom to trigger a reaction!',
  },
  {
    id: 'maths',
    label: 'Maths',
    accent: 'text-[#F59E0B]',
    glowBg: 'from-amber-500/20 via-sky-500/10 to-blue-600/15',
    badgeClass: 'bg-amber-500/15 border-amber-400/40 text-[#F59E0B]',
    tagline: 'Coordinate Graphs, Geometry & Vedic Speed Calculations',
    defaultHint: 'Tap symbols (π, Σ, √) or shapes for a speed burst!',
  },
  {
    id: 'social',
    label: 'Social Science',
    accent: 'text-violet-400',
    glowBg: 'from-violet-500/20 via-blue-500/10 to-amber-500/15',
    badgeClass: 'bg-violet-500/15 border-violet-400/40 text-violet-300',
    tagline: 'Interactive Globe, Map Pins, Compass & History Timelines',
    defaultHint: 'Tap map pins, compass, or timeline nodes to explore!',
  },
  {
    id: 'english',
    label: 'English',
    accent: 'text-[#10B981]',
    glowBg: 'from-emerald-500/20 via-sky-500/10 to-teal-500/15',
    badgeClass: 'bg-emerald-500/15 border-emerald-400/40 text-[#10B981]',
    tagline: 'Sentence Connectors, Grammar Mastery & Spoken Fluency',
    defaultHint: 'Tap speech bubbles or voice wave bars to bounce!',
  },
];
