/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Perarasu M', // shown in navbar, footer, hero, about
  pageTitle: 'Perarasu M – AI & Full-Stack Developer', // browser tab title
  role: 'AI & Full-Stack Developer', // footer subtitle
  email: 'arasumnps2005@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '918438549280',
  whatsappMessage: 'Hi Perarasu, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'AI & FULL-STACK DEVELOPER • COMPUTER VISION',
  headline: 'PERARASU M', // big text, use CAPS
  roles: ['AI DEVELOPER', 'FULL-STACK ENGINEER'] as [string, string],
  tagline: 'Building beyond boundaries. Engineering intelligent solutions. Turning imagination into impactful technology.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Perarasu M',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'BEYOND CODE. INTO INTELLIGENCE.',
  redWords: ['INTELLIGENCE.'],
};

/* ───────────── 4. ABOUT ───────────── */

export const ABOUT = {
  eyebrow: 'AI Developer · Computer Vision · Full-Stack',
  portrait: '/media/profile.webp', // 4:5 portrait photo
  portraitAlt: 'Portrait of Perarasu M',
  portraitCaption: 'AI & Full-Stack Developer', // small red text under the name on the photo
  paragraphs: [
    "I'm a B.Tech Information Technology engineer passionate about building intelligent, real-world solutions. From real-time computer vision systems to full-stack applications, I transform complex ideas into functional software using Python, Flask, React and Node.js. With 1,000+ coding problems solved on SkillRack, I bring a strong foundation in problem-solving, programming and software engineering.",
    "I'm pushing beyond traditional development into the next generation of AI, exploring Large Language Models, RAG architectures, AI agents and parameter-efficient fine-tuning with LoRA and QLoRA. My goal is to engineer intelligent, scalable and reliable products that bridge the gap between emerging technology and meaningful real-world impact.",
  ],
  technologies: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'React.js', 'Node.js'],
  focus: ['AI & Computer Vision', 'Generative AI & Agents', 'Full-Stack & Backend'],
};

// Paste this into src/data/portfolioData.ts (anywhere, e.g. right after the ABOUT block)
export const EDUCATION = [
  {
    school: "St. Joseph's College of Engineering",
    course: 'B.Tech Information Technology',
    years: '2023 – 2027',
    score: 'CGPA 8.19',
    place: 'Chennai, Tamil Nadu',
  },
  {
    school: 'Senthil Matric Higher Secondary School',
    course: 'Higher Secondary Education',
    years: '2021 – 2023',
    score: '88%',
    place: 'Dharmapuri, Tamil Nadu',
  },
];


/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/perarasu2713' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/perarasu-m-9156b7309' },
] as const;

export const RESUME = {
  url: '/Perarasu_M_Resume.pdf',
  fileName: 'Perarasu_M_Resume.pdf',
};

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Python', category: 'NumPy · Pandas · Scikit-learn', level: 'Advanced' },
  { name: 'Computer Vision', category: 'OpenCV · MediaPipe · Image Processing', level: 'Advanced' },
  { name: 'Flask & REST APIs', category: 'Flask · SQLite · MySQL', level: 'Proficient' },
  { name: 'MERN Stack', category: 'React.js · Node.js · Express.js · MongoDB', level: 'Proficient' },
  { name: 'LLMs & RAG', category: 'Prompt Engineering · AI Agents · Function Calling', level: 'Proficient' },
  { name: 'Data Analysis', category: 'Pandas · NumPy · Matplotlib', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = [
  'Python',
  'JavaScript',
  'Java',
  'HTML5',
  'CSS3',
  'React',
  'Node.js',
  'Express.js',
  'Flask',
  'MongoDB',
  'MySQL',
  'SQLite',
  'OpenCV',
  'TensorFlow',
  'Keras',
  'PyTorch',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'Git',
  'GitHub',
  'Chart.js',
  'FastAPI',
  'PostgreSQL',
  'Supabase',
  'Three.js',
  'GSAP',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  certificateUrl?: string;
  kind?: 'video' | 'software' | 'certificate';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'nextgen-drive-monitor',
    kind: 'software',
    title: 'NextGen Drive Monitor',
    subtitle: 'Real-time drowsiness detection that alerts before an accident',
    category: 'Computer Vision',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description:
      'I built a driver monitoring system that tracks eye closure, blinking and yawning with MediaPipe Face Mesh, using Eye and Mouth Aspect Ratios. It sounds voice and audio alarms, shows live stats on a Flask dashboard, and sends GPS-tagged emergency alerts through Telegram with a Gmail SMTP fallback.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'SQLite', 'Telegram Bot API'],
     liveUrl: 'https://neurodrive-ai-715536387364.asia-south1.run.app',
     repoUrl: 'https://github.com/perarasu2713/AI_Diver_Drowsiness_Detection',
  },
  {
    id: 'smart-finance-tracker',
    kind: 'software',
    title: 'Smart Personal Finance Tracker',
    subtitle: 'A full-stack MERN app that turns spending into insight',
    category: 'Full-Stack',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description:
      'I built a finance app for tracking income, expenses and spending patterns, with a responsive React dashboard and interactive Chart.js visuals. It runs on REST APIs with MongoDB storage, JWT authentication and personalised spending insights.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js', 'JWT'],
     liveUrl: 'https://smart-finance-tracker-1aki.vercel.app/',
     repoUrl: 'https://github.com/perarasu2713/Smart_Finance_Tracker',
  },
  // Projects 3–6 are placeholders: replace with finished work before publishing.
  {
    id: 'rag-document-assistant',
    kind: 'software',
    title: 'RAG Document Assistant',
    subtitle: 'Ask questions about your documents and get cited answers',
    category: 'Generative AI',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description:
      'A retrieval-augmented assistant that lets users upload PDFs and ask questions in plain language. Answers are grounded in the source text and cite where they came from.',
    tags: ['Python', 'LLM API', 'RAG', 'Flask'],
  },
  {
    id: 'ai-agent-toolkit',
    kind: 'software',
    title: 'AI Agent with Function Calling',
    subtitle: 'An assistant that calls tools and APIs to finish tasks',
    category: 'Generative AI',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description:
      'An AI agent that decides which tools to call, runs them through function calling and returns a finished result. It shows how LLMs can move from answering questions to completing tasks.',
    tags: ['Python', 'LLMs', 'Function Calling', 'REST APIs'],
  },
  {
    id: 'lora-fine-tuned-model',
    kind: 'software',
    title: 'LoRA Fine-Tuned Model',
    subtitle: 'A small language model adapted to a custom dataset',
    category: 'Machine Learning',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description:
      'I fine-tune a compact model on a custom dataset using LoRA and QLoRA with Hugging Face. The project covers training, evaluation and comparing results against the base model.',
    tags: ['PyTorch', 'Hugging Face', 'LoRA', 'QLoRA'],
  },
  {
    id: 'data-insights-dashboard',
    kind: 'software',
    title: 'Data Insights Dashboard',
    subtitle: 'Real-world data cleaned, analysed and visualised',
    category: 'Data Analysis',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description:
      'An analysis of a real-world dataset that covers cleaning, handling missing values and visualising trends. It builds on my data science internship work.',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  },
];

/* ───────────── 7b. CERTIFICATIONS (shown below About, same 3D grid as Projects) ─────────────
 * Images: put cert-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/certificates/
 * Set poster to the "-1.jpg" file. 6 cards fill the grid best.
 * certificateUrl: the link behind the "View Certificate" button (Google Drive "Anyone with the link"). */
export const CERTIFICATIONS: Project[] = [
  {
    id: 'mongodb-security',
    kind: 'certificate',
    title: 'Securing MongoDB Self-Managed',
    subtitle: 'Authentication & Authorization · MongoDB',
    category: 'Certification',
    poster: '/assets/certificates/cert-1-1.jpg',
    description:
      'I completed MongoDB’s course on securing self-managed deployments, covering authentication and authorization. It adds the security side to the MongoDB work I do in my MERN projects.',
    tags: ['MongoDB', 'Authentication', 'Authorization'],
    certificateUrl: 'https://drive.google.com/file/d/1c1fU2TSM9F4icW_xu0JD0y1dOHXsGUUI/view?usp=drive_link',
  },
  {
    id: 'nptel-mobile-vr-ai',
    kind: 'certificate',
    title: 'Mobile Virtual Reality and AI',
    subtitle: 'NPTEL Elite',
    category: 'Certification',
    poster: '/assets/certificates/cert-2-1.jpg',
    description:
      'I earned the NPTEL Elite certification in Mobile Virtual Reality and Artificial Intelligence, which sits alongside my computer vision and AI project work.',
    tags: ['NPTEL', 'Virtual Reality', 'AI'],
    certificateUrl: 'https://drive.google.com/file/d/1BRJabJ8yfSIGgpjID_Ouyvnc-tBlxVjE/view?usp=drive_link',
  },
  {
    id: 'python-data-science',
    kind: 'certificate',
    title: 'Python for Data Science',
    subtitle: 'BIG-SI-BUCKS',
    category: 'Certification',
    poster: '/assets/certificates/cert-3-1.jpg',
    description:
      'I completed Python for Data Science at BIG-SI-BUCKS, where I also worked as a data science intern in June 2025.',
    tags: ['Python', 'Data Science', 'Data Analysis'],
    certificateUrl: 'https://drive.google.com/file/d/1CpWWH1dzc1KJOi4I9T_sG0bkq8715f-a/view?usp=drive_link',
  },
  {
    id: 'sololearn-java',
    kind: 'certificate',
    title: 'Introduction to Java',
    subtitle: 'SoloLearn',
    category: 'Certification',
    poster: '/assets/certificates/cert-4-1.jpg',
    description:
      'I completed SoloLearn’s Introduction to Java, which built the object-oriented programming foundation I use across languages.',
    tags: ['Java', 'SoloLearn', 'OOP'],
    certificateUrl: 'https://drive.google.com/file/d/1qiELL0nlfZ8VHyUx3jniFc4MaruedUen/view?usp=drive_link',
  },
  {
    id: 'oracle-data-science',
    kind: 'certificate',
    title: 'Data Science Professional',
    subtitle: 'Oracle University',
    category: 'Certification',
    poster: '/assets/certificates/cert-5-1.jpg',
    description:
      'I earned the Data Science Professional certificate from Oracle University, covering the data science workflow from data to insight.',
    tags: ['Data Science', 'Oracle University'],
    certificateUrl: 'https://drive.google.com/file/d/19YxeR0D5MAzerj3ivjB763jMuyTNwU8R/view?usp=drive_link',
  },
  {
    id: 'hp-life-business-communications',
    kind: 'certificate',
    title: 'Business Communications',
    subtitle: 'HP LIFE · HP Foundation',
    category: 'Certification',
    poster: '/assets/certificates/cert-6-1.jpg',
    description:
      'I completed the Business Communications course from HP LIFE and the HP Foundation, which helps me explain technical work clearly to clients and teams.',
    tags: ['HP LIFE', 'HP Foundation', 'Communication'],
    certificateUrl: 'https://drive.google.com/file/d/1wUIoF5UhWpemeOk5sVxcYA2Pf8It2mxm/view?usp=drive_link',
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Custom Web App (MERN / Flask)', priceLabel: 'Starts from', price: '₹15,000', featured: true },
  { id: 'service-2', title: 'AI Chatbot & RAG Integration', priceLabel: 'Starts from', price: '₹12,000', featured: false },
  { id: 'service-3', title: 'Computer Vision Solutions', priceLabel: 'From – to', price: '₹10,000 – ₹30,000', featured: false },
  { id: 'service-4', title: 'REST API & Backend Development', priceLabel: 'From – to', price: '₹6,000 – ₹20,000', featured: false },
  { id: 'service-5', title: 'Data Analysis & Dashboards', priceLabel: 'From – to', price: '₹4,000 – ₹15,000', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 1000, suffix: '+', label: 'Coding Problems Solved' },
  { id: 'stat-2', value: 27, suffix: '+', label: 'Technologies' },
  { id: 'stat-3', value: 2, suffix: '', label: 'Internships Completed' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;