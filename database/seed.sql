-- ============================================================
-- PROJECT: Job Portal
-- FILE: seed.sql
-- VERSION: 1.0.0
-- PURPOSE: Development sample data only
-- ============================================================
USE job_portal;
SET NAMES utf8mb4;
SET time_zone = '+00:00';
START TRANSACTION;
-- ============================================================
-- 01. USERS
-- ============================================================
INSERT INTO users (
    id, full_name, email, password_hash, phone,
    role, status, email_verified,
    terms_version, privacy_version, consent_at
)
VALUES
(
    1, 'Demo Administrator',
    'admin@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000001',
    'ADMIN', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    2, 'Demo Candidate One',
    'candidate1@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000002',
    'JOB_SEEKER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    3, 'Demo Candidate Two',
    'candidate2@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000003',
    'JOB_SEEKER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    4, 'TechNova Recruiter',
    'technova@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000004',
    'EMPLOYER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    5, 'WebCraft Recruiter',
    'webcraft@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000005',
    'EMPLOYER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    6, 'CodeSphere Recruiter',
    'codesphere@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000006',
    'EMPLOYER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    7, 'DataBridge Recruiter',
    'databridge@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000007',
    'EMPLOYER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    8, 'PixelStudio Recruiter',
    'pixelstudio@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000008',
    'EMPLOYER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
),
(
    9, 'DevLaunch Recruiter',
    'devlaunch@example.invalid',
    'DEMO_LOGIN_DISABLED', '9000000009',
    'EMPLOYER', 'INACTIVE', FALSE,
    'draft-1.0', 'draft-1.0', NOW(6)
);
-- ============================================================
-- 02. COMPANIES
-- ============================================================
INSERT INTO companies (
    id, owner_id, name, slug, industry,
    headquarters, company_size, founded_year,
    company_type, description, about,
    mission, vision, culture, benefits,
    technologies, specialties, verified, status
)
VALUES
(
    1, 4, 'TechNova', 'technova',
    'Information Technology',
    'Bengaluru, India', '51 - 200 Employees', 2018,
    'Private Company',
    'A technology company focused on scalable software solutions.',
    'TechNova is a fictional software development company.',
    'Build reliable technology solutions.',
    'Deliver impactful digital products.',
    JSON_ARRAY('Collaboration', 'Innovation', 'Learning'),
    JSON_ARRAY('Flexible Hours', 'Career Growth'),
    JSON_ARRAY('Java', 'Spring Boot', 'MySQL'),
    JSON_ARRAY('Backend Development', 'REST APIs'),
    FALSE, 'ACTIVE'
),
(
    2, 5, 'WebCraft', 'webcraft',
    'Web Development',
    'Noida, India', '11 - 50 Employees', 2020,
    'Private Company',
    'A modern web development company.',
    'WebCraft is a fictional digital development company.',
    'Create accessible web experiences.',
    'Build user-friendly digital products.',
    JSON_ARRAY('Creativity', 'Teamwork'),
    JSON_ARRAY('Flexible Hours', 'Skill Development'),
    JSON_ARRAY('React', 'JavaScript', 'Tailwind CSS'),
    JSON_ARRAY('Frontend Development', 'Web Design'),
    FALSE, 'ACTIVE'
),
(
    3, 6, 'CodeSphere', 'codesphere',
    'Software Development',
    'Bengaluru, India', '201 - 500 Employees', 2016,
    'Private Company',
    'A software engineering and product development company.',
    'CodeSphere is a fictional full-stack development company.',
    'Develop scalable applications.',
    'Simplify complex business challenges.',
    JSON_ARRAY('Engineering Excellence', 'Innovation'),
    JSON_ARRAY('Remote Work', 'Professional Development'),
    JSON_ARRAY('React', 'Java', 'REST API'),
    JSON_ARRAY('Full Stack Development', 'Enterprise Software'),
    FALSE, 'ACTIVE'
),
(
    4, 7, 'DataBridge', 'databridge',
    'Software and Data Services',
    'Pune, India', '51 - 200 Employees', 2019,
    'Private Company',
    'A software company focused on data-driven solutions.',
    'DataBridge is a fictional software and data services company.',
    'Turn data into useful solutions.',
    'Enable better business decisions.',
    JSON_ARRAY('Research', 'Collaboration'),
    JSON_ARRAY('Learning Support', 'Flexible Hours'),
    JSON_ARRAY('Python', 'Django', 'SQL'),
    JSON_ARRAY('Data Engineering', 'Backend Development'),
    FALSE, 'ACTIVE'
),
(
    5, 8, 'PixelStudio', 'pixelstudio',
    'Design and Creative Services',
    'Delhi, India', '11 - 50 Employees', 2021,
    'Private Company',
    'A creative studio specializing in digital experiences.',
    'PixelStudio is a fictional design studio.',
    'Design meaningful user experiences.',
    'Make digital products intuitive.',
    JSON_ARRAY('Creativity', 'User-Centered Design'),
    JSON_ARRAY('Creative Freedom', 'Flexible Hours'),
    JSON_ARRAY('Figma', 'UI Design', 'UX'),
    JSON_ARRAY('UI/UX Design', 'Prototyping'),
    FALSE, 'ACTIVE'
),
(
    6, 9, 'DevLaunch', 'devlaunch',
    'Software Development',
    'Lucknow, India', '11 - 50 Employees', 2022,
    'Private Company',
    'A software company focused on early-career developers.',
    'DevLaunch is a fictional technology startup.',
    'Support emerging software developers.',
    'Build a skilled engineering community.',
    JSON_ARRAY('Mentorship', 'Continuous Learning'),
    JSON_ARRAY('Training', 'Career Guidance'),
    JSON_ARRAY('Java', 'Git', 'DSA'),
    JSON_ARRAY('Software Development', 'Developer Training'),
    FALSE, 'ACTIVE'
);
-- ============================================================
-- 03. CATEGORIES
-- ============================================================
INSERT INTO categories (
    id, name, slug, description, icon, active
)
VALUES
(1, 'Software Development', 'software-development',
 'Software engineering and development jobs.', 'CodeXml', TRUE),

(2, 'Design & Creative', 'design-creative',
 'Design and creative opportunities.', 'Palette', TRUE),

(3, 'Sales & Marketing', 'sales-marketing',
 'Sales and marketing opportunities.', 'Megaphone', TRUE),

(4, 'Finance & Accounting', 'finance-accounting',
 'Finance and accounting jobs.', 'Calculator', TRUE),

(5, 'Data Science & AI', 'data-science-ai',
 'Data science and artificial intelligence jobs.', 'Brain', TRUE),

(6, 'Human Resources', 'human-resources',
 'Human resources and recruitment jobs.', 'Users', TRUE),

(7, 'Customer Support', 'customer-support',
 'Customer service and support jobs.', 'Headset', TRUE),

(8, 'Education & Training', 'education-training',
 'Education and training opportunities.', 'GraduationCap', TRUE);
 -- ============================================================
-- 04. JOBS
-- ============================================================
INSERT INTO jobs (
    id, company_id, category_id,
    title, location, job_type, work_mode,
    salary_min, salary_max, salary_period, currency,
    experience_min, experience_max,
    description, responsibilities, qualifications,
    benefits, education, department,
    openings, featured, status, posted_at
)
VALUES
(
    1, 1, 1,
    'Java Backend Developer', 'Bengaluru',
    'FULL_TIME', 'HYBRID',
    600000, 1000000, 'YEARLY', 'INR',
    0, 2,
    'Develop scalable backend applications using Java and Spring Boot.',
    JSON_ARRAY(
        'Develop REST APIs',
        'Implement business logic',
        'Optimize database queries'
    ),
    JSON_ARRAY(
        'Knowledge of Core Java',
        'Understanding of Spring Boot',
        'Knowledge of relational databases'
    ),
    JSON_ARRAY('Flexible Hours', 'Career Growth'),
    'B.Tech / B.E. or equivalent',
    'Engineering',
    3, TRUE, 'OPEN', '2026-12-15 09:00:00'
),
(
    2, 2, 1,
    'React Developer', 'Noida',
    'FULL_TIME', 'ON_SITE',
    400000, 800000, 'YEARLY', 'INR',
    0, 2,
    'Build responsive and accessible web applications using React.',
    JSON_ARRAY(
        'Develop React components',
        'Build responsive interfaces',
        'Integrate REST APIs'
    ),
    JSON_ARRAY(
        'Knowledge of React',
        'Strong JavaScript fundamentals',
        'Understanding of Tailwind CSS'
    ),
    JSON_ARRAY('Skill Development', 'Flexible Hours'),
    'Bachelor degree or equivalent',
    'Frontend Engineering',
    2, TRUE, 'OPEN', '2026-12-16 09:00:00'
),
(
    3, 3, 1,
    'Full Stack Developer', 'Remote',
    'FULL_TIME', 'REMOTE',
    800000, 1200000, 'YEARLY', 'INR',
    1, 3,
    'Develop end-to-end applications using modern frontend and backend technologies.',
    JSON_ARRAY(
        'Develop frontend interfaces',
        'Build backend services',
        'Integrate REST APIs'
    ),
    JSON_ARRAY(
        'Experience with React',
        'Knowledge of Java',
        'Understanding of REST architecture'
    ),
    JSON_ARRAY('Remote Work', 'Professional Development'),
    'B.Tech / B.E. or equivalent',
    'Engineering',
    4, TRUE, 'OPEN', '2026-12-17 09:00:00'
),
(
    4, 4, 1,
    'Python Developer', 'Pune',
    'FULL_TIME', 'HYBRID',
    500000, 900000, 'YEARLY', 'INR',
    0, 2,
    'Develop backend applications and data-driven services using Python.',
    JSON_ARRAY(
        'Develop Python applications',
        'Maintain backend services',
        'Work with relational databases'
    ),
    JSON_ARRAY(
        'Knowledge of Python',
        'Understanding of Django',
        'Knowledge of SQL'
    ),
    JSON_ARRAY('Learning Support', 'Flexible Hours'),
    'Bachelor degree or equivalent',
    'Software Engineering',
    2, TRUE, 'OPEN', '2026-12-14 09:00:00'
),
(
    5, 5, 2,
    'UI/UX Designer', 'Delhi',
    'CONTRACT', 'ON_SITE',
    400000, 700000, 'YEARLY', 'INR',
    1, 2,
    'Design intuitive and visually engaging digital experiences.',
    JSON_ARRAY(
        'Create wireframes',
        'Develop interactive prototypes',
        'Conduct usability research'
    ),
    JSON_ARRAY(
        'Knowledge of Figma',
        'Understanding of UI design',
        'Understanding of UX principles'
    ),
    JSON_ARRAY('Creative Freedom', 'Flexible Hours'),
    'Design degree or equivalent experience',
    'Design',
    2, TRUE, 'OPEN', '2026-12-13 09:00:00'
),
(
    6, 6, 1,
    'Software Developer Intern', 'Lucknow',
    'INTERNSHIP', 'ON_SITE',
    15000, 25000, 'MONTHLY', 'INR',
    0, 0,
    'Gain practical software development experience through guided projects.',
    JSON_ARRAY(
        'Assist in software development',
        'Write and test code',
        'Participate in team activities'
    ),
    JSON_ARRAY(
        'Basic Java knowledge',
        'Understanding of Git',
        'Knowledge of data structures'
    ),
    JSON_ARRAY('Mentorship', 'Training', 'Career Guidance'),
    'Pursuing B.Tech / B.E. or equivalent',
    'Engineering',
    5, TRUE, 'OPEN', '2026-12-18 09:00:00'
);
-- ============================================================
-- 05. SKILLS
-- ============================================================
INSERT INTO skills (id, name, slug)
VALUES
(1, 'Java', 'java'),
(2, 'Spring Boot', 'spring-boot'),
(3, 'MySQL', 'mysql'),
(4, 'React', 'react'),
(5, 'JavaScript', 'javascript'),
(6, 'Tailwind CSS', 'tailwind-css'),
(7, 'REST API', 'rest-api'),
(8, 'Python', 'python'),
(9, 'Django', 'django'),
(10, 'SQL', 'sql'),
(11, 'Figma', 'figma'),
(12, 'UI Design', 'ui-design'),
(13, 'UX', 'ux'),
(14, 'Git', 'git'),
(15, 'DSA', 'dsa'),
(16, 'Docker', 'docker'),
(17, 'MongoDB', 'mongodb');
-- ============================================================
-- 06. JOB SKILLS
-- ============================================================
INSERT INTO job_skills (job_id, skill_id, required)
VALUES
-- Java Backend Developer
(1, 1, TRUE),
(1, 2, TRUE),
(1, 3, TRUE),
-- React Developer
(2, 4, TRUE),
(2, 5, TRUE),
(2, 6, TRUE),
-- Full Stack Developer
(3, 4, TRUE),
(3, 1, TRUE),
(3, 7, TRUE),
-- Python Developer
(4, 8, TRUE),
(4, 9, TRUE),
(4, 10, TRUE),
-- UI/UX Designer
(5, 11, TRUE),
(5, 12, TRUE),
(5, 13, TRUE),
-- Software Developer Intern
(6, 1, TRUE),
(6, 14, TRUE),
(6, 15, TRUE);
-- ============================================================
-- 07. APPLICATIONS
-- ============================================================
INSERT INTO applications (
    id, user_id, job_id,
    resume_key, cover_letter,
    status, applied_at, reviewed_at
)
VALUES
(
    1, 2, 1,
    'demo/resume-candidate-1.pdf',
    'Sample application for the Java Backend Developer role.',
    'APPLIED',
    '2026-12-20 10:00:00',
    NULL
),
(
    2, 2, 6,
    'demo/resume-candidate-1.pdf',
    'Sample application for the software development internship.',
    'UNDER_REVIEW',
    '2026-12-20 11:00:00',
    '2026-12-21 09:00:00'
),
(
    3, 3, 2,
    'demo/resume-candidate-2.pdf',
    'Sample application for the React Developer role.',
    'SHORTLISTED',
    '2026-12-19 12:00:00',
    '2026-12-21 10:00:00'
);
-- ============================================================
-- 08. SAVED JOBS
-- ============================================================
INSERT INTO saved_jobs (user_id, job_id, saved_at)
VALUES
(2, 1, '2026-12-19 09:00:00'),
(2, 3, '2026-12-20 10:00:00'),
(2, 6, '2026-12-21 11:00:00'),
(3, 2, '2026-12-20 12:00:00');
COMMIT;
-- ============================================================
--                   END OF SEED DATA
-- ============================================================