-- Optional seed: portfolio content from https://jhonpaulgm.netlify.app/
-- Run AFTER docs/supabase-setup.sql on a fresh project (or delete existing rows first).

-- Site settings (updates first row or insert)
insert into public.site_settings (
  full_name, title, bio_short, bio_long, profile_image, email,
  github_url, instagram_url
) values (
  'Jhon Paul',
  'Information Technology Student | Front-end developer | UI/UX enthusiast',
  'I''m a 21-year-old IT student at Pambayang Dalubhasaan ng Marilao with a strong foundation in programming and web development — focused on front-end, UI/UX, and building meaningful digital experiences.',
  'I''m a 21-year-old IT student at Pambayang Dalubhasaan ng Marilao. I have a strong foundation in programming and web development, which sparked my interest in creating interactive and meaningful digital experiences.

I''m especially drawn to front-end development and UI/UX design. I enjoy building user-friendly applications that balance function and aesthetics, and I''m always looking for ways to improve through hands-on projects and continuous learning.

Lately, I''ve been exploring artificial intelligence—using generative tools and AI techniques to enhance my development process and create smarter, more adaptive solutions.',
  'https://jhonpaulgm.netlify.app/assets/profile-2Ydq-WBh.jpg',
  'jhonpaulmanlapaz1804@gmail.com',
  'https://github.com/pips1804',
  'https://www.instagram.com/_yowpeeps/'
)
on conflict do nothing;

-- Clear placeholder content (optional — comment out if you want to keep existing rows)
-- truncate public.projects, public.technologies, public.experiences cascade;

insert into public.projects (title, slug, description, long_desc, live_url, github_url, tech_tags, is_featured, order_index) values
(
  'Stop Crammin''',
  'stop-crammin',
  'A full-stack task scheduler with a Kanban board built using Vue.js, Tailwind CSS, and Firebase Firestore.',
  'Task scheduler with Kanban-style boards for students — Vue.js, Tailwind CSS, Firebase Firestore.',
  'https://stopcrammin.netlify.app/',
  'https://github.com/pips1804/task-scheduler',
  array['Vue.js','Tailwind CSS','Firebase'],
  true, 1
),
(
  'HireMePo',
  'hiremepo',
  'A resume builder web app using HTML, CSS, and JavaScript that lets users create and download professional resumes.',
  'Browser-based resume builder with export — HTML, CSS, JavaScript.',
  'https://hiremepo.vercel.app/',
  null,
  array['HTML','CSS','JavaScript'],
  true, 2
),
(
  'Amazon Clone',
  'amazon-clone',
  'A fully working Amazon clone website built using HTML, CSS, and JavaScript.',
  'Front-end Amazon shopping UI clone — HTML, CSS, JavaScript.',
  'https://perso-proj-amazon-clone.netlify.app/',
  'https://github.com/pips1804/javascript-amazon-project-main',
  array['JavaScript','HTML','CSS'],
  true, 3
),
(
  'Latenue.ave',
  'latenue-ave',
  'A catalog site for online clothing shop Latenue.ave, built with Vue.js and Tailwind CSS.',
  'Product catalog for Latenue.ave — Vue.js and Tailwind CSS.',
  'https://latenueave.netlify.app/',
  'https://github.com/pips1804/LatenueaveProductShowcase',
  array['Vue.js','Tailwind CSS'],
  false, 4
),
(
  'BINI Inspired',
  'bini-inspired',
  'A BINI-inspired clone website built using HTML, CSS, and JavaScript.',
  'BINI-inspired fan site clone — HTML, CSS, JavaScript.',
  'https://perso-proj-bini-site-clone.netlify.app/',
  null,
  array['HTML','CSS','JavaScript'],
  false, 5
),
(
  'Portfolio Website',
  'portfolio-website',
  'Responsive portfolio with dark mode, animations, and chat functionality.',
  'Previous Vue.js portfolio with dark mode and chat — Netlify.',
  'https://jhonpaulgm.netlify.app/',
  'https://github.com/pips1804/my-portfolio',
  array['Vue.js','Tailwind CSS'],
  false, 6
),
(
  'ThinkSci',
  'thinksci',
  'Capstone e-learning application for Android, built using Unity.',
  'Android capstone e-learning app — Unity and C#.',
  'https://thinksci.netlify.app/',
  'https://github.com/pips1804/eLearnMo',
  array['Unity','C#'],
  false, 7
),
(
  's2diopeepz',
  's2diopeepz',
  'A simple photo booth web app using HTML, CSS, and JavaScript with snapshot and filter features.',
  'Browser photo booth with snapshots and filters.',
  'https://s2diopeepz.netlify.app/',
  null,
  array['HTML','CSS','JavaScript'],
  false, 8
);

insert into public.technologies (name, category, proficiency, order_index) values
('HTML', 'frontend', 5, 1),
('CSS', 'frontend', 5, 2),
('Bootstrap', 'frontend', 4, 3),
('Tailwind CSS', 'frontend', 5, 4),
('JavaScript', 'frontend', 5, 5),
('Vue.js', 'frontend', 4, 6),
('React', 'frontend', 4, 7),
('Python', 'backend', 4, 8),
('C#', 'backend', 3, 9),
('PHP', 'backend', 3, 10),
('MySQL', 'database', 4, 11),
('SQLite', 'database', 3, 12),
('Firebase', 'database', 4, 13),
('Git', 'tools', 4, 14),
('Unity', 'tools', 3, 15);

insert into public.experiences (company, role, start_date, is_current, description, achievements, tech_used, order_index) values
(
  'Pambayang Dalubhasaan ng Marilao',
  'Web Development',
  '2022-08-01',
  true,
  'School-related coursework and projects.',
  array['Built responsive web apps with HTML, CSS, JavaScript, and modern frameworks.'],
  array['HTML','CSS','JavaScript','Vue.js','Tailwind CSS'],
  1
),
(
  'Pambayang Dalubhasaan ng Marilao',
  'Mobile Development',
  '2022-08-01',
  false,
  'School-related coursework and projects.',
  array['Explored mobile app concepts and cross-platform fundamentals.'],
  array['JavaScript','Firebase'],
  2
),
(
  'Pambayang Dalubhasaan ng Marilao',
  'Game Development',
  '2022-08-01',
  false,
  'School-related coursework and projects.',
  array['Learned game design basics through academic projects.'],
  array['C#'],
  3
);
