export const profile = {
  name: 'Jaspinder Kaur Bahara',
  role: 'Software Engineer · Flutter & Backend',
  tagline: 'I build digital products that work beautifully.',
  intro:
    '3+ years building cross-platform Flutter apps and the FastAPI backends behind them: real-time IoT dashboards, B2B marketplaces with live pricing and payments, and finance and workforce apps.',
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
    slug: 'inckt', cardScreens: ['inckt/login', 'inckt/builder', 'inckt/data'], kind: 'mobile', summary: 'Real-time IoT monitoring with a custom dashboard builder and automation triggers.', contribution: 'Flutter app, UI/UX redesign & FastAPI backend APIs', stack: ['Flutter', 'FastAPI', 'PostgreSQL'], tint: '#231d27', title: 'Inckt', category: 'IoT Monitoring & Automation Platform', tags: ['Flutter', 'FastAPI', 'IoT'],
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
    slug: 'aastha', cardScreens: ['aastha/home', 'aastha/product', 'aastha/featured'], kind: 'mobile', summary: 'B2B jewellery marketplace with live bullion pricing, cart and order workflows.', contribution: 'Flutter app development & API integration', stack: ['Flutter', 'REST APIs', 'Razorpay'], tint: '#2a1d1f', title: 'Aastha', category: 'B2B Jewellery Marketplace', tags: ['Flutter', 'E-commerce', 'Payments'],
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
      { src: 'aastha/cart', caption: 'Cart with live rates & weight breakdown' },
      { src: 'aastha/address', caption: 'Checkout step 1: delivery address' },
      { src: 'aastha/kachi', caption: 'Kachi balance selection' },
      { src: 'aastha/payment', caption: 'Payment with proof upload' },
    ],
  },
  {
    slug: 'xpence-ai', cardScreens: ['xpence-ai/home', 'xpence-ai/budgets', 'xpence-ai/splitbills'], kind: 'mobile', summary: 'Expense tracking with automated categorisation, bill splitting and analytics.', contribution: 'Flutter app development', stack: ['Flutter', 'fl_chart', 'Biometric auth'], tint: '#1b2420', title: 'Xpence AI', category: 'Smart Personal Finance App', tags: ['Flutter', 'AI', 'FinTech'],
    overview: 'AI-powered expense app with automated categorisation, analytics dashboards and structured data visualisation.',
    highlights: [
      '3-step bill splitter with equal and unequal splits',
      'Receipt attachments, recurring transactions, fl_chart analytics and CSV export',
      'Google Sign-In, OTP with SMS autofill, biometric login, and SMS reading that adds transactions as expenses',
    ],
    screens: [
      { src: 'xpence-ai/home', caption: 'Home with quick actions and empty states' },
      { src: 'xpence-ai/budgets', caption: 'Budget overview, category budgets & spend chart' },
      { src: 'xpence-ai/set-budget', caption: 'Set budget: category picker' },
      { src: 'xpence-ai/transactions', caption: 'Transactions with debit/credit trends' },
      { src: 'xpence-ai/account', caption: 'Account details & transaction flow' },
      { src: 'xpence-ai/splitbills', caption: 'Split bills: groups and recent splits' },
      { src: 'xpence-ai/notifications', caption: 'Notifications: settle-up reminders & invites' },
    ],
  },
  {
    slug: 'time-logger', cardScreens: ['time-logger/calendar', 'time-logger/home', 'time-logger/leaves'], kind: 'mobile', summary: 'Workforce time tracking with attendance, leave and role-based workflows.', contribution: 'Flutter app development', stack: ['Flutter', 'JWT auth', 'Offline sync'], tint: '#1c2029', title: 'Time Logger', category: 'Employee & Workforce Management', tags: ['Flutter', 'REST API', 'Real-time'],
    overview: 'Workforce time tracking with attendance logging, role-based workflows and real-time productivity monitoring.',
    highlights: [
      'Real-time punch in/out, leave workflows and attendance regularisation',
      'Biometric/PIN app lock and JWT sessions with Dio interceptors and automatic token refresh',
      'Cache-first data layer with parallel background sync and retry logic so the UI renders instantly',
    ],
    screens: [
      { src: 'time-logger/home', caption: 'Home with time tracker, punch out & leave balance' },
      { src: 'time-logger/calendar', caption: 'Attendance calendar & month summary' },
      { src: 'time-logger/leaves', caption: 'Leave balance, requests & apply' },
    ],
  },
  {
    slug: 'itsonlysaara', kind: 'web', summary: 'Jewellery e-commerce storefront with product listings and a custom layout.', contribution: 'Storefront design & WordPress build', stack: ['WordPress', 'E-commerce', 'UI design'], tint: '#261c1f', title: 'ItsOnlySaara', category: 'Jewellery E-commerce Website', tags: ['WordPress', 'E-commerce'],
    overview: 'Designed and built a WordPress storefront: product listings, layout customisation and iterative UI improvements with stakeholders.',
    highlights: [] as string[],
    screens: [
      { src: 'itsonlysaara/home', caption: 'Home: category menu, hero and featured collections' },
      { src: 'itsonlysaara/occasions', caption: 'Shop by occasion: For the Bride & For the Girl in You' },
      { src: 'itsonlysaara/how-it-works', caption: 'SAARA Exclusive: how it works & Saara\'s Vows' },
      { src: 'itsonlysaara/wholesale', caption: 'Wholesale partnership & bulk orders' },
      { src: 'itsonlysaara/footer', caption: 'Brand values and footer' },
    ],
  },
];

export const process = [
  { title: 'Discover', desc: 'Understand the goal, the users and the limits.' },
  { title: 'Design', desc: 'Map the flows and screens before any code.' },
  { title: 'Develop', desc: 'Build the app and the APIs behind it.' },
  { title: 'Deliver', desc: 'Test, release and keep improving.' },
];

export const experience = [
  {
    role: 'Application Developer',
    company: 'Exackt Techfleeters Pvt. Ltd.',
    location: 'Jaipur, Rajasthan',
    period: 'Aug 2023 — Present',
    desc: 'Build and ship cross-platform products end to end, from client requirements to production release.',
    points: [
      'Develop cross-platform Flutter apps for Android and iOS on Clean Architecture and MVVM',
      'Build and integrate REST APIs with Python and FastAPI; real-time features over WebSockets',
      'Implement authentication and app security: JWT sessions, OTP, biometric login and token refresh',
      'Design background workers and asynchronous processing for reliable data sync',
      'Gather and clarify client requirements and communicate progress with stakeholders',
      'Own production builds, releases and deployment of client applications',
    ],
    tags: ['Flutter', 'Firebase', 'Figma'],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Exackt Techfleeters Pvt. Ltd.',
    location: 'Jaipur, Rajasthan',
    period: 'Jan 2023 — Jul 2023',
    desc: 'Shipped UI modules, API integrations and features on live client projects. Converted to full-time on performance.',
    points: [] as string[],
    tags: ['Flutter', 'Dart', 'REST APIs'],
  },
];

export const education = { degree: 'Master of Computer Applications (MCA)' };

export const educationList = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Birla Institute of Technology, Mesra', period: '2021 — 2023' },
  { degree: 'B.Sc. in Computer Science', school: 'Vikram University', period: '2017 — 2020' },
];

// Technical expertise. `icon` is a Simple Icons key; items without one show a monogram.
export const skills = [
  { title: 'Mobile Engineering', code: 'mobile', note: 'Cross-platform apps for Android and iOS from a single Flutter codebase.', items: [
    { name: 'Flutter', icon: 'siFlutter' }, { name: 'Dart', icon: 'siDart' }, { name: 'Android', icon: 'siAndroid' }, { name: 'iOS', icon: 'siApple' } ] },
  { title: 'Software Architecture', code: 'architecture', note: 'Feature-first, testable structure with predictable state management.', items: [
    { name: 'Clean Architecture' }, { name: 'MVVM' }, { name: 'Riverpod' }, { name: 'Bloc / Cubit' }, { name: 'GetX', icon: 'siGetx' } ] },
  { title: 'Backend & Integrations', code: 'backend', note: 'APIs, data stores, authentication and real-time communication.', items: [
    { name: 'Python', icon: 'siPython' }, { name: 'FastAPI', icon: 'siFastapi' }, { name: 'PostgreSQL', icon: 'siPostgresql' }, { name: 'MongoDB', icon: 'siMongodb' },
    { name: 'Redis', icon: 'siRedis' }, { name: 'Firebase', icon: 'siFirebase' }, { name: 'REST APIs' }, { name: 'WebSockets' } ] },
  { title: 'DevOps & Deployment', code: 'deploy', note: 'Version control, containers, pipelines and store releases.', items: [
    { name: 'Git', icon: 'siGit' }, { name: 'Docker', icon: 'siDocker' }, { name: 'Azure DevOps' }, { name: 'CI/CD' },
    { name: 'Google Play Store', icon: 'siGoogleplay' }, { name: 'App Store', icon: 'siAppstore' } ] },
];

export const tools = ['Flutter', 'Dart', 'Firebase', 'Figma', 'WordPress', 'GitHub', 'Postman', 'VS Code', 'Android Studio', 'Docker', 'FastAPI', 'PostgreSQL'];

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Native' },
  { name: 'Punjabi', level: 'Native' },
];
