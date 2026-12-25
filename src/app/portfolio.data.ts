/**
 * All editable content lives here.
 * An empty string ('') means "not added yet": the site leaves that element out
 * (no empty links, no empty buttons) until a value is filled in.
 */
export const PROFILE = {
  name: 'Mohamed Gaber Ismail',
  role: 'Backend Developer',
  stack: 'Node.js',
  location: 'Zagazig, Egypt',
  university: 'Zagazig University',
  faculty: 'Faculty of Computers and Information',
  /** Portrait used in the hero. The file lives in /public. */
  photo: 'mohamed-gaber.jpg',

  email: '', // e.g. 'name@example.com'
  github: 'https://github.com/mohamed-gaber1',
  linkedin: 'https://www.linkedin.com/in/mohamed-gaber-19bb1b364',
  cvUrl: '', // put the PDF in /public and set e.g. 'Mohamed-Gaber-CV.pdf'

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
  /** Button text for `demo`. Defaults to "Live demo". */
  demoLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Store Admin, Full-Stack Application',
    summary:
      'A full-stack store: an Angular frontend with the customer shop and an admin dashboard, on a Node.js and Express API with MongoDB.',
    features: [
      'Register and login with JWT, email verification by OTP, and password reset',
      'Admin dashboard for products, categories and users',
      'Role-based route guards on the Angular side',
      'Product images uploaded to Cloudinary',
    ],
    tags: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary'],
    flow: ['Angular', 'Express API', 'MongoDB'],
    github: 'https://github.com/mohamed-gaber1/Final-Project-NTI',
    demo: '',
  },
  {
    title: 'Shoply, Team E-Commerce Platform',
    summary:
      'A team final project: an online store with a React frontend on a Node.js, Express and MongoDB API, covering shopping and admin work in one app.',
    features: [
      'Storefront with product browsing, search and filtering',
      'Cart, wishlist, checkout and order tracking',
      'Admin dashboard for products, categories, orders and store settings',
      'JWT authentication for customers and admins',
    ],
    tags: ['React', 'Redux Toolkit', 'Tailwind', 'Node.js', 'Express.js', 'MongoDB'],
    flow: ['React', 'Express API', 'MongoDB'],
    github: 'https://github.com/mohamed-gaber1/DeepDive-FinalProject',
    demo: 'https://deep-dive-final-project.vercel.app',
    demoLabel: 'Live site',
  },
  {
    title: 'backFitFlex, Fitness Store API',
    summary:
      'A REST API for a fitness store, built with Node.js, Express and MongoDB: catalogue, offers and orders behind JWT authentication.',
    features: [
      'JWT authentication with bcrypt password hashing',
      'Products, categories, offers, banners and featured sections',
      'Orders and order management',
      'Image uploads with Multer and Cloudinary',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Cloudinary'],
    flow: ['REST API', 'Mongoose', 'MongoDB'],
    github: 'https://github.com/mohamed-gaber1/backFitFlex',
    demo: 'https://back-fit-flex.vercel.app',
    demoLabel: 'Live API',
  },
  {
    title: 'BackCloses, Menswear Store API',
    summary:
      'A REST API for a menswear storefront: products, categories, offers, banners, branches and testimonials, with JWT auth and Cloudinary uploads.',
    features: [
      'Products, categories, offers and banners',
      'Branches, testimonials, about content and store settings',
      'JWT authentication and request validation',
      'Image uploads to Cloudinary',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'express-validator'],
    flow: ['REST API', 'Mongoose', 'MongoDB'],
    github: 'https://github.com/mohamed-gaber1/backcloses',
    demo: '',
  },
  {
    title: 'CodeZone, Courses Platform API',
    summary: 'A backend API for an online courses platform: users and courses, JWT authentication and profile image uploads.',
    features: [
      'JWT authentication with bcrypt password hashing',
      'Users and courses endpoints',
      'Role-based access middleware',
      'File uploads with Multer',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Multer'],
    flow: ['REST API', 'Mongoose', 'MongoDB'],
    github: 'https://github.com/mohamed-gaber1/codeZone',
    demo: '',
  },
  {
    title: 'Secure Task Management API',
    summary:
      'A REST API for users and tasks with JWT authentication, role-based access control and profile image uploads.',
    features: [
      'Register and login with JWT',
      'Admin and user roles',
      'Each user sees only their own tasks',
      'Validation, uploads and global error handling',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC'],
    flow: ['REST API', 'Mongoose', 'MongoDB'],
    github: 'https://github.com/mohamed-gaber1/Zag-Eng-task5',
    demo: '',
  },
];
