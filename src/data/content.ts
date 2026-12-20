export const profile = {
  name: 'Jaspinder Kaur Bahara',
  role: 'Flutter Developer & Software Engineer',
  tagline: 'I build digital products that work beautifully.',
  intro:
    'Flutter Developer & Software Engineer building scalable mobile applications, intuitive interfaces and reliable backend systems.',
  location: 'Based in Jaipur, India · Working worldwide',
  resume: '/Jaspinder_Kaur_Bahara_Resume.pdf',
  email: 'jaspinderkaurjk08@gmail.com',
  whatsapp: 'https://wa.me/919399931040',
  phone: '+91 93999 31040',
  linkedin: 'https://www.linkedin.com/in/jaspinder-kaur-bahara-60640722a/',
  github: 'https://github.com/jaspinder08',
  // Drop a photo at public/portrait.jpg and set this to '/portrait.jpg'
  portrait: '/portrait.jpg' as string,
};

export const about = [
  'My strength lies in bridging design and engineering — from structured design systems and pixel-precise interfaces to maintainable architectures with Flutter, Firebase and REST APIs.',
  'I build Android and iOS apps for IoT, B2B commerce and expense tracking — strong in state management (Provider, GetX, Riverpod), REST APIs, Firebase and Razorpay, using MVVM and Clean Architecture, with experience in native SDK integration and production delivery.',
  'Beyond features, I think in systems. I care about performance, interaction details, spacing and usability, and keep exploring tools that raise both product quality and engineering standards.',
];

// Project gallery + case studies (detail text comes from the original résumé content).
// Drop each mockup at public/projects/<slug>.webp (or .png/.jpg).
export const projects = [
  {
    slug: 'inckt', tint: '#231d27', title: 'Inckt', category: 'IoT Monitoring & Automation Platform', tags: ['Flutter', 'FastAPI', 'IoT'],
    overview: 'Real-time device monitoring and control. Built dashboard interfaces, integrated APIs, and now leading a full UI/UX redesign in Figma.',
    highlights: [
      'Feature-first Clean Architecture across 11 modules with a token-based light/dark design system',
      'Drag-and-resize dashboard builder with Syncfusion gauges and fl_chart bound to live data streams',
      'Multi-step automation trigger builder with execution logs',
      'FCM + local notifications with a filterable notification centre',
      'Email OTP with SMS autofill, Google Sign-In, biometric login, JWT refresh and subscription billing (card, UPI, netbanking)',
      'Supporting backend APIs with Python, FastAPI and PostgreSQL; CI/CD and production management',
    ],
    screens: [
      { src: 'inckt/login', caption: 'Email OTP & Google Sign-In' },
      { src: 'inckt/builder', caption: 'Drag-and-resize dashboard builder' },
      { src: 'inckt/widgets', caption: 'Widget library' },
      { src: 'inckt/data', caption: 'Live stream data & charts' },
      { src: 'inckt/trigger', caption: 'Multi-step automation triggers' },
      { src: 'inckt/settings', caption: 'Account, billing & preferences' },
    ],
  },
  {
    slug: 'aastha', tint: '#2a1d1f', title: 'Aastha', category: 'B2B Jewellery Marketplace', tags: ['Flutter', 'E-commerce', 'Payments'],
    overview: 'B2B e-commerce for silver and gold jewellery businesses: cart management, secure payment gateway and order workflows on a scalable Flutter architecture.',
    highlights: [
      'Live bullion rate polling with weight, labour and GST breakdowns and a 3-step checkout with payment proof uploads',
      'Cache-first home feed, 400 ms debounced cart sync and 500 ms debounced search with caching for faster loads and fewer API calls',
      'Server-driven catalogue with multi-attribute filters, infinite scroll, SKU variant switching and deep-link sharing',
      'Dio interceptors with 401 handling, offline recovery, forced updates, PDF invoices, Razorpay and in-app notifications',
    ],
    screens: [
      { src: 'aastha/home', caption: 'Home with live gold & silver rates' },
      { src: 'aastha/categories', caption: 'Category browsing' },
      { src: 'aastha/featured', caption: 'Featured collections & products' },
      { src: 'aastha/product', caption: 'Product detail & add to cart' },
    ],
  },
  {
    slug: 'xpence-ai', tint: '#1b2420', title: 'Xpence AI', category: 'Smart Personal Finance App', tags: ['Flutter', 'AI', 'FinTech'],
    overview: 'AI-powered expense app with automated categorisation, analytics dashboards and structured data visualisation.',
    highlights: [
      '3-step bill splitter with equal and unequal splits',
      'Receipt attachments, recurring transactions, fl_chart analytics and CSV export',
      'Google Sign-In, OTP with SMS autofill, biometric login, and SMS reading that adds transactions as expenses',
    ],
  },
  {
    slug: 'time-logger', tint: '#1c2029', title: 'Time Logger', category: 'Employee & Workforce Management', tags: ['Flutter', 'REST API', 'Real-time'],
    overview: 'Workforce time tracking with attendance logging, role-based workflows and real-time productivity monitoring.',
    highlights: [
      'Real-time punch in/out, leave workflows and attendance regularisation',
      'Biometric/PIN app lock and JWT sessions with Dio interceptors and automatic token refresh',
      'Cache-first data layer with parallel background sync and retry logic so the UI renders instantly',
    ],
  },
  {
    slug: 'itsonlysaara', tint: '#261c1f', title: 'ItsOnlySaara', category: 'Jewellery E-commerce Website', tags: ['WordPress', 'E-commerce'],
    overview: 'Designed and built a WordPress storefront: product listings, layout customisation and iterative UI improvements with stakeholders.',
    highlights: [] as string[],
  },
];

export const process = [
  { title: 'Discover', desc: 'Understand the problem.' },
  { title: 'Design', desc: 'Create intuitive experiences.' },
  { title: 'Develop', desc: 'Build scalable solutions.' },
  { title: 'Deliver', desc: 'Test, launch and refine.' },
];

export const experience = [
  {
    role: 'Application Developer',
    company: 'Exackt Techfleeters Pvt. Ltd.',
    location: 'Jaipur, Rajasthan',
    period: 'Aug 2023 — Present',
    desc: 'Lead Flutter UI development and API integrations across mobile and web, and own releases from build to Play Store.',
    tags: ['Flutter', 'Firebase', 'Figma'],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Exackt Techfleeters Pvt. Ltd.',
    location: 'Jaipur, Rajasthan',
    period: 'Jan 2023 — Jul 2023',
    desc: 'Shipped UI modules, API integrations and features on live client projects. Converted to full-time on performance.',
    tags: ['Flutter', 'Dart', 'REST APIs'],
  },
];

export const education = { degree: 'Master of Computer Applications (MCA)' };

export const educationList = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Birla Institute of Technology, Mesra', period: '2021 — 2023' },
  { degree: 'B.Sc. in Computer Science', school: 'Vikram University', period: '2017 — 2020' },
];

// Technical expertise. `logos` are Simple Icons keys (brand marks); `chips` are text-only (no official mark).
export const skills = [
  { title: 'Mobile Engineering', code: 'mobile', logos: ['siFlutter', 'siDart', 'siAndroid', 'siApple'], chips: [] as string[], note: 'Cross-platform Android & iOS apps' },
  { title: 'Software Architecture', code: 'architecture', logos: [] as string[], chips: ['Clean Architecture', 'MVVM', 'Riverpod', 'BLoC', 'GetX'], note: 'Feature-first, testable structure' },
  { title: 'Backend & Integrations', code: 'backend', logos: ['siPython', 'siFastapi', 'siFirebase', 'siPostgresql'], chips: ['REST', 'WebSockets'], note: 'APIs, auth, data and realtime' },
  { title: 'Design & Deployment', code: 'deploy', logos: ['siFigma', 'siGit', 'siDocker', 'siGithubactions'], chips: ['App Store', 'Play Store'], note: 'From Figma to store release' },
];

export const tools = ['Flutter', 'Dart', 'Firebase', 'Figma', 'WordPress', 'GitHub', 'Postman', 'VS Code', 'Android Studio', 'Docker', 'FastAPI', 'PostgreSQL'];

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Native' },
  { name: 'Punjabi', level: 'Native' },
];
