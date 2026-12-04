export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
  iconName: 'brain' | 'code' | 'chart' | 'cpu';
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  status: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'terminal' | 'globe' | 'database' | 'cpu';
  items: string[];
}

export type ProjectCategory =
  | 'IoT & Embedded Systems'
  | 'Web Development'
  | 'Mobile Application Development';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubRepoUrl?: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateOrScore: string;
  description?: string;
}

export const PROFILE = {
  brand: 'NITHISH.',
  fullName: 'Nithish Kumar A',
  title: 'Artificial Intelligence & Machine Learning Undergraduate',
  heroIntro:
    "I'm passionate about technology, software development, data science, and building practical solutions to real-world problems. I enjoy exploring emerging technologies and transforming innovative ideas into meaningful applications.",
  location: 'Bengaluru, India',
  email: 'nithishkumara985@gmail.com',
  phone: '6362455412',
  phoneHref: 'tel:+916362455412',
  linkedin: 'https://linkedin.com/in/nithish-kumar-a-b86350384',
  github: 'https://github.com/nithishkumara985-png',
  tagline: 'Building ideas into practical solutions.',
  heroImage: '/src/assets/images/hero_developer_architecture_1796381584678.jpg',
  resumePath: '/resume/Nithish_Kumar_A_Resume.pdf',
  resumeFileName: 'Nithish_Kumar_A_Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm currently pursuing a Bachelor of Technology in Artificial Intelligence and Machine Learning at REVA University, Bengaluru. I enjoy exploring new technologies, developing software applications, working with data, and learning how technology can solve real-world challenges.",
  'My technical interests include Python programming, web development, data science, machine learning, and IoT-based systems. I believe in continuous learning, experimenting with ideas, and improving my technical abilities through practical projects.',
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    title: 'AI & ML Enthusiast',
    description: 'Exploring foundational machine learning workflows, data modeling, and algorithmic problem solving.',
    iconName: 'brain',
  },
  {
    title: 'Software Development',
    description: 'Building clean, responsive web and mobile interfaces backed by structured application logic.',
    iconName: 'code',
  },
  {
    title: 'Data Science',
    description: 'Analyzing, transforming, and visualizing datasets with Python analytical libraries.',
    iconName: 'chart',
  },
  {
    title: 'IoT & Embedded Systems',
    description: 'Connecting microcontrollers and physical sensors to monitor real-world environments.',
    iconName: 'cpu',
  },
];

export const EDUCATION_DATA: EducationEntry[] = [
  {
    degree: 'Bachelor of Technology – Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    status: '3rd Semester (Ongoing)',
    highlights: [
      'Core coursework in Data Structures, Algorithms, Object-Oriented Programming, and Computer Science fundamentals.',
      'Hands-on exploration across Python data workflows, full-stack web applications, and ESP32 IoT prototypes.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'core-cs',
    title: 'Programming & Core Computer Science',
    iconName: 'terminal',
    items: [
      'Python',
      'C',
      'SQL (MySQL)',
      'Data Structures and Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    iconName: 'globe',
    items: [
      'React',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Vite',
      'Supabase',
      'Vercel',
    ],
  },
  {
    id: 'data-ml',
    title: 'Data Science & Machine Learning',
    iconName: 'database',
    items: [
      'NumPy',
      'Pandas',
      'Scikit-Learn',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    id: 'iot-embedded',
    title: 'IoT & Embedded Systems',
    iconName: 'cpu',
    items: [
      'ESP32 Microcontroller',
      'HC-SR04 Ultrasonic Sensor',
      'Turbidity Sensor',
      '5V Relay',
      'Blynk IoT',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'smart-parking-system',
    title: 'Smart Parking System',
    category: 'IoT & Embedded Systems',
    description:
      'Developed an IoT-based smart parking solution to monitor parking-space availability and improve parking management. Integrated sensors with an ESP32 microcontroller to detect vehicle presence and support real-time parking status monitoring.',
    technologies: ['ESP32', 'HC-SR04 Ultrasonic Sensor', 'IoT Sensors'],
    image: '/src/assets/images/project_smart_parking_1796381584809.jpg',
    imageAlt: 'Isometric visualization of the IoT Smart Parking System with ESP32 node and ultrasonic sensor arcs',
    highlights: [
      'Vehicle presence detection via HC-SR04 ultrasonic distance sensing',
      'ESP32 microcontroller telemetry for real-time bay status monitoring',
      'Designed to streamline parking availability visibility and bay allocation',
    ],
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Website',
    category: 'Web Development',
    description:
      'Developed a website for browsing IPL matches and managing ticket bookings through a user-friendly interface. Implemented match listings and booking-related functionality to provide a convenient online ticket booking experience.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Supabase'],
    image: '/src/assets/images/project_ipl_booking_1796381585448.jpg',
    imageAlt: 'Isometric dark stadium seating illustration representing the IPL Ticket Booking Website',
    highlights: [
      'Interactive match discovery and structured fixture listings',
      'Booking workflow integrated with Supabase backend services',
      'Responsive UI built with React, JavaScript, HTML, and CSS',
    ],
  },
  {
    id: 'iko-gamified-app',
    title: 'IKO – Gamified Life Reminder App',
    category: 'Mobile Application Development',
    description:
      'Developed a gamified productivity application that transforms everyday tasks and habits into an RPG-style quest experience. The concept incorporates XP, levels, streaks, boss battles, and a rewards shop to encourage consistency and task completion.',
    technologies: ['Flutter', 'Dart'],
    image: '/src/assets/images/project_iko_gamified_1796381586296.jpg',
    imageAlt: 'Isometric mobile quest board and milestone path representing IKO Gamified Life Reminder App',
    highlights: [
      'RPG progression mechanics including XP, levels, and daily habit streaks',
      'Milestone boss battles and a virtual rewards shop for sustained motivation',
      'Cross-platform mobile architecture engineered with Flutter and Dart',
    ],
  },
  {
    id: 'todo-list-web-app',
    title: 'To-Do List Web Application',
    category: 'Web Development',
    description:
      'Built a task management application supporting Create, Read, Update, and Delete (CRUD) operations. Implemented task search, status-based filters for All, Pending, and Completed tasks, and task statistics to track productivity.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Supabase'],
    image: '/src/assets/images/project_todo_workspace_1796381586339.jpg',
    imageAlt: 'Clean frosted glass task workspace representing the To-Do List Web Application',
    highlights: [
      'Full CRUD task lifecycle persisted with Supabase',
      'Instant task search and All / Pending / Completed status filtering',
      'Live productivity task statistics for clear daily tracking',
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'nptel-dsa',
    title: 'Data Structures and Algorithms',
    issuer: 'NPTEL / SWAYAM',
    dateOrScore: 'Score: 61/100',
  },
  {
    id: 'ibm-da0101en',
    title: 'Data Analysis with Python (DA0101EN)',
    issuer: 'IBM SkillsBuild',
    dateOrScore: 'May 2026',
  },
  {
    id: 'ibm-dv0101en',
    title: 'Data Visualization with Python (DV0101EN)',
    issuer: 'IBM SkillsBuild',
    dateOrScore: 'May 2026',
  },
  {
    id: 'ibm-py0101en',
    title: 'Python 101 for Data Science (PY0101EN)',
    issuer: 'IBM SkillsBuild / Cognitive Class',
    dateOrScore: 'May 2026',
  },
  {
    id: 'wadhwani-ignite',
    title: 'Ignite India 5.0 – Certificate of Proficiency & Content Completion',
    issuer: 'Wadhwani Foundation',
    dateOrScore: '42 Hours · January 2026',
    description: 'Certified Practice Venture in ideation, business modeling, and financial planning.',
  },
];

export const LEADERSHIP_DATA = {
  heading: 'Leadership & Initiative',
  narrative:
    'Encouraged and motivated friends who were hesitant about blood donation by explaining its importance and helping them overcome their hesitation. Successfully encouraged their participation in a blood donation initiative.',
  qualities: [
    'Leadership',
    'Communication',
    'Initiative',
    'Team Motivation',
    'Social Responsibility',
  ],
};
