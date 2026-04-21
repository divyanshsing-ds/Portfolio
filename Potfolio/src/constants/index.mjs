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
    desc: 'Architected scalable multi-role MERN platform with secure JWT authentication and strict backend role authorization. Engineered complete transactional order lifecycle including simulated UPI payments, OTP-based delivery verification, and revenue analytics.',
    subdesc:
      'Integrated Google Gemini AI for automated content generation, nutrition analysis, and scalable media management. Enhanced UI/UX with responsive design principles.',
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
      { id: 3, name: 'Node.js', path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { id: 4, name: 'Express', path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { id: 5, name: 'MongoDB', path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
    ],
  },
  {
    title: 'Learning Management System (LMS)',
    desc: 'Built and deployed a full-stack LMS with role-based access, supporting course management and user interactions. Implemented secure JWT-based authentication and authorization.',
    subdesc:
      'Integrated AI-based quiz generation using external APIs to automate assessment creation and track student performance efficiently. Uses React, Node.js, and PostgreSQL.',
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
      { id: 3, name: 'Node.js', path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { id: 4, name: 'PostgreSQL', path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.08 : isMobile ? 0.1 : 0.15,
    deskPosition: isMobile ? [0.5, -4, 0] : [0.1, -11, 0],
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
    details: [
      'Fixed critical bugs in .NET system, improving reliability and reducing user-reported issues.',
      'Enhanced UI/UX using HTML, CSS, and JavaScript, improving usability and reducing friction.',
      'Implemented Excel and PDF export functionality for reporting.',
      'Automated report generation and built data visualization features.'
    ]
  },
  {
    id: 2,
    name: 'IEEE Student Branch',
    pos: 'Co-Creative Head & Volunteer',
    duration: 'Oct 2022 - Jul 2023',
    title: "Active volunteer in college technical and community events. Organized and managed creative resources for various student branch activities and technical workshops.",
    icon: '/assets/figma.svg',
    animation: 'clapping',
    details: [
      'Managed all creative elements for IEEE events and workshops.',
      'Led a team of volunteers in organizing technical and community outreach activities.',
      'Coordinated between different student branches and industry professionals.',
      'Created promotional content and handled social media presence.'
    ]
  }
];

export const skills = [
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', isEmoji: false, category: 'Database' },
  { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', isEmoji: false, category: 'Framework' },
  { name: 'React.js', icon: '/assets/react.svg', isEmoji: false, category: 'Framework' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', isEmoji: false, category: 'Framework' },
  { name: 'REST APIs', icon: '🌐', isEmoji: true, category: 'Backend' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', isEmoji: false, category: 'Language' },
  { name: 'HTML & CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', isEmoji: false, category: 'Language' },
  { name: 'Tailwind CSS', icon: '/assets/tailwindcss.png', isEmoji: false, category: 'Framework' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', isEmoji: false, category: 'Language' },
  { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg', isEmoji: false, category: 'Language' },
  { name: '.NET', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg', isEmoji: false, category: 'Framework' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', isEmoji: false, category: 'Database' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', isEmoji: false, category: 'Database' },
  { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg', isEmoji: false, category: 'Language' },
  { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg', isEmoji: false, category: 'Framework' },
  { name: 'Mongoose', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original.svg', isEmoji: false, category: 'Framework' },
  { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg', isEmoji: false, category: 'Tool' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', isEmoji: false, category: 'Tool' },
];

export const education = [
  {
    id: 1,
    school: 'Shri Shankaracharya Technical Campus',
    location: 'Bhilai, Chhattisgarh',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    duration: '2021 – 2025',
  },
  {
    id: 2,
    school: 'Mar Baselios Vidya Bhavan',
    location: 'Bhilai, Chhattisgarh',
    degree: 'CBSE Class XII',
    duration: '2020 – 2021',
  }
];