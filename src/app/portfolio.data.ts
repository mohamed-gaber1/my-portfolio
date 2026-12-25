/**
 * All editable content lives here.
 * An empty string ('') means "not added yet": the site shows a marked placeholder.
 */
export const PROFILE = {
  name: 'Mohamed Gaber Ismail',
  role: 'Backend Developer',
  stack: 'Node.js',
  location: 'Zagazig, Egypt',
  university: 'Zagazig University',
  faculty: 'Faculty of Computers and Information',

  email: '', // e.g. 'name@example.com'
  github: '', // e.g. 'https://github.com/your-username'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-username'
  cvUrl: '', // put the PDF in /public and set e.g. 'Mohamed-Gaber-CV.pdf'
  /** Optional form service URL that accepts a JSON POST (e.g. Formspree). */
  formEndpoint: '',

  availability: { show: true, label: 'Open to opportunities' },
};

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Leadership' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PRINCIPLES = [
  { title: 'Problem-solving', text: 'Understand the problem and break it into small parts before writing code.' },
  { title: 'Clean code', text: 'Write code that is readable and easy to change.' },
  { title: 'Backend architecture', text: 'Give routes, business logic and data access clear places of their own.' },
  { title: 'Continuous learning', text: 'Keep studying the tools and the ideas underneath them.' },
  { title: 'Team collaboration', text: 'Share knowledge, ask good questions and build together.' },
];

export const ROLES = [
  {
    title: 'Backend Lead',
    org: 'Zag Eng',
    points: [
      'Leading backend-related technical activities.',
      'Supporting team members.',
      'Helping organize technical learning and development.',
      'Contributing to backend engineering projects.',
    ],
  },
  {
    title: 'Co-Lead, CS50',
    org: 'GDG',
    points: [
      'Supporting the CS50 learning community.',
      'Collaborating with the organizing team.',
      'Encouraging collaborative learning and problem-solving.',
    ],
  },
];

export const SKILLS = [
  {
    key: 'backend',
    title: 'Backend',
    note: 'My main focus',
    items: ['Node.js', 'Express.js', 'JavaScript', 'TypeScript', 'REST APIs', 'Authentication & Authorization', 'MVC Architecture'],
  },
  { key: 'db', title: 'Databases', note: '', items: ['MongoDB', 'Mongoose', 'Database Design'] },
  { key: 'front', title: 'Frontend', note: '', items: ['Angular', 'HTML5', 'CSS3', 'Bootstrap'] },
  { key: 'tools', title: 'Tools', note: '', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
];

export interface Project {
  title: string;
  summary: string;
  features: string[];
  tags: string[];
  /** Simple architecture sketch, drawn left to right. */
  flow: string[];
  github: string;
  demo: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'E-Commerce Full Stack Application',
    summary: 'A full-stack online store with an Angular frontend, a Node.js and Express.js backend and a MongoDB database.',
    features: ['Authentication and authorization', 'Product management and image uploads', 'Separate admin and user functionality'],
    tags: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
    flow: ['Angular', 'Express API', 'MongoDB'],
    github: '',
    demo: '',
  },
  {
    title: 'Beauty E-Commerce Backend',
    summary: 'A REST API for a beauty store, built with Node.js, Express.js, MongoDB and Mongoose.',
    features: ['JWT authentication', 'Products and categories', 'Orders, cart and favorites'],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    flow: ['REST API', 'Mongoose', 'MongoDB'],
    github: '',
    demo: '',
  },
  {
    title: 'Task Management Application',
    summary: 'A task manager written in JavaScript, with a dynamic interface that works against a REST API.',
    features: ['Dynamic task management interface', 'REST API integration'],
    tags: ['JavaScript', 'REST API'],
    flow: ['Task UI', 'REST API'],
    github: '',
    demo: '',
  },
];
