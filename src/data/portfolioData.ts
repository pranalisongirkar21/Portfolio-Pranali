export interface CoreSkillEntry {
  name: string;
  primary?: boolean;
}

export interface CoreSkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  skills: CoreSkillEntry[];
}

export interface ProjectItem {
  id: string;
  number: string;
  label: string;
  status?: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  architectureNote: string;
  architectureSteps: { step: string; detail: string }[];
  implementedFeatures?: string[];
  plannedFeatures?: string[];
  capabilities?: string[];
  tags: string[];
  tagsNote?: string;
  githubUrl?: string;
  githubLabel?: string;
  liveDemoUrl?: string;
  demoNote: string;
  visualType: 'rag' | 'code-reviewer' | 'streetwatch' | 'fashion';
}

export interface RedHatCertification {
  id: string;
  index: string;
  badgeCode: string;
  title: string;
  issuer: string;
  issued: string;
  category: string;
  accent: 'electric' | 'violet' | 'crimson';
}

export interface AdditionalCertification {
  id: string;
  title: string;
  issuer: string;
  details: string;
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  highlight?: boolean;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  score: string;
  details: string;
}

export const PROFILE = {
  name: 'Pranali Songirkar',
  eyebrow: 'PRANALI SONGIRKAR',
  rolePrimary: 'Software Developer | Software Automation QA Engineer',
  graduation: 'B.Tech Computer Science & Information Technology, 2027',
  institution: 'Chameli Devi Group of Institutions, Indore',
  location: 'Indore, Madhya Pradesh, India',
  email: 'priyasongirkar5@gmail.com',
  github: 'https://github.com/pranalisongirkar21',
  linkedin: 'https://linkedin.com/in/pranali-songirkar-481801280',
  portraitSrc: '/images/pranali-portrait.jpg',
  resumeUrl: '/resume/Pranali_Songirkar_Resume.pdf',
  availability: 'Software Developer · Software Automation QA • 2027',
};

export const CORE_SKILL_GROUPS: CoreSkillGroup[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Python Focus',
    description:
      'Python is my primary programming language for problem-solving, backend logic, and test automation—supported by SQL, C++, and JavaScript.',
    skills: [
      { name: 'Python', primary: true },
      { name: 'SQL' },
      { name: 'C++' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'software-engineering',
    index: '02',
    title: 'Software Engineering',
    subtitle: 'Core Foundations & Process',
    description:
      'Building reliable applications backed by data structures, object-oriented design, system architecture, and structured engineering lifecycles.',
    skills: [
      { name: 'Object-Oriented Programming' },
      { name: 'Data Structures & Algorithms' },
      { name: 'Software Engineering' },
      { name: 'System Architecture' },
      { name: 'SDLC' },
      { name: 'Agile Methodology' },
      { name: 'Scrum' },
      { name: 'DBMS' },
    ],
  },
  {
    id: 'software-automation-qa',
    index: '03',
    title: 'Software Automation QA',
    subtitle: 'Quality & Test Engineering',
    description:
      'Skills and areas of focus across manual and automated testing, API validation with Postman, defect reporting, and Python-based test automation.',
    skills: [
      { name: 'Manual Testing' },
      { name: 'Automation Testing' },
      { name: 'Functional Testing' },
      { name: 'Regression Testing' },
      { name: 'Test Case Design' },
      { name: 'API Testing' },
      { name: 'Bug Tracking & Reporting' },
      { name: 'Postman' },
      { name: 'Python-based Test Automation' },
    ],
  },
  {
    id: 'ai-machine-learning',
    index: '04',
    title: 'AI & Machine Learning',
    subtitle: 'Explored & Applied',
    description:
      'Concepts, models, and AI tooling explored through academic projects and practical application experiments.',
    skills: [
      { name: 'Artificial Intelligence Fundamentals' },
      { name: 'Machine Learning Fundamentals' },
      { name: 'Generative AI' },
      { name: 'Large Language Models (LLMs)' },
      { name: 'Retrieval-Augmented Generation (RAG)' },
      { name: 'Prompt Engineering' },
      { name: 'AI API Integration' },
      { name: 'Hugging Face' },
      { name: 'Roboflow' },
    ],
  },
  {
    id: 'cloud-devops-tools',
    index: '05',
    title: 'Cloud, DevOps & Developer Tools',
    subtitle: 'Infrastructure & Workflow',
    description:
      'Cloud platforms, containerization basics, version control, and developer tools supporting collaborative engineering.',
    skills: [
      { name: 'AWS' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'CI/CD Fundamentals' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman' },
    ],
  },
];

export const QA_TESTING_FUNDAMENTALS = [
  'Manual Testing',
  'Automation Testing',
  'Functional Testing',
  'Regression Testing',
  'Test Case Design',
  'Bug Tracking and Reporting',
  'Software Testing Life Cycle (STLC)',
];

export const QA_TOOLS_TECH = [
  { name: 'Postman', featured: true, note: 'API testing, HTTP methods, status codes & response validation' },
  { name: 'API Testing', featured: false, note: 'Structured endpoint & payload verification' },
  { name: 'Python-based Test Automation', featured: false, note: 'Scripting repeatable checks & test flows in Python' },
  { name: 'Git & GitHub', featured: false, note: 'Version-controlled collaboration & issue tracking' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-intelligence',
    number: '01',
    label: 'RAG & PYTHON',
    status: 'Core Scope + Planned',
    title: 'Campus Intelligence: AI-Powered College Knowledge Assistant Using RAG',
    shortTitle: 'Campus Intelligence',
    tagline: 'Intelligent academic document retrieval and natural language interaction.',
    description:
      'An AI-powered college knowledge assistant designed to help students access academic information through intelligent document retrieval and natural language interaction.',
    problem:
      'Students often spend significant time searching scattered academic PDFs, institutional notices, and handbooks to locate specific rules or syllabus details.',
    solution:
      'A Retrieval-Augmented Generation (RAG) system combining Python/FastAPI backend processing, ChromaDB vector search, SQLite metadata storage, and a React interface to surface context-grounded responses.',
    contribution:
      'Worked on the document processing flow, vector search retrieval pipeline, backend integration, and structured academic knowledge access.',
    architectureNote:
      'Conceptual architecture diagram illustrating the RAG pipeline flow—not a live deployment screenshot.',
    architectureSteps: [
      { step: '01 · Document Processing', detail: 'Academic PDFs and text sources are parsed, cleaned, and split into searchable chunks.' },
      { step: '02 · Multilingual E5 & Vector Search', detail: 'Embeddings index chunks in ChromaDB for semantic similarity retrieval.' },
      { step: '03 · FastAPI & SQLite', detail: 'Python/FastAPI handles orchestration while SQLite tracks document records and metadata.' },
      { step: '04 · React Interface', detail: 'Natural language Q&A presented clearly with grounded context.' },
    ],
    implementedFeatures: [
      'Document processing and chunking pipeline',
      'RAG retrieval architecture using ChromaDB vector search',
      'Python / FastAPI backend paired with SQLite storage',
      'React frontend interface for academic queries',
    ],
    plannedFeatures: [
      'Expanded multilingual interaction refinement (English, Hindi & Hinglish)',
      'Additional source-citation verification and automated test evaluation',
    ],
    tags: [
      'Python',
      'React',
      'FastAPI',
      'RAG',
      'ChromaDB',
      'SQLite',
      'Multilingual E5',
      'Document Processing',
      'Vector Search',
    ],
    githubUrl: PROFILE.github,
    githubLabel: 'GitHub Profile',
    demoNote: 'Planned enhancements are labeled separately from completed areas. Live demo link can be added once deployed.',
    visualType: 'rag',
  },
  {
    id: 'ai-code-reviewer',
    number: '02',
    label: 'CODE QUALITY & QA',
    title: 'AI Code Reviewer',
    shortTitle: 'AI Code Reviewer',
    tagline: 'Helping developers catch bugs, review security, and improve code quality.',
    description:
      'An AI-assisted code review project intended to help developers improve code quality, understand complex logic, and identify potential issues earlier.',
    problem:
      'Manual code reviews can overlook subtle bugs, readability concerns, or common security vulnerabilities under tight development deadlines.',
    solution:
      'An AI-assisted review workflow centered on surfacing bugs, offering code improvement suggestions, checking for security vulnerabilities, explaining complex code, and proposing automated fixes.',
    contribution:
      'Defining code quality checks, review workflows, and structured developer feedback goals across correctness, security, and maintainability.',
    architectureNote:
      'Conceptual capability preview only—no fabricated implementation metrics or screenshots.',
    architectureSteps: [
      { step: '01 · Bug Detection', detail: 'Identifies potential logical errors, edge cases, and failure points.' },
      { step: '02 · Code Improvements', detail: 'Highlights maintainability and readability refinement opportunities.' },
      { step: '03 · Security Checks', detail: 'Flags common security vulnerability patterns for review.' },
      { step: '04 · Explain & Fix', detail: 'Explains complex logic clearly and proposes corrected code suggestions.' },
    ],
    capabilities: [
      'Bug Detection',
      'Code Improvement Suggestions',
      'Security Vulnerability Checks',
      'Code Explanation',
      'Automated Fix Generation',
    ],
    tags: [
      'Bug Detection',
      'Code Improvement',
      'Security Checks',
      'Code Explanation',
      'Fix Generation',
    ],
    tagsNote:
      'Technology stack and implementation status are intentionally not listed here until confirmed.',
    demoNote: 'Technology stack, repository link, and live demo will be added once finalized.',
    visualType: 'code-reviewer',
  },
  {
    id: 'streetwatch-ai',
    number: '03',
    label: 'AI & SAFETY MONITORING',
    status: 'Practical Project',
    title: 'StreetWatch AI',
    shortTitle: 'StreetWatch AI',
    tagline: 'AI-based safety monitoring and detection paired with a web dashboard.',
    description:
      'An AI-based safety monitoring and detection project combining automated computer-vision analysis with a web dashboard, database storage, and news integration.',
    problem:
      'Manual monitoring of camera feeds is repetitive and prone to missed incidents, creating a need for structured automated detection and event visibility.',
    solution:
      'Pairs Roboflow-based AI detection with MongoDB data storage, News API integration, and a frontend dashboard to surface safety alerts and contextual information cleanly.',
    contribution:
      'Connected detection outputs, backend data persistence, and dashboard presentation to organize safety monitoring workflows clearly.',
    architectureNote:
      'Abstract geometric grid diagram representing monitoring modules—not fabricated real-world CCTV footage.',
    architectureSteps: [
      { step: '01 · AI-based Detection', detail: 'Uses trained Roboflow models to detect and classify safety incidents.' },
      { step: '02 · MongoDB Storage', detail: 'Persists structured detection records for dashboard review.' },
      { step: '03 · News API Context', detail: 'Integrates News API alongside monitoring information.' },
      { step: '04 · Frontend Dashboard', detail: 'Presents detected events and status views clearly for users.' },
    ],
    implementedFeatures: [
      'AI-based safety incident detection using Roboflow',
      'MongoDB database integration for event records',
      'News API integration for contextual updates',
      'Frontend dashboard for monitoring and review',
    ],
    tags: ['Roboflow', 'MongoDB', 'News API', 'Frontend Dashboard', 'AI-based Detection'],
    githubUrl: PROFILE.github,
    githubLabel: 'GitHub Profile',
    demoNote: 'Project details align with previously listed components and verified resume summary.',
    visualType: 'streetwatch',
  },
  {
    id: 'fashion-search-engine',
    number: '04',
    label: 'WEB + API TESTING',
    status: 'Resume Project',
    title: 'Fashion Search Engine',
    shortTitle: 'Fashion Search Engine',
    tagline: 'Image-based product search, comparison, 3D try-on, and Postman API validation.',
    description:
      'A web application platform built for image-based product search, product comparison, and 3D virtual try-on—with REST APIs tested and validated using Postman.',
    problem:
      'Text-only shopping search can feel limiting when exploring visual styles, and comparing options or previewing items often requires jumping across multiple views.',
    solution:
      'Developed using React.js, Node.js, Express.js, MongoDB, and AI APIs to connect image-based search, comparison flows, and 3D virtual try-on, verified through Postman API testing.',
    contribution:
      'Built the application flows documented in the resume and tested/validated the platform’s REST APIs using Postman.',
    architectureNote:
      'Conceptual flow schematic matching resume details—no invented performance metrics or storefront screenshots.',
    architectureSteps: [
      { step: '01 · Image-Based Search', detail: 'Supports product discovery through visual input and AI API integration.' },
      { step: '02 · Product Comparison', detail: 'Organizes matched products for straightforward comparison.' },
      { step: '03 · 3D Virtual Try-On', detail: 'Integrates virtual try-on capability into the browsing flow.' },
      { step: '04 · Postman API QA', detail: 'REST APIs tested and validated for HTTP methods, status codes, and responses.' },
    ],
    implementedFeatures: [
      'Image-based product search with AI APIs',
      'Product comparison workflow',
      '3D virtual try-on integration',
      'REST APIs tested and validated using Postman',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI APIs', 'Postman'],
    githubUrl: PROFILE.github,
    githubLabel: 'GitHub Profile',
    demoNote: 'Details reflect the uploaded resume directly without invented metrics.',
    visualType: 'fashion',
  },
];

export const RED_HAT_CERTIFICATIONS: RedHatCertification[] = [
  {
    id: 'rh-ad141',
    index: '01',
    badgeCode: 'AD141',
    title: 'Python Programming with Red Hat (AD141 - RHA) - Ver. 9.0',
    issuer: 'Red Hat',
    issued: 'June 8, 2026',
    category: 'Python Programming',
    accent: 'electric',
  },
  {
    id: 'rh-rh294',
    index: '02',
    badgeCode: 'RH294',
    title: 'Red Hat Enterprise Linux Automation with Ansible (RH294)',
    issuer: 'Red Hat',
    issued: 'December 10, 2026',
    category: 'Automation & Linux',
    accent: 'violet',
  },
  {
    id: 'rh-openshift',
    index: '03',
    badgeCode: 'OPENSHIFT',
    title: 'Red Hat OpenShift Administration I: Operating a Production Cluster',
    issuer: 'Red Hat',
    issued: 'December 16, 2025',
    category: 'Cluster Administration',
    accent: 'crimson',
  },
];

export const ADDITIONAL_CERTIFICATIONS: AdditionalCertification[] = [
  {
    id: 'gcloud-ai',
    title: 'Google Cloud Skills Boost',
    issuer: 'Google Cloud',
    details:
      'LLMs, Transformer & BERT Models, Attention Mechanism, Encoder-Decoder Architecture, and Responsible AI.',
  },
  {
    id: 'git-training',
    title: 'Git Training',
    issuer: 'Certificate of Completion',
    details:
      'Version control fundamentals, branching workflows, and collaborative repository practices.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'void-hack-6',
    metric: 'TOP 20',
    title: 'Void Hack 6.0',
    category: 'Competitive Hackathon',
    description:
      'Placed among the Top 20 teams in Void Hack 6.0 through rapid problem-solving, structured debugging, and collaborative prototyping.',
    highlight: true,
  },
  {
    id: 'roboweek-3',
    metric: '4TH',
    title: 'Roboweek 3.0',
    category: 'Robotics & Technology Competition',
    description:
      'Secured 4th position in a robotics and technology competition, applying logical thinking under competitive time constraints.',
    highlight: true,
  },
  {
    id: 'prayatna-2',
    metric: 'TOP 50',
    title: 'Prayatna 2.0',
    subtitle: 'DATA DEMON',
    category: 'National-Level Hackathon',
    description:
      'Selected among the Top 50 teams with team DATA DEMON in the national-level Prayatna 2.0 hackathon.',
  },
  {
    id: 'hackwave-2',
    metric: 'TOP 50',
    title: 'Hackwave 2.0',
    category: 'National-Level Hackathon',
    description:
      'Selected among the Top 50 teams in the national-level Hackwave 2.0 hackathon.',
  },
  {
    id: 'sih-2025',
    metric: 'SIH ’25',
    title: 'Smart India Hackathon 2025',
    category: 'National-Level Hackathon',
    description:
      "Participated in India's national-level hackathon, tackling practical engineering problem statements with team-based prototyping.",
  },
  {
    id: 'void-hack-7',
    metric: '7.0',
    title: 'Void Hack 7.0',
    category: 'Competitive Hackathon',
    description:
      'Participated in Void Hack 7.0, continuing hands-on iteration, testing, and technical collaboration.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    period: '2023 — 2027',
    degree: 'B.Tech, Computer Science & Information Technology',
    institution: 'Chameli Devi Group of Institutions, Indore',
    score: 'CGPA: 7.07 / 10',
    details:
      'Coursework and focus spanning software engineering, Python, SQL, DBMS, OOP, DSA, and software testing fundamentals.',
  },
  {
    id: 'hsc',
    period: '2022',
    degree: 'Higher Secondary Certificate (12th)',
    institution: 'Indore, Madhya Pradesh',
    score: '61%',
    details: 'Completed higher secondary education prior to engineering studies.',
  },
  {
    id: 'ssc',
    period: '2020',
    degree: 'Secondary School Certificate (10th)',
    institution: 'Indore, Madhya Pradesh',
    score: '78%',
    details: 'Academic foundation leading into computer science and engineering.',
  },
];
