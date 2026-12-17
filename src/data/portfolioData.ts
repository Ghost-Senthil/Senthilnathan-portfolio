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
  date?: string;
  level: string;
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
  brandTitle: 'Senthilnathan.',
  defaultName: 'S. Senthilnathan',
  subtitle: "I'm an AI & Machine Learning Enthusiast",
  intro:
    'Passionate about Artificial Intelligence, Machine Learning, and Data Science. I enjoy building intelligent applications and exploring innovative technologies to solve real-world problems.',
  avatarUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_18.22.45_7be7b181.jpeg',
  socials: [
    {
      name: 'GitHub',
      href: 'https://github.com/Ghost-Senthil',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/senthil-nathan-82b238326',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/___sweety_boy_?fqnt=MTh1cjVtZnQ2MGl1OQ==',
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
    'I am a passionate B.Sc. Information Technology student interested in Artificial Intelligence, Machine Learning, and Data Science. I am eager to learn new technologies, build practical projects, and grow into a skilled AI developer. I bring curiosity, dedication, and a strong willingness to improve my technical skills.',
  experience: {
    heading: 'Internship Experience',
    description:
      'My current internship learning experience in Artificial Intelligence and Machine Learning.',
  },
  education: {
    heading: 'Education',
    description:
      'Currently in the final year of my B.Sc. Information Technology degree at Pope’s College.',
  },
  skills: {
    heading: 'Foundational Skills',
    description:
      'Foundational topics I am learning and developing through study and practice.',
  },
  about: {
    heading: 'About Me',
    description:
      'I am an aspiring AI and Machine Learning developer with a background in Information Technology. I am currently developing my skills through learning and internship experience. My goal is to build intelligent applications and establish a career in the AI industry.',
  },
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-1',
    date: 'December 2026 – Present',
    title: 'AI & Machine Learning Intern',
    company: 'Digisailor',
    description:
      'Currently pursuing a one-month internship in Artificial Intelligence and Machine Learning at Digisailor. Exploring AI/ML concepts, improving technical knowledge, and gaining practical exposure to industry-oriented learning and projects.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-1',
    level: 'Undergraduate · Final Year Student',
    degree: 'B.Sc. Information Technology',
    institution: "Pope's College",
    description:
      'Currently pursuing the final year of my undergraduate degree in Information Technology.',
  },
  {
    id: 'edu-2',
    level: 'Higher Secondary Education (+1 & +2)',
    degree: 'PCMB (Physics, Chemistry, Mathematics, Biology)',
    institution: 'TDTA KGM Higher Secondary School',
    description:
      'Completed Higher Secondary education with the PCMB subject combination.',
  },
  {
    id: 'edu-3',
    level: 'Secondary School (Classes 9–10)',
    degree: 'Classes 9–10',
    institution: 'TDTA KGM Higher Secondary School',
    description: 'Completed Classes 9 and 10 at the same school.',
  },
  {
    id: 'edu-4',
    level: 'Primary & Middle School (Classes 1–8)',
    degree: 'Classes 1–8',
    institution: 'Hindu Middle School',
    description: 'Completed Classes 1 to 8.',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {id: 'python', name: 'Python Fundamentals', category: 'Programming · Foundational'},
  {id: 'ai', name: 'Artificial Intelligence Fundamentals', category: 'AI & Machine Learning · Learning'},
  {id: 'ml', name: 'Machine Learning Fundamentals', category: 'AI & Machine Learning · Learning'},
  {id: 'data-science', name: 'Data Science Fundamentals', category: 'AI & Machine Learning · Learning'},
  {id: 'google-ai-studio', name: 'Google AI Studio', category: 'AI Tools & Development Platforms'},
  {id: 'antigravity', name: 'Anti Gravity IDE', category: 'AI Tools & Development Platforms'},
  {id: 'chatgpt', name: 'ChatGPT', category: 'AI Tools & Development Platforms'},
  {id: 'computer', name: 'Basic Computer Knowledge', category: 'Computer Skills · Foundational'},
];
export const ABOUT_DETAILS: AboutDetail[] = [
  {label: 'Name', value: 'S. Senthilnathan'},
  {label: 'Education', value: 'B.Sc. Information Technology'},
  {label: 'College', value: 'Pope’s College'},
  {label: 'Status', value: 'Final Year Student'},
  {label: 'Internship', value: 'AI & Machine Learning Intern'},
  {label: 'Company', value: 'Digisailor'},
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
    githubUrl: 'https://github.com/Ghost-Senthil',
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
    githubUrl: 'https://github.com/Ghost-Senthil',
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
    githubUrl: 'https://github.com/Ghost-Senthil',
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
    githubUrl: 'https://github.com/Ghost-Senthil',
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
  phone: '+91 6381755298',
  email: 'chitra102000@gmail.com',
  country: 'India (Remote Worldwide)',
};
