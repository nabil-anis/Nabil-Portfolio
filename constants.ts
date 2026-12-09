import { Achievement, Website } from './types';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'suparco-cansat',
    title: 'SUPARCO CanSat Space Technology Workshop',
    description: 'Participated in a 2-day hands-on Space Technology Workshop at SUPARCO, where I designed and built a CanSat (miniature satellite), gaining practical experience in satellite systems, avionics, sensors, communication, and space mission fundamentals.',
    date: 'FEBRUARY 2026',
    category: 'SPACE TECH',
    images: [
      '/20260211_152604.jpg',
      '/DSC04315.JPG',
      '/DSC04342.JPG',
      '/cansat1.jpg',
      '/launch.jpg'
    ]
  },
  {
    id: 'unifolio-poster',
    title: 'Unifolio',
    description: 'Unifolio is a premium, analytics driven academic dashboard designed as a cross disciplinary counterpart to GitHub. It presents student work as a verifiable record of academic capability, shifting evaluation from reputation to demonstrable output. By grounding academic merit in projects rather than perception, Unifolio offers a clear and evidence based view of excellence that is measurable, inspectable, and comparable.',
    date: '26 DECEMBER 2025',
    category: 'ENTREPRENEURSHIP',
    images: [
      '/uni13.jpg',
      '/unifoooolio.jpeg',
      '/un11.jpg',
      '/uni22.jpg'
    ]
  },
  {
    id: 'trace-project',
    title: 'T.R.A.C.E Hardware Project',
    description: 'T.R.A.C.E. is a multi-mode autonomous robotics project developed for the Computer Organization and Assembly Language course, translating low-level hardware and control concepts into a working system. The project was later showcased at TEKNOFEST Pakistan 2025, extending its evaluation beyond the classroom into a competitive, public setting. By grounding computer architecture principles in observable robotic behavior, T.R.A.C.E. presents technical capability as demonstrable output, offering an inspectable and comparable record of applied understanding rather than theoretical performance.',
    date: '23 DECEMBER 2025',
    category: 'HARDWARE',
    images: [
      '/tracer-n.jpg',
      '/trace2.jpg'
    ],
    video: '/ttt.mp4'
  },
  {
    id: 'jsmu-2025',
    title: 'TA’EED',
    description: 'Secured 2nd position province-wide at the JSMU Annual Education & Research Symposium. A culturally grounded, voice-enabled healthcare AI designed for low-literacy users, primarily in Urdu, with bilingual support for broader accessibility. It explains medicines in simple terms, suggests safe generic alternatives, performs preliminary symptom screening, and evaluates drug, food, and traditional-remedy interactions. When risk is detected, TAEED provides clear, non-negotiable guidance, prioritizing patient safety. Positioned as a support layer rather than a diagnostic authority, it bridges the gap between clinical care and everyday medication decisions in communities where language barriers and self-medication increase risk.',
    date: '17–18 DECEMBER 2025',
    category: 'RESEARCH',
    images: [
      '/t2.jpg',
      '/ta1.jpg',
      '/tAED.jpg',
    ],
    video: '/t5.mp4'
  },
  {
    id: 'filmfest-2025',
    title: 'University FilmFest: Greeno',
    description: '1st Position in Advertisement Competition. secured first position at the S.H.U Filmfest. While I was not part of the registered team, I was present during production and assisted where needed, including support with select shots and scene direction. My involvement was acknowledged by the team with a special mention and thanks. The experience reflects collaborative work in a live creative environment, where contribution is defined by participation and trust rather than formal titles.',
    date: '3 DECEMBER 2025',
    category: 'CREATIVE',
    images: [
      '/greeno1.jpg',
      '/greeno2.jpg',
    ]
  },
  {
    id: 'mit-2025',
    title: 'MIT Energy & Climate Hack',
    description: 'Received a formal invitation to participate in MIT’s 2025 hackathon. Participation deferred: a scheduling conflict between two versions of the future.',
    date: '14–15 NOVEMBER 2025',
    category: 'RECOGNITION',
    images: [
      '/nutt.png',
    ]
  },
  {
    id: 'cloudflare-2025',
    title: 'Cloudflare Hackathon',
    description: 'The Cloudflare Hackathon brought together teams from across Karachi for a series of technical sessions followed by an open-source hackathon. Within this environment, Study Buddy was developed as a practical response to real-world problem statements under time and collaboration constraints. The project reflects applied problem-solving in a competitive setting, where technical understanding is demonstrated through rapid implementation, open-source contribution, and functional outcomes rather than preparatory work alone.',
    date: '25 OCTOBER 2025',
    category: 'INFRASTRUCTURE',
    images: [
      '/couldfare.jpg',
    ]
  },
  {
    id: 'saylani-top',
    title: 'Saylani Discipline Excellence',
    description: 'Completed advanced coursework as Class Topper. Awarded certification by Arif Habib. ',
    date: 'OCTOBER 2025',
    category: 'DISCIPLINE',
    images: [
      '/saylani.jpg',
      '/certificatee.jpg'
    ]
  },
  {
    id: 'ieee-day-2025',
    title: 'IEEE Day: Triple Threat',
    description: 'Hosted the event, then, without prior intent, joined a Treasure Hunt moments after stepping off stage and secured first place by decoding the riddles in record time. The day concluded with a third-place finish in the Interdepartmental Quiz. A sequence that moved from moderation to improvisation to competition, all within a single afternoon.',
    date: '16 OCTOBER 2025',
    category: 'LEADERSHIP',
    images: [
      '/ieee0.jpg',
      '/ieee.jpg',
      '/ieee2.jpg',
      '/ieee3.jpg'
    ]
  },
  {
    id: 'nasa-2025',
    title: 'NASA International Hackathon',
    description: 'Applying cosmic-scale data to terrestrial challenges. Engineering solutions with a planetary perspective.',
    date: '4–5 OCTOBER 2025',
    category: 'ENGINEERING',
    images: [
      '/nsacert.jpg',
      '/nSa.jpg',
    ]
  },
  {
    id: 'devfest-2025',
    title: 'Road to DevFest AI (GDG)',
    description: 'Runner-Up in the GDG Kolachi AI competition. Refining models to meet the demands of human curiosity.',
    date: 'OCTOBER 2025',
    category: 'INTELLIGENCE',
    images: [
      '/devfest.jpg',
      '/devff.jpg',
      '/DEV.jpg'
    ]
  },
  {
    id: 'acm-innovate',
    title: 'ACMxSHU Innovate-X',
    description: 'Master of Ceremony. Steering the narrative of technical innovation with a poet’s restraint.',
    date: '13 SEPTEMBER 2025',
    category: 'PERFORMANCE',
    images: [
      '/ac.jpg'
    ],
    video: '/acmend.mp4'
  },
  {
    id: 'saylani-hack-2025',
    title: 'Saylani 12-Hour Overnight',
    description: 'Saylani’s First AI Hackathon was a 12-hour sprint testing problem-solving under pressure. Though the task was individual, my friends and I teamed up to share knowledge, adapt strategies, and keep momentum through the rough patches. By the end, we had strengthened our technical skills, learned to pivot when plans failed, and proved that collaboration can turn even all-nighters into growth. Mentorship and focus made it a milestone worth remembering.',
    date: '23-24 May 2025',
    category: 'ENDURANCE',
    images: [
      '/cert.jpg'
    ],
    video: '/hack.mp4'
  },
  {
    id: 'icca-2025',
    title: 'ICCA Virtual Tech Session',
    description: 'Hosting ICCA 2025 at Salim Habib University marked a milestone of firsts. As the first student to lead a virtual technical session, I navigated a hybrid setup with chairs on campus and presenters joining live from abroad. The experience sharpened my skills in coordination, technical facilitation, and real-time problem-solving, while establishing a verifiable record of leadership in large-scale academic events. Breaking barriers with minimal fuss.',
    date: '15 MAY 2025',
    category: 'LEADERSHIP',
    images: [
      '/iccAA.jpg',
      '/icca1.jpg'
    ],
    video: '/icca3.mp4'
  },
  {
    id: 'shu-chatbot',
    title: 'Salim Habib AI Infrastructure',
    description: 'I built an AI chatbot for Salim Habib University to help students navigate everything from admissions to scholarships. I designed it to anticipate user behavior, provide smooth responses, and make university information genuinely accessible. It was a hands-on lesson in conversation design, testing, and applied AI, but the VC turned it down, calling it “impractical.” Meanwhile, the university rolled out a chatbot that is basically the same thing I built… just slower.',
    date: '2 JANUARY 2025',
    category: 'INTELLIGENCE',
    images: [
      '/askshu0.jpg',
      '/askshu1.jpg'
    ]
  },
  {
    id: 'mun-2024',
    title: 'Model United Nations',
    description: 'Honorary Mention. A diplomatic detour into systemic negotiation and the art of the compromise.',
    date: '12 OCTOBER 2024',
    category: 'DIPLOMACY',
    images: [
      '/munnn.webp'
    ],
    video: '/mun2.mp4'
  }
];

export const WEBSITES: Website[] = [
  {
    id: 'medivox-ai',
    name: 'MediVox AI',
    highlight: '97% of dangerous interactions caught',
    description: 'A voice pharmacist for Pakistan. Ask about your medicines in Urdu or English and get an answer in about a second, with every drug interaction graded and backed by the official FDA label.',
    url: 'https://medivox-ai-nine.vercel.app/',
    repo: 'https://github.com/nabil-anis/medivox-ai',
    image: '/projects/medivox.webp',
    embeddable: false,
    techStack: ['AI', 'Next.js', 'Gemini Live', 'Three.js', 'Healthcare']
  },
  {
    id: 'riskbyte',
    name: 'Riskbyte',
    highlight: 'Agentic Security Operations Center',
    description: 'A mini Security Operations Center where an AI agent detects, investigates and triages threats, but every response waits for a human analyst\'s approval and is logged in a tamper-proof audit trail.',
    url: 'https://riskbyte-soc.vercel.app/',
    repo: 'https://github.com/nabil-anis/riskbyte',
    techStack: ['AI', 'Cybersecurity', 'Python', 'React', 'LLM Agents']
  },
  {
    id: 'tableflow',
    name: 'TableFlow',
    highlight: 'Multi-tenant SaaS',
    description: 'White-label QR dining for restaurants. Guests order together from their phones and split the bill, while staff, kitchen and owner each get their own live screen.',
    url: 'https://tableflow-roan.vercel.app/',
    embeddable: false,
    diagram: 'tableflow',
    techStack: ['React', 'PostgreSQL', 'Drizzle', 'PWA', 'SaaS']
  },
  {
    id: 'taeed-ai',
    name: 'Ta’eed',
    highlight: '2nd Position · AI Symposium Sindh',
    description: 'A bilingual English and Urdu AI health companion that explains vitals and lab reports, finds cheaper medicine alternatives and talks to you by voice.',
    url: 'https://taeeed.vercel.app/',
    techStack: ['AI', 'React', 'Gemini', 'Healthcare', 'Urdu']
  },
  {
    id: 'psl-sign-recognition',
    name: 'PSL Sign Recognition',
    highlight: '85.5% accuracy on unseen signers',
    description: 'Recognises ten Urdu letters of Pakistan Sign Language, comparing Teachable Machine with a fine-tuned MobileNetV2 on signers neither model had seen. Both models run live in your browser.',
    url: 'https://psl-sign-recognition.vercel.app/',
    repo: 'https://github.com/nabil-anis/psl-sign-recognition',
    techStack: ['Machine Learning', 'TensorFlow.js', 'MobileNetV2', 'Computer Vision']
  },
  {
    id: 'dosely',
    name: 'Dosely',
    highlight: 'CS × Pharmacy · Salim Habib University',
    description: 'A medicine timer that reads your prescription on the phone, counts down to every dose, reminds you to eat first and adds every dose to your calendar.',
    url: 'https://dosely-psi.vercel.app/',
    image: '/projects/dosely.webp',
    techStack: ['PWA', 'OCR', 'Web Push', 'Healthcare']
  },
  {
    id: 'compiler-optimization-lab',
    name: 'Compiler Optimization Lab',
    highlight: 'Compiler Construction Research',
    description: 'An AI reads a program\'s LLVM IR and picks only the 5 to 7 compiler passes that matter, cutting optimisation time by 35 to 50% with identical output.',
    url: 'https://optimize-ai-liart.vercel.app/',
    repo: 'https://github.com/nabil-anis/optimize-ai',
    techStack: ['AI', 'LLVM', 'Clang', 'Compilers', 'React']
  },
  {
    id: 'heart-grade',
    name: 'HeartGrade',
    description: 'AI-powered healthcare platform designed to assess cardiovascular risk, explain heart health predictions using machine learning, and help users take proactive steps toward early prevention and better health decisions.',
    url: 'https://heart-grade.vercel.app/',
    repo: 'https://github.com/nabil-anis/HeartGrade',
    techStack: ['AI', 'Healthcare', 'Machine Learning']
  },
  {
    id: 'unifolio',
    name: 'Unifolio',
    description: 'A premium, analytical academic dashboard. Designed to be a GitHub for all disciplines, Unifolio provides a verifiable source of academic truth, ranking merit over mythology with Apple-grade aesthetics.',
    url: 'https://unifolio-zeta.vercel.app/',
    techStack: ['Next.js', 'AI Analytics', 'Academic Portfolio', 'Merit-System']
  },
  {
    id: 'metricbench',
    name: 'MetricBench',
    description: 'A k-nearest-neighbours workbench: upload your own data and compare 12+ distance formulas across k = 3, 5 and 7 to see which is most accurate.',
    url: 'https://distance-match.vercel.app/',
    repo: 'https://github.com/nabil-anis/Distance-Match',
    techStack: ['Machine Learning', 'KNN', 'Data Viz', 'React']
  },
  {
    id: 'securepass',
    name: 'SecurePass',
    description: 'A password security dashboard that measures strength, estimates how long a password would take to crack, and shows five defence agents reacting in real time.',
    url: 'https://securepass-murex-zeta.vercel.app/',
    repo: 'https://github.com/nabil-anis/Securepass',
    techStack: ['Cybersecurity', 'React', 'Data Viz']
  },
  {
    id: 'job-g',
    name: 'JobG',
    description: 'A precision proposal engine built to solve the exhaustion of manual bidding. It features locked system instructions and a trained example library for consistent, high-leverage proposal generation.',
    url: 'https://job-g.vercel.app/',
    repo: 'https://github.com/nabil-anis/proposal-generator',
    techStack: ['AI', 'Automation', 'Productivity', 'Next.js']
  },
  {
    id: 'content-engine',
    name: 'Content Engine',
    description: 'An automated SEO-driven content generator for corporates and business owners. It abstracts the complexity of keyword research and copywriting, transforming simple business inputs into high-ranking blog infrastructure for automation.',
    url: 'https://content-engine-by-nbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/Content-Engine',
    techStack: ['AI', 'SEO', 'Automation', 'Content']
  },
  {
    id: 'ask-shu',
    name: 'Ask SHU',
    description: 'A precision replica of Salim Habib University’s web presence featuring a live, interactive AI chatbot responding to real-time student queries.',
    url: 'https://askshu-by-nbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/AskSHU',
    techStack: ['Next.js', 'LLM', 'Tailwind']
  },
  {
    id: 'bhook-busters',
    name: 'Bhook Busters',
    description: 'A dedicated lunchbox system for university campuses, enabling seamless menu updates and real-time order management.',
    url: 'https://bhook-busters.vercel.app/',
    repo: 'https://github.com/nabil-anis/Bhook-Busters',
    techStack: ['React', 'Management', 'Firebase']
  },
  {
    id: 'study-buddy',
    name: 'Study Buddy',
    description: 'A limitless productivity suite designed specifically for students who refuse to accept academic boundaries.',
    url: 'https://study-buddy-by-nbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/study_buddy',
    techStack: ['Productivity', 'React', 'UI/UX']
  },
  {
    id: 'focus-flow',
    name: 'Focus Flow',
    description: 'A digital sanctuary engineered for deep work, minimizing cognitive load through minimalist interface design.',
    url: 'https://focus-flow-by-nbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/FocusFlow',
    techStack: ['Efficiency', 'React', 'Framer']
  },
  {
    id: 'mayfa-couture',
    name: 'Mayfa Couture',
    description: 'A sophisticated digital storefront for a premium fashion house, focusing on high-end visual storytelling.',
    url: 'https://mayfa-couture.vercel.app/',
    repo: 'https://github.com/nabil-anis/Mayfa-Couture',
    techStack: ['E-commerce', 'Aesthetics', 'Tailwind']
  },
  {
    id: 'dr-classroom',
    name: 'Dr. Classroom',
    description: 'A specialized educational hub designed to bridge the gap between instructors and their digital classrooms.',
    url: 'https://dr-classroom.vercel.app/',
    repo: 'https://github.com/nabil-anis/dr.classroom',
    techStack: ['Education', 'CMS', 'React']
  },
  {
    id: 'artsycrafsy',
    name: 'ArtsyCrafsy',
    description: 'An elegant portfolio system crafted for artists to showcase their work without technical friction.',
    url: 'https://artfsycraftfsy.vercel.app/',
    repo: 'https://github.com/nabil-anis/artfsycraftfsy.com',
    techStack: ['Portfolio', 'Design', 'Minimalism']
  },
  {
    id: 'dream-rizq',
    name: 'Dream Rizq',
    description: 'A digital platform dedicated to Islamic mindfulness and spiritual financial alignment.',
    url: 'https://dream-rizq.vercel.app/',
    repo: 'https://github.com/nabil-anis/Dream-Rizq',
    techStack: ['Islamic', 'Community', 'Tailwind']
  },
  {
    id: 'mind-reader',
    name: 'Mind Reader',
    description: 'A theatrical technical subversion designed to challenge user expectations (and perform a little trolling).',
    url: 'https://mindreaderbynbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/mindreaderbynbl',
    techStack: ['Experimental', 'Satire', 'JS']
  },
  {
    id: 'calculator-troll',
    name: 'The Calculator',
    description: 'A playful exploration of interface subversion. Not your standard arithmetic tool.',
    url: 'https://calculatorbynbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/calculatorbynbl',
    techStack: ['Experimental', 'Satire', 'React']
  },
  {
    id: 'portfolio-24',
    name: '2024 Archive',
    description: 'A retrospective look at previous design iterations and technical milestones from early 2024.',
    url: 'https://portfolio24-by-nbl.vercel.app/',
    repo: 'https://github.com/nabil-anis/my-portfolio',
    techStack: ['Archive', 'History', 'React']
  }
];
