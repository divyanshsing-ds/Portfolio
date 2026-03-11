export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Skills',
    href: '#skills',
  },
  {
    id: 4,
    name: 'Work',
    href: '#work',
  },
  {
    id: 5,
    name: 'Experience',
    href: '#experience',
  },
  {
    id: 6,
    name: 'Education',
    href: '#education',
  },
  {
    id: 7,
    name: 'Contact',
    href: '#contact',
  },
];

export const myProjects = [
  {
    title: 'FoodMenia – Social Food Ordering Platform',
    desc: 'A scalable MERN stack food ordering platform with AI features and multi-role architecture.',
    subdesc:
      'Features a multi-role system (Admin, Vendor, Customer), secure JWT authentication, simulated UPI payment, OTP-based delivery, and Gemini AI for automated content generation.',
    href: 'https://github.com/divyanshsing-ds/FoodMenia',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-logo1.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/FMimg.png',
    tags: [
      { id: 1, name: 'React.js', path: '/assets/react.svg' },
      { id: 2, name: 'TailwindCSS', path: '/assets/tailwindcss.png' },
      { id: 3, name: 'Node.js', path: '' },
      { id: 4, name: 'Express', path: '' },
      { id: 5, name: 'MongoDB', path: '' },
      { id: 6, name: 'Gemini AI', path: '' },
    ],
  },
  {
    title: 'Learning Management System (LMS)',
    desc: 'A full stack LMS platform designed to manage courses, lectures and student performance analytics.',
    subdesc:
      'Includes role-based access control, course and lecture management, video-based learning, secure JWT authentication, and AI-powered quiz generation.',
    href: 'https://github.com/divyanshsing-ds',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo2.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/LMSimg.png',
    tags: [
      { id: 1, name: 'React.js', path: '/assets/react.svg' },
      { id: 2, name: 'TailwindCSS', path: '/assets/tailwindcss.png' },
      { id: 3, name: 'Node.js', path: '' },
      { id: 4, name: 'PostgreSQL', path: '' },
      { id: 5, name: 'REST APIs', path: '' },
      { id: 6, name: 'JWT', path: '' },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Binomial, Raipur',
    pos: 'Trainee Software Developer',
    duration: 'August 2024 - November 2024',
    title: "Fixed software bugs in a government application using Visual Studio, .NET, and C#. Improved the application UI with modern design elements, added Excel and PDF export features, implemented test result visualization, and automated daily report emails.",
    icon: '/assets/framer.svg',
    animation: 'victory',
  },
  {
    id: 2,
    name: 'IEEE Student Branch',
    pos: 'Co-Creative Head & Volunteer',
    duration: 'Oct 2022 - Jul 2023',
    title: "Active volunteer in college technical and community events. Organized and managed creative resources for various student branch activities and technical workshops.",
    icon: '/assets/figma.svg',
    animation: 'clapping',
  }
];

export const skills = [
  { name: 'Python', icon: '🐍', isEmoji: true, category: 'Language' },
  { name: 'C++', icon: '⚙️', isEmoji: true, category: 'Language' },
  { name: 'JavaScript', icon: '💛', isEmoji: true, category: 'Language' },
  { name: 'HTML & CSS', icon: '🌐', isEmoji: true, category: 'Language' },
  { name: 'React.js', icon: '/assets/react.svg', isEmoji: false, category: 'Framework' },
  { name: 'Node.js', icon: '🟢', isEmoji: true, category: 'Framework' },
  { name: 'MongoDB', icon: '🍃', isEmoji: true, category: 'Database' },
  { name: 'Tailwind CSS', icon: '/assets/tailwindcss.png', isEmoji: false, category: 'Framework' },
  { name: '.NET', icon: '🔷', isEmoji: true, category: 'Framework' }
];

export const education = [
  {
    id: 1,
    school: 'Shri Shankaracharya Technical Campus (CSVTU)',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    duration: '2021 – 2025',
  },
  {
    id: 2,
    school: 'Mar Baselios Vidya Bhavan',
    degree: 'CBSE Class XII',
    duration: '2020 – 2021',
  }
];