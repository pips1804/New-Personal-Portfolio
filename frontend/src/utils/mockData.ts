import type { Project } from '@shared/types/project';
import type { Technology } from '@shared/types/tech';
import type { Experience } from '@shared/types/experience';
import type { GalleryImage } from '@shared/types/gallery';
import type { SiteSettings } from '@shared/types/settings';

const now = new Date().toISOString();

/** Sourced from https://jhonpaulgm.netlify.app/ */
export const mockSettings: SiteSettings = {
  id: 'settings-1',
  full_name: 'Jhon Paul',
  title:
    'Information Technology Student | Front-end developer | UI/UX enthusiast',
  bio_short:
    "",
  bio_long:
    "I'm a 21-year-old IT student at Pambayang Dalubhasaan ng Marilao. I have a strong foundation in programming and web development, which sparked my interest in creating interactive and meaningful digital experiences.\n\nI'm especially drawn to front-end development and UI/UX design. I enjoy building user-friendly applications that balance function and aesthetics, and I'm always looking for ways to improve through hands-on projects and continuous learning.\n\nLately, I've been exploring artificial intelligence—using generative tools and AI techniques to enhance my development process and create smarter, more adaptive solutions.\n\nWhen I'm not writing code, I enjoy staying at home, playing video games, watching K-dramas or movies, and listening to podcast music.",
  profile_image: null,
  resume_url: null,
  email: 'jhonpaulmanlapaz1804@gmail.com',
  github_url: 'https://github.com/pips1804',
  linkedin_url: null,
  instagram_url: 'https://www.instagram.com/_yowpeeps/',
  twitter_url: null,
  updated_at: now,
};

/** Neutral shell used while loading (production — no mock flash). */
export const emptySettings: SiteSettings = {
  id: '',
  full_name: '',
  title: '',
  bio_short: null,
  bio_long: null,
  profile_image: null,
  resume_url: null,
  email: null,
  github_url: null,
  linkedin_url: null,
  instagram_url: null,
  twitter_url: null,
  updated_at: now,
};

export const mockTech: Technology[] = [
  { id: 't1', name: 'HTML', category: 'frontend', icon_url: null, proficiency: 5, order_index: 1, created_at: now, updated_at: now },
  { id: 't2', name: 'CSS', category: 'frontend', icon_url: null, proficiency: 5, order_index: 2, created_at: now, updated_at: now },
  { id: 't3', name: 'Bootstrap', category: 'frontend', icon_url: null, proficiency: 4, order_index: 3, created_at: now, updated_at: now },
  { id: 't4', name: 'Tailwind CSS', category: 'frontend', icon_url: null, proficiency: 5, order_index: 4, created_at: now, updated_at: now },
  { id: 't5', name: 'JavaScript', category: 'frontend', icon_url: null, proficiency: 5, order_index: 5, created_at: now, updated_at: now },
  { id: 't6', name: 'Vue.js', category: 'frontend', icon_url: null, proficiency: 4, order_index: 6, created_at: now, updated_at: now },
  { id: 't7', name: 'React', category: 'frontend', icon_url: null, proficiency: 4, order_index: 7, created_at: now, updated_at: now },
  { id: 't8', name: 'Python', category: 'backend', icon_url: null, proficiency: 4, order_index: 8, created_at: now, updated_at: now },
  { id: 't9', name: 'C#', category: 'backend', icon_url: null, proficiency: 3, order_index: 9, created_at: now, updated_at: now },
  { id: 't10', name: 'PHP', category: 'backend', icon_url: null, proficiency: 3, order_index: 10, created_at: now, updated_at: now },
  { id: 't11', name: 'MySQL', category: 'database', icon_url: null, proficiency: 4, order_index: 11, created_at: now, updated_at: now },
  { id: 't12', name: 'SQLite', category: 'database', icon_url: null, proficiency: 3, order_index: 12, created_at: now, updated_at: now },
  { id: 't13', name: 'Firebase', category: 'database', icon_url: null, proficiency: 4, order_index: 13, created_at: now, updated_at: now },
  { id: 't14', name: 'Git', category: 'tools', icon_url: null, proficiency: 4, order_index: 14, created_at: now, updated_at: now },
  { id: 't15', name: 'Unity', category: 'tools', icon_url: null, proficiency: 3, order_index: 15, created_at: now, updated_at: now },
];

export const mockExperiences: Experience[] = [
  {
    id: 'e1',
    company: 'Pambayang Dalubhasaan ng Marilao',
    role: 'Web Development',
    start_date: '2022-08-01',
    end_date: null,
    is_current: true,
    description: 'School-related coursework and projects.',
    achievements: [
      'Built responsive web applications with HTML, CSS, JavaScript, and modern frameworks.',
      'Practiced UI/UX principles through hands-on class projects and personal builds.',
    ],
    tech_used: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Tailwind CSS'],
    company_url: null,
    order_index: 1,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'e2',
    company: 'Pambayang Dalubhasaan ng Marilao',
    role: 'Mobile Development',
    start_date: '2022-08-01',
    end_date: null,
    is_current: false,
    description: 'School-related coursework and projects.',
    achievements: [
      'Explored mobile app concepts and cross-platform development fundamentals.',
    ],
    tech_used: ['JavaScript', 'Firebase'],
    company_url: null,
    order_index: 2,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'e3',
    company: 'Pambayang Dalubhasaan ng Marilao',
    role: 'Game Development',
    start_date: '2022-08-01',
    end_date: null,
    is_current: false,
    description: 'School-related coursework and projects.',
    achievements: [
      'Learned game design basics and interactive programming through academic projects.',
    ],
    tech_used: ['C#'],
    company_url: null,
    order_index: 3,
    created_at: now,
    updated_at: now,
  },
];

export const mockProjects: Project[] = [
  {
    id: 'p1',
    title: "Stop Crammin'",
    slug: 'stop-crammin',
    description:
      'A full-stack task scheduler with a Kanban board built using Vue.js, Tailwind CSS, and Firebase Firestore.',
    long_desc:
      "Stop Crammin' is a school project turned portfolio piece — a task scheduler with Kanban-style boards so students can plan study sessions and deadlines without the last-minute scramble. Built with Vue.js for the UI, Tailwind CSS for styling, and Firebase Firestore for real-time data.",
    cover_image: null,
    images: [],
    live_url: 'https://stopcrammin.netlify.app/',
    github_url: 'https://github.com/pips1804/task-scheduler',
    tech_tags: ['Vue.js', 'Tailwind CSS', 'Firebase'],
    is_featured: true,
    order_index: 1,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p2',
    title: 'HireMePo',
    slug: 'hiremepo',
    description:
      'A resume builder web app using HTML, CSS, and JavaScript that lets users create and download professional resumes.',
    long_desc:
      'HireMePo helps users craft clean, professional resumes in the browser and export them when ready. A focused front-end project emphasizing form UX, layout, and printable output — built with vanilla HTML, CSS, and JavaScript.',
    cover_image: null,
    images: [],
    live_url: 'https://hiremepo.vercel.app/',
    github_url: 'https://github.com/pips1804/resume-builder',
    tech_tags: ['HTML', 'CSS', 'JavaScript'],
    is_featured: true,
    order_index: 2,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p3',
    title: 'Amazon Clone',
    slug: 'amazon-clone',
    description:
      'A fully working Amazon clone website built using HTML, CSS, and JavaScript.',
    long_desc:
      'A front-end clone of Amazon’s shopping experience — product grid, cart flow, and checkout UI — built to practice DOM manipulation, component-like patterns, and responsive layout without a framework.',
    cover_image: null,
    images: [],
    live_url: 'https://perso-proj-amazon-clone.netlify.app/',
    github_url: 'https://github.com/pips1804/javascript-amazon-project-main',
    tech_tags: ['JavaScript', 'HTML', 'CSS'],
    is_featured: true,
    order_index: 3,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p4',
    title: 'Latenue.ave',
    slug: 'latenue-ave',
    description:
      'A catalog site for online clothing shop Latenue.ave, built with Vue.js and Tailwind CSS.',
    long_desc:
      'A product catalog and showcase site for the Latenue.ave clothing brand — responsive layouts, category browsing, and a clean shopping-adjacent UI built with Vue.js and Tailwind CSS.',
    cover_image: null,
    images: [],
    live_url: 'https://latenueave.netlify.app/',
    github_url: 'https://github.com/pips1804/LatenueaveProductShowcase',
    tech_tags: ['Vue.js', 'Tailwind CSS'],
    is_featured: false,
    order_index: 4,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p5',
    title: 'BINI Inspired',
    slug: 'bini-inspired',
    description:
      'A BINI-inspired clone website built using HTML, CSS, and JavaScript.',
    long_desc:
      'A fan-site style clone inspired by BINI — focused on layout, typography, and interactive front-end details using vanilla HTML, CSS, and JavaScript.',
    cover_image: null,
    images: [],
    live_url: 'https://perso-proj-bini-site-clone.netlify.app/',
    github_url: null,
    tech_tags: ['HTML', 'CSS', 'JavaScript'],
    is_featured: false,
    order_index: 5,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p6',
    title: 'Portfolio Website',
    slug: 'portfolio-website',
    description:
      'Responsive portfolio with dark mode, animations, and chat functionality.',
    long_desc:
      'My previous personal portfolio — responsive design, dark mode, page transitions, and an AI chat feature. Built with Vue.js and Tailwind CSS, deployed on Netlify.',
    cover_image: null,
    images: [],
    live_url: 'https://jhonpaulgm.netlify.app/',
    github_url: 'https://github.com/pips1804/my-portfolio',
    tech_tags: ['Vue.js', 'Tailwind CSS'],
    is_featured: false,
    order_index: 6,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p7',
    title: 'ThinkSci',
    slug: 'thinksci',
    description:
      'Capstone e-learning application for Android, built using Unity.',
    long_desc:
      'ThinkSci is our capstone project — an e-learning application for Android developed in Unity with C#. Includes a promotional landing site and coursework-focused learning flows.',
    cover_image: null,
    images: [],
    live_url: 'https://thinksci.netlify.app/',
    github_url: 'https://github.com/pips1804/eLearnMo',
    tech_tags: ['Unity', 'C#'],
    is_featured: false,
    order_index: 7,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'p8',
    title: 's2diopeepz',
    slug: 's2diopeepz',
    description:
      'A simple photo booth web app using HTML, CSS, and JavaScript with snapshot and filter features.',
    long_desc:
      'A browser-based photo booth — capture snapshots, apply filters, and download results. Built with vanilla HTML, CSS, and JavaScript for a fun, lightweight creative tool.',
    cover_image: null,
    images: [],
    live_url: 'https://s2diopeepz.netlify.app/',
    github_url: null,
    tech_tags: ['HTML', 'CSS', 'JavaScript'],
    is_featured: false,
    order_index: 8,
    created_at: now,
    updated_at: now,
  },
];

export const mockGallery: GalleryImage[] = [];
