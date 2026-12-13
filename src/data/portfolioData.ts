export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Code2'
    | 'Palette'
    | 'TrendingUp'
    | 'PenTool'
    | 'GraduationCap'
    | 'Camera';
}

export interface ExperienceItem {
  id: string;
  date: string;
  title: string;
  company: string;
  description: string;
}

export interface EducationItem {
  id: string;
  date: string;
  degree: string;
  institution: string;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
}

export interface AboutDetail {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  highlights: string[];
}

export const HERO_PROFILE = {
  brandTitle: 'Portfolio',
  defaultName: 'Coding Tiger',
  subtitle: "I'm Mentor",
  intro:
    'I craft scalable full-stack web applications, refined user interfaces, and hands-on engineering curricula. Passionate about turning complex architectures into clean, reliable software and empowering developers to ship with confidence.',
  avatarUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_18.22.45_7be7b181.jpeg',
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com',
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com',
    },
    {
      name: 'GitHub',
      href: 'https://github.com',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com',
    },
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description:
      'Building fast, responsive full-stack web applications with React, Node.js, and modern cloud architectures.',
    iconName: 'Code2',
  },
  {
    id: 'ui-ux',
    title: 'UX/UI Design',
    description:
      'Designing intuitive digital interfaces, wireframes, and cohesive design systems focused on clarity and usability.',
    iconName: 'Palette',
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description:
      'Improving technical performance, structured metadata, and core web vitals to boost organic search visibility.',
    iconName: 'TrendingUp',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Creating cohesive visual identities, product graphics, and editorial brand collateral that stand out cleanly.',
    iconName: 'PenTool',
  },
  {
    id: 'mentorship',
    title: 'Mentorship & Training',
    description:
      'One-on-one engineering coaching, code reviews, and structured bootcamps for aspiring full-stack developers.',
    iconName: 'GraduationCap',
  },
  {
    id: 'photography',
    title: 'Photography',
    description:
      'Editorial portraits, workspace storytelling, and sharp product photography tailored for modern digital brands.',
    iconName: 'Camera',
  },
];

export const RESUME_COPY = {
  intro:
    'With over six years across product engineering, interface design, and technical mentorship, I bridge clean code with thoughtful user experience.',
  experience: {
    heading: 'My Experience',
    description:
      'Leading full-stack product delivery, mentoring engineering cohorts, and architecting resilient web platforms for startups and education teams.',
  },
  education: {
    heading: 'My Education',
    description:
      'Formal computer science foundations paired with specialized coursework in human-computer interaction and distributed web systems.',
  },
  skills: {
    heading: 'My Skills',
    description:
      'Core languages, frameworks, and databases I rely on daily to build reliable frontends, APIs, and data-driven platforms.',
  },
  about: {
    heading: 'About Me',
    description:
      'I am a developer, designer, and technical mentor committed to writing maintainable software and helping engineers level up their craft.',
  },
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-1',
    date: '2024 – Present',
    title: 'Lead Technical Mentor & Full-Stack Architect',
    company: 'Apex Code Academy',
    description:
      'Mentoring 400+ developers across React, TypeScript, Node.js, and SQL system design while leading internal learning platform architecture.',
  },
  {
    id: 'exp-2',
    date: '2022 – 2024',
    title: 'Senior Full-Stack Engineer',
    company: 'Northstar Digital Labs',
    description:
      'Architected multi-tenant SaaS dashboards, real-time analytics APIs, and reusable design system primitives serving 80K+ monthly active users.',
  },
  {
    id: 'exp-3',
    date: '2020 – 2022',
    title: 'Frontend Developer & UI Specialist',
    company: 'Brightline Studio',
    description:
      'Delivered responsive marketing sites, interactive product prototypes, and accessibility-audited interfaces with 98+ Lighthouse scores.',
  },
  {
    id: 'exp-4',
    date: '2019 – 2020',
    title: 'Junior Web Developer',
    company: 'PixelCraft Interactive',
    description:
      'Built custom client portals, REST integrations, and responsive templates using HTML5, CSS3, JavaScript, and Bootstrap.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-1',
    date: '2021 – 2023',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'National Institute of Technology',
    description:
      'Specialized in distributed web architectures, database optimization, and applied machine learning interfaces.',
  },
  {
    id: 'edu-2',
    date: '2017 – 2020',
    degree: 'B.Sc. in Computer Science',
    institution: 'Bengaluru City University',
    description:
      'Graduated with honors focusing on algorithms, relational database systems, and software engineering.',
  },
  {
    id: 'edu-3',
    date: '2020',
    degree: 'Full-Stack Web Engineering Certification',
    institution: 'Open Engineering Fellowship',
    description:
      'Intensive project-based training in React.js, Node.js, REST API security, and automated testing.',
  },
  {
    id: 'edu-4',
    date: '2019',
    degree: 'UX/UI Design Foundations',
    institution: 'Interaction Design Studio',
    description:
      'Studied visual hierarchy, wireframing, typography systems, and WCAG accessibility guidelines.',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {id: 'html5', name: 'HTML5', category: 'Markup'},
  {id: 'css3', name: 'CSS3', category: 'Styling'},
  {id: 'javascript', name: 'JavaScript', category: 'Language'},
  {id: 'sql', name: 'SQL', category: 'Database'},
  {id: 'python', name: 'Python', category: 'Backend / AI'},
  {id: 'bootstrap', name: 'Bootstrap', category: 'UI Kit'},
  {id: 'nodejs', name: 'Node.js', category: 'Runtime'},
  {id: 'reactjs', name: 'React.js', category: 'Frontend'},
];

export const ABOUT_DETAILS: AboutDetail[] = [
  {label: 'Name', value: 'Coding Tiger'},
  {label: 'Country', value: 'India'},
  {label: 'Industry', value: 'Software Engineering & Mentorship'},
  {label: 'Experience', value: '6+ Years'},
  {label: 'Address', value: 'Bengaluru, Karnataka, India'},
  {label: 'Availability', value: 'Open for Projects & Mentoring'},
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'fullstack-app',
    number: '01',
    title: 'Full Stack Web Application',
    category: 'Product Engineering',
    description:
      'An end-to-end team workspace and sprint management application featuring real-time Kanban boards, role-based access control, and interactive velocity reporting.',
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    image: '/src/assets/images/project_fullstack_app_1797055740218.jpg',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    highlights: [
      'Real-time task synchronization across team boards',
      'Role-based permissions and audit activity feed',
      'Responsive dark UI engineered for keyboard workflows',
    ],
  },
  {
    id: 'saas-website',
    number: '02',
    title: 'SaaS Website',
    category: 'Analytics Platform',
    description:
      'A conversion-focused SaaS landing experience and analytics suite built to monitor recurring revenue, regional growth cohorts, and customer retention metrics.',
    techStack: ['React.js', 'TypeScript', 'Node.js', 'SQL'],
    image: '/src/assets/images/project_saas_website_1797055741335.jpg',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    highlights: [
      'Interactive MRR, churn, and cohort revenue charts',
      'Sub-second filter queries backed by indexed SQL views',
      'High-contrast editorial hierarchy for clear executive scanning',
    ],
  },
  {
    id: 'ai-ml-project',
    number: '03',
    title: 'AI & Machine Learning Project',
    category: 'Applied AI Studio',
    description:
      'An interactive model evaluation and NLP pipeline studio that visualizes training runs, confusion matrices, precision-recall curves, and live inference logs.',
    techStack: ['Python', 'React.js', 'FastAPI', 'Tailwind CSS'],
    image: '/src/assets/images/project_ai_ml_1797055741407.jpg',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    highlights: [
      'Visual pipeline graph tracking preprocessing to classifier stages',
      'Confusion matrix and F1-score epoch curve diagnostics',
      'Clean REST bridge between Python ML workers and React UI',
    ],
  },
  {
    id: 'portfolio-website',
    number: '04',
    title: 'Portfolio Website',
    category: 'Editorial Showcase',
    description:
      'A high-contrast developer and creative studio portfolio pairing refined serif display typography with responsive project carousels and accessible dark surfaces.',
    techStack: ['React.js', 'CSS3', 'TypeScript', 'Tailwind CSS'],
    image: '/src/assets/images/project_portfolio_site_1797055741867.jpg',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    highlights: [
      'Editorial serif & geometric sans typographic pairing',
      'Keyboard-accessible project carousel and instant CV export',
      'Zero-dependency inline SVG technology iconography',
    ],
  },
];

export const CONTACT_INFO = {
  heading: "Let's Work Together.",
  intro:
    'Have a web application, UX overhaul, or mentorship cohort in mind? Reach out directly or send a message using the form and I will respond within one business day.',
  phone: '+91 98765 43210',
  email: 'hello@codingtiger.dev',
  country: 'India (Remote Worldwide)',
};
