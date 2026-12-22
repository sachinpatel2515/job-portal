
-- ============================================================
-- PROJECT: Job Portal
-- DATABASE: TiDB Cloud (MySQL Compatible)
-- SCHEMA VERSION: 1.0.0
-- ============================================================

USE job_portal;

SET NAMES utf8mb4;
SET time_zone = '+00:00';

-- ============================================================
-- 01. USERS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL,

    role VARCHAR(20) NOT NULL DEFAULT 'JOB_SEEKER',
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,

    terms_version VARCHAR(30) NOT NULL,
    privacy_version VARCHAR(30) NOT NULL,
    consent_at DATETIME(6) NOT NULL,

    last_login_at DATETIME(6) DEFAULT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
        ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),

    CONSTRAINT uk_users_email UNIQUE (email),

    CONSTRAINT chk_users_role
        CHECK (role IN ('JOB_SEEKER', 'EMPLOYER', 'ADMIN')),

    CONSTRAINT chk_users_status
        CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED')),

    INDEX idx_users_role_status (role, status)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 02. COMPANIES TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS companies (
    id BIGINT NOT NULL AUTO_INCREMENT,
    owner_id BIGINT NOT NULL,

    name VARCHAR(150) NOT NULL,
    slug VARCHAR(180) NOT NULL,
    industry VARCHAR(100) DEFAULT NULL,
    headquarters VARCHAR(150) DEFAULT NULL,
    company_size VARCHAR(50) DEFAULT NULL,
    founded_year SMALLINT DEFAULT NULL,
    company_type VARCHAR(50) DEFAULT NULL,

    website_url VARCHAR(500) DEFAULT NULL,
    logo_url VARCHAR(500) DEFAULT NULL,

    description TEXT,
    about TEXT,
    mission TEXT,
    vision TEXT,

    culture JSON,
    benefits JSON,
    technologies JSON,
    specialties JSON,

    verified BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',

    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
        ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),

    CONSTRAINT uk_companies_slug UNIQUE (slug),

    CONSTRAINT fk_companies_owner
        FOREIGN KEY (owner_id)
        REFERENCES users(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,

    CONSTRAINT chk_companies_status
        CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED')),

    CONSTRAINT chk_companies_founded_year
        CHECK (founded_year IS NULL OR founded_year > 0),

    INDEX idx_companies_owner (owner_id),
    INDEX idx_companies_status_industry (status, industry),
    INDEX idx_companies_headquarters (headquarters)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 03. CATEGORIES TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS categories (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL,
    description TEXT,
    icon VARCHAR(50) DEFAULT NULL,

    active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
        ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),

    CONSTRAINT uk_categories_name UNIQUE (name),
    CONSTRAINT uk_categories_slug UNIQUE (slug)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 04. JOBS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT NOT NULL AUTO_INCREMENT,
    company_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,

    title VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,

    job_type VARCHAR(30) NOT NULL,
    work_mode VARCHAR(20) NOT NULL,

    salary_min DECIMAL(12,2) DEFAULT NULL,
    salary_max DECIMAL(12,2) DEFAULT NULL,
    salary_period VARCHAR(15) DEFAULT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'INR',

    experience_min SMALLINT DEFAULT NULL,
    experience_max SMALLINT DEFAULT NULL,

    description TEXT NOT NULL,
    responsibilities JSON,
    qualifications JSON,
    benefits JSON,

    education VARCHAR(255) DEFAULT NULL,
    department VARCHAR(100) DEFAULT NULL,

    openings INT NOT NULL DEFAULT 1,
    featured BOOLEAN NOT NULL DEFAULT FALSE,

    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',

    posted_at DATETIME(6) DEFAULT NULL,
    expires_at DATETIME(6) DEFAULT NULL,

    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
        ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),

    CONSTRAINT fk_jobs_company
        FOREIGN KEY (company_id)
        REFERENCES companies(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,

    CONSTRAINT fk_jobs_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,

    CONSTRAINT chk_jobs_type
        CHECK (job_type IN (
            'FULL_TIME',
            'PART_TIME',
            'INTERNSHIP',
            'CONTRACT'
        )),

    CONSTRAINT chk_jobs_work_mode
        CHECK (work_mode IN (
            'ON_SITE',
            'REMOTE',
            'HYBRID'
        )),

    CONSTRAINT chk_jobs_salary_period
        CHECK (
            salary_period IS NULL
            OR salary_period IN ('MONTHLY', 'YEARLY')
        ),

    CONSTRAINT chk_jobs_salary_min
        CHECK (salary_min IS NULL OR salary_min >= 0),

    CONSTRAINT chk_jobs_salary_max
        CHECK (salary_max IS NULL OR salary_max >= 0),

    CONSTRAINT chk_jobs_salary_range
        CHECK (
            salary_min IS NULL
            OR salary_max IS NULL
            OR salary_max >= salary_min
        ),

    CONSTRAINT chk_jobs_salary_period_required
        CHECK (
            (salary_min IS NULL AND salary_max IS NULL)
            OR salary_period IS NOT NULL
        ),

    CONSTRAINT chk_jobs_experience_min
        CHECK (experience_min IS NULL OR experience_min >= 0),

    CONSTRAINT chk_jobs_experience_max
        CHECK (experience_max IS NULL OR experience_max >= 0),

    CONSTRAINT chk_jobs_experience_range
        CHECK (
            experience_min IS NULL
            OR experience_max IS NULL
            OR experience_max >= experience_min
        ),

    CONSTRAINT chk_jobs_openings
        CHECK (openings > 0),

    CONSTRAINT chk_jobs_status
        CHECK (status IN (
            'DRAFT',
            'OPEN',
            'CLOSED',
            'EXPIRED'
        )),

    CONSTRAINT chk_jobs_expiry
        CHECK (
            expires_at IS NULL
            OR posted_at IS NULL
            OR expires_at > posted_at
        ),

    INDEX idx_jobs_company_status (company_id, status),
    INDEX idx_jobs_category_status (category_id, status),
    INDEX idx_jobs_status_posted (status, posted_at),
    INDEX idx_jobs_status_type (status, job_type),
    INDEX idx_jobs_status_mode (status, work_mode),
    INDEX idx_jobs_status_location (status, location),
    INDEX idx_jobs_featured (status, featured, posted_at),
    INDEX idx_jobs_salary (status, salary_period, salary_min)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 05. SKILLS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS skills (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL,

    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),

    CONSTRAINT uk_skills_name UNIQUE (name),
    CONSTRAINT uk_skills_slug UNIQUE (slug)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 06. JOB SKILLS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS job_skills (
    job_id BIGINT NOT NULL,
    skill_id BIGINT NOT NULL,

    required BOOLEAN NOT NULL DEFAULT TRUE,

    PRIMARY KEY (job_id, skill_id),

    CONSTRAINT fk_job_skills_job
        FOREIGN KEY (job_id)
        REFERENCES jobs(id)
        ON DELETE CASCADE
        ON UPDATE RESTRICT,

    CONSTRAINT fk_job_skills_skill
        FOREIGN KEY (skill_id)
        REFERENCES skills(id)
        ON DELETE CASCADE
        ON UPDATE RESTRICT,

    INDEX idx_job_skills_skill (skill_id, job_id)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 07. APPLICATIONS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS applications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,

    resume_key VARCHAR(500) NOT NULL,
    cover_letter TEXT,

    status VARCHAR(30) NOT NULL DEFAULT 'APPLIED',

    applied_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    reviewed_at DATETIME(6) DEFAULT NULL,

    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
        ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),

    CONSTRAINT uk_applications_user_job
        UNIQUE (user_id, job_id),

    CONSTRAINT fk_applications_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,

    CONSTRAINT fk_applications_job
        FOREIGN KEY (job_id)
        REFERENCES jobs(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,

    CONSTRAINT chk_applications_status
        CHECK (status IN (
            'APPLIED',
            'UNDER_REVIEW',
            'SHORTLISTED',
            'INTERVIEW',
            'SELECTED',
            'REJECTED',
            'WITHDRAWN'
        )),

    INDEX idx_applications_user_date (user_id, applied_at),
    INDEX idx_applications_job_status (job_id, status, applied_at)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- 08. SAVED JOBS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS saved_jobs (
    user_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,

    saved_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    PRIMARY KEY (user_id, job_id),

    CONSTRAINT fk_saved_jobs_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE RESTRICT,

    CONSTRAINT fk_saved_jobs_job
        FOREIGN KEY (job_id)
        REFERENCES jobs(id)
        ON DELETE CASCADE
        ON UPDATE RESTRICT,

    INDEX idx_saved_jobs_job (job_id),
    INDEX idx_saved_jobs_user_date (user_id, saved_at)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- END OF SCHEMA VERSION 1.0.0
-- ============================================================
