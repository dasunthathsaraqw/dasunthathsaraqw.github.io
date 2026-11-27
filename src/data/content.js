// Single source of truth for every piece of text on the site.
// Update this file to change the portfolio — components only render it.

export const profile = {
  name: 'Dasun Thathsara Hemachandra',
  shortName: 'Dasun Thathsara',
  role: 'Software Engineer',
  location: 'Colombo, Sri Lanka',
  email: 'thathsarahema18@gmail.com',
  phone: '+94 77 540 9408',
  whatsapp: 'https://wa.me/94775409408',
  linkedin: 'https://www.linkedin.com/in/thathsarahema',
  github: 'https://github.com/dasunthathsaraqw',
  resume: '/Dasun-Thathsara-Hemachandra-Resume.pdf',
  careerStartYear: 2023,
  headline: 'Software Engineer building beyond the code.',
  intro:
    "I build scalable applications, integrate payment, banking and AI services, and run the technology behind real business operations — from full-stack development and deployments to infrastructure and team leadership.",
  tagline: 'Engineering solutions. Owning systems. Leading delivery.',
  keyMessage:
    'I build software, integrate systems, manage production environments, solve business problems through technology, and take ownership of delivery.',
  focus: ['ERP & Business Systems', 'Full-Stack Engineering', 'Integrations', 'Technical Leadership'],
};

export const yearsOfExperience = () =>
  Math.max(3, new Date().getFullYear() - profile.careerStartYear);

export const about = {
  paragraphs: [
    "I'm a full-stack Software Engineer with 3+ years of professional experience, currently at LessTaxi — a Sri Lankan travel and transportation business — where I build and run the ERP, eCommerce and internal management systems the company operates on every day.",
    'My core stack is JavaScript and TypeScript across the MERN ecosystem and Next.js, but my work rarely stops at application code. I integrate payment gateways and bank QR payments, deploy and containerize services, manage servers and backups, and take responsibility for systems after they go live.',
    "I've also grown into leading the development team: breaking business requirements into technical work, assigning and following up on tasks, mentoring juniors and interns, and working directly with management on what to build next.",
  ],
  strengths: [
    { title: 'Ownership', text: 'I take systems from requirement to production and stay accountable for them afterwards.' },
    { title: 'Adaptability', text: 'Comfortable moving across frontend, backend, infrastructure and unfamiliar stacks to deliver.' },
    { title: 'Business awareness', text: 'I build for operations, sales, accounting and management — not just for the spec.' },
    { title: 'Leadership', text: 'Coordinating people, priorities and technical execution toward business goals.' },
  ],
  journey: [
    { stage: 'Software Engineering', text: 'Building frontend, backend, full-stack and mobile applications across multiple stacks.' },
    { stage: 'System Integration', text: 'Connecting applications to payment gateways, banks, communication platforms, maps and AI.' },
    { stage: 'Production & Infrastructure', text: 'Owning deployments, containers, servers, databases, cloud storage and backups.' },
    { stage: 'AI & Innovation', text: 'AI integrations, tourism price prediction and AI agent development.' },
    { stage: 'Technical Leadership', text: 'Coordinating the team, mentoring developers and turning business goals into delivery.' },
  ],
};

export const experience = [
  {
    role: 'Software Engineer',
    company: 'LessTaxi',
    period: 'Aug 2026 — Present',
    current: true,
    summary:
      'Own end-to-end delivery and reliability of business-critical ERP and internal management systems for a travel, tourism and transportation business.',
    points: [
      'Own architecture, development, deployment and production support for the ERP and internal management systems.',
      'Lead the development team technically — coordinating tasks, reviewing implementations, mentoring juniors and maintaining delivery standards.',
      'Accountable for production systems and critical incidents: diagnosing root causes, coordinating fixes and keeping operations running.',
      'Translate management and operational requirements into practical technical solutions and prioritise high-impact features.',
      'Lead technical decisions across application architecture, API design, database structure, deployment processes and performance.',
    ],
    tags: ['MERN', 'Next.js', 'Docker', 'Kubernetes', 'AWS S3', 'Team Leadership'],
  },
  {
    role: 'Associate Software Engineer',
    company: 'LessTaxi',
    period: '2026 — Aug 2026',
    points: [
      "Managed the company's eCommerce platform as acting Product Owner, handling feature planning and prioritisation.",
      'Implemented Docker containerization for consistent deployments.',
      'Contributed to a microservices-based architecture for scalable backend services.',
      'Handled cross-team communication and stakeholder coordination.',
    ],
    tags: ['Product Ownership', 'Docker', 'Microservices'],
  },
  {
    role: 'Software Engineering Intern',
    company: 'LessTaxi',
    period: '2025 — 2026',
    points: [
      'Developed frontend components using React.js and Tailwind CSS.',
      'Assisted in backend API development and database schema design.',
      'Worked in an Agile team with a Git-based workflow; took part in code reviews and debugging sessions.',
    ],
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Agile'],
  },
  {
    role: 'Freelance Software Developer',
    company: 'Self-Employed',
    period: '2023 — Present',
    current: true,
    points: [
      'Developed full-stack web applications for a range of clients.',
      'Designed scalable REST APIs and database architectures.',
      'Managed the complete project lifecycle, from requirement gathering to deployment and maintenance.',
    ],
    tags: ['Full-Stack', 'REST APIs', 'Database Design'],
  },
];

// What I build and run at LessTaxi — shown as a grid of domains.
export const businessSystems = [
  'Reservations & bookings',
  'Tours & rides',
  'Quotations & tour planning',
  'Checkout & payments',
  'Payment tracking & reconciliation',
  'Invoice generation',
  'Accounting workflows',
  'Admin dashboards',
  'Real-time operational dashboards',
  'Sales & business reporting',
  'Internal management tools',
  'Process automation',
];

// Honest proficiency tiers instead of percentage bars.
export const expertise = [
  {
    area: 'Full-Stack & Frontend',
    level: 'Core',
    description:
      'Component-based React and Next.js applications — dashboards, admin panels, forms, tables and operational workflows connected to REST APIs.',
    items: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS', 'State management', 'Responsive UI'],
  },
  {
    area: 'Backend & APIs',
    level: 'Core',
    description:
      'Express and Node.js services with layered route → controller → service structure, validation, error handling and third-party integrations.',
    items: ['Node.js', 'Express.js', 'REST API design', 'NestJS', 'Microservices', 'WebSockets', 'Laravel / PHP'],
  },
  {
    area: 'Databases & Storage',
    level: 'Core',
    description:
      'Schema design, queries and aggregation for operational data, plus backups and storage for business-critical records.',
    items: ['MongoDB', 'SQL', 'PostgreSQL', 'Database design', 'Migrations', 'Backups', 'AWS S3', 'Redis', 'DynamoDB'],
  },
  {
    area: 'DevOps & Infrastructure',
    level: 'Hands-on',
    description:
      'Production deployments, containerization and the servers behind them — including troubleshooting when releases go wrong.',
    items: ['Docker', 'Kubernetes', 'CI/CD', 'Git', 'Server management', 'AWS', 'AWS Lambda'],
  },
  {
    area: 'AI & Intelligent Systems',
    level: 'Hands-on',
    description:
      'AI features in backend workflows, predictive models for tourism pricing, and agent-based automation.',
    items: ['Google Gemini API', 'AI agents', 'Price prediction', 'AI-assisted engineering'],
  },
  {
    area: 'Mobile & Other',
    level: 'Working knowledge',
    description:
      'Cross-platform and native mobile work, browser extensions, and additional languages beyond the JavaScript ecosystem.',
    items: ['React Native', 'Kotlin', 'Java', 'Python', 'C++', 'Chrome extensions'],
  },
];

export const integrations = [
  {
    name: 'PayHere',
    category: 'Payment gateway',
    text: 'Integrated the PayHere gateway with application backends to process real customer transactions within checkout and payment workflows.',
  },
  {
    name: 'HNB SOLO',
    category: 'Banking · Dynamic QR',
    text: 'Connected business applications to bank-supported payments, generating dynamic QR codes per transaction and handling the payment logic on the backend.',
    highlight: true,
  },
  {
    name: 'Freshchat API',
    category: 'Customer communication',
    text: 'Connected Freshchat customer communication with internal business applications through API-driven workflows.',
  },
  {
    name: 'Google Maps API',
    category: 'Location & mapping',
    text: 'Built map and location features for travel, tour and transportation workflows.',
  },
  {
    name: 'Google Gemini API',
    category: 'Generative AI',
    text: 'Integrated Gemini into backend services, turning model responses into application features such as tour-related content generation.',
  },
];

export const ai = {
  caseStudy: {
    title: 'Tourism Price Prediction',
    context: 'Sri Lankan tourism · Sales enablement',
    problem:
      'Prices for tourist attractions and travel services vary with many factors, which makes quoting slow and inconsistent for the sales team.',
    approach:
      'Predictive models that estimate prices for Sri Lankan tourism attractions and tourist-related offerings, built around how the sales team prepares offers.',
    users: 'Sales team — preparing quotations, responding to leads and pricing offers.',
    purpose: 'Faster, better-informed quotations and lead handling backed by data instead of guesswork.',
  },
  areas: [
    { title: 'Gemini integrations', text: 'Request handling, prompt-driven behaviour and response processing inside existing backend workflows.' },
    { title: 'AI agent development', text: 'Building agent-based workflows with agent frameworks — structured instructions, tools and task automation.' },
    { title: 'AI-assisted engineering', text: 'Using AI to research unfamiliar APIs, investigate errors and accelerate delivery, while owning the final decisions.' },
  ],
};

export const operations = [
  {
    title: 'Deployments',
    points: ['Ship frontend and backend releases to production', 'Manage deployment configuration and environments', 'Troubleshoot failed releases and environment issues'],
  },
  {
    title: 'Containers',
    points: ['Containerize applications and services with Docker', 'Work with Kubernetes-based orchestration environments', 'Keep environments consistent from development to production'],
  },
  {
    title: 'Servers & infrastructure',
    points: ['Maintain the servers that run business applications', 'Investigate issues across application and infrastructure layers', 'Keep operational systems available for internal teams'],
  },
  {
    title: 'Data protection',
    points: ['Own database backup processes for production systems', 'Back up invoices and critical resources to AWS S3', 'Plan for recovery and business continuity'],
  },
];

export const leadership = {
  intro:
    'My role has grown from writing code to coordinating the people writing it — making sure technical work moves toward what the business actually needs.',
  pillars: [
    { title: 'Task allocation', text: 'Break requirements into actionable work, assign it, and reprioritise when business needs change.' },
    { title: 'Delivery follow-up', text: 'Track progress, surface blockers early and make sure unfinished work keeps moving.' },
    { title: 'Mentoring', text: 'Guide junior developers and interns through tasks, debugging and how the wider system fits together.' },
    { title: 'Working with management', text: 'Explain technical constraints, propose approaches and turn requests into implementation plans.' },
    { title: 'Code standards', text: 'Review implementations and hold the team to consistent delivery standards.' },
    { title: 'Product ownership', text: 'Acted as Product Owner for the eCommerce platform — planning and prioritising features.' },
  ],
};

export const featuredProject = {
  title: 'Weekly Report Generator & Team Dashboard',
  summary:
    'A full-stack monorepo where team members submit weekly reports (tasks, blockers, achievements, hours), managers review and approve them, and a dashboard surfaces team-wide analytics — with a Gemini-powered AI assistant for ad-hoc questions and weekly team summaries.',
  highlights: [
    'Layered Express + Mongoose API: routes → controllers → services → repositories, with only repositories touching models.',
    'JWT auth via httpOnly cookies and role-based access control (team member / manager) with per-report ownership checks.',
    'Next.js App Router frontend, route-grouped by role, talking to the API through a single typed fetch client.',
    'Review workflow with draft → submitted → needs correction → approved states and full version history.',
    'Recharts dashboard widgets and a manager-only AI chat assistant backed by Google Gemini.',
    'Jest + Supertest RBAC test suite running against in-memory repositories — no live database needed in CI.',
  ],
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'Mongoose', 'Gemini', 'Cloudinary', 'Recharts', 'Jest'],
  github: 'https://github.com/dasunthathsaraqw/weekly-report-generator-and-team-dashboard',
  materials: 'https://drive.google.com/drive/folders/12Jp24qTwqiW1osF5nYA4wVwYMYYLuIH8?usp=sharing',
};

export const professionalWork = {
  title: 'LessTaxi production systems',
  note: 'Company work — described at a level that is safe to share publicly.',
  items: [
    { title: 'Booking & tour operations', text: 'Reservations, rides, tours, quotations and tour planning modules.' },
    { title: 'Payments & invoicing', text: 'Checkout, PayHere, dynamic bank QR payments, payment tracking and invoice generation.' },
    { title: 'Operational dashboards', text: 'Real-time KPI, sales and operations dashboards built on live business data.' },
    { title: 'AI features', text: 'Gemini-powered tour generation and tourism price prediction for the sales team.' },
    { title: 'Platform & infrastructure', text: 'Docker deployments, server management, database and S3 backups.' },
  ],
};

export const earlierProjects = [
  {
    title: 'PawPal — Pet Care System',
    text: 'MERN application for pet healthcare: appointments, digital medical records, adoption and lost-pet reporting, with role-based dashboards.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind'],
    github: 'https://github.com/dasunthathsaraqw/PawPal-Pet-Care-Management-System',
  },
  {
    title: 'TrainGo — Train Ticket Booking',
    text: 'Java web application for booking train tickets and managing passengers, with automated email confirmations.',
    stack: ['Java', 'HTML', 'CSS'],
    github: 'https://github.com/dasunthathsaraqw/TrainGo-Train-Ticket-Booking-System',
  },
  {
    title: 'TheFinancer — Finance Tracker',
    text: 'Android app for expense tracking and budgeting with interactive charts (MPAndroidChart) and local persistence.',
    stack: ['Kotlin', 'Android', 'MPAndroidChart'],
    github: 'https://github.com/dasunthathsaraqw/TheFinancer-Personal-Financer-Tracker-App',
  },
  {
    title: 'DocCare — Medical Appointments',
    text: 'Java web application for booking doctor appointments online, with scheduling, patient management and email confirmations.',
    stack: ['Java', 'HTML', 'CSS'],
    github: 'https://github.com/dasunthathsaraqw',
  },
];

export const certifications = [
  {
    name: 'MongoDB Node.js Developer Path',
    issuer: 'MongoDB',
    date: 'Oct 2025',
    credentialId: 'MDBy374z9p5ls',
    skills: ['MongoDB', 'Node.js'],
    featured: true,
  },
  { name: 'Explore App Development with the MERN Stack', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['React.js', 'MongoDB'] },
  { name: 'React Essential Training', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['Front-End Development', 'Web Development'] },
  { name: 'React: State Management', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['State Management'] },
  { name: 'React Native Essential Training', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['React Native'] },
  { name: 'Learning the JavaScript Language', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['JavaScript'] },
  { name: 'Tailwind CSS 4 Essential Training', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['Tailwind CSS', 'CSS'] },
  { name: 'Project Management Foundations', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['Project Management'] },
  { name: 'Getting Started with Professional Scrum', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['Agile Project Management', 'Scrum'] },
  { name: 'Scrum: The Basics', issuer: 'LinkedIn Learning', date: 'Jul 2025', skills: ['Scrum'] },
];

export const education = {
  degree: 'BSc (Hons) in Software Engineering',
  school: 'Sri Lanka Institute of Information Technology (SLIIT)',
  location: 'Colombo, Sri Lanka',
  period: '2023',
  gpa: '3.6 / 4.0',
};

export const careerDirection = [
  'Senior Software Engineering',
  'Technical Team Leadership',
  'Engineering Management',
  'Technical Project Management',
  'Business-to-Technology Management',
];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
