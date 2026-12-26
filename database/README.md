
# Job Portal — Database Documentation

## 1. Overview

The Job Portal database provides persistent storage for
users, companies, job categories, job listings, skills,
applications and saved jobs.

The database is designed for integration with a React
frontend and a Spring Boot REST API backend.

## 2. Technology Stack

- Database: TiDB Cloud
- SQL Compatibility: MySQL
- ORM: Spring Data JPA and Hibernate
- JDBC Driver: MySQL Connector/J
- Connection Pool: HikariCP
- Character Set: utf8mb4
- Collation: utf8mb4_unicode_ci
- Database Name: job_portal
- Schema Version: 1.0.0
- Time Zone Convention: UTC

## 3. Database Files

| File | Description |
|------|-------------|
| schema.sql | Tables, keys, constraints and indexes |
| seed.sql | Fictional development sample data |
| README.md | Database architecture and setup guide |

## 4. Database Tables

| Table | Purpose | Primary Key |
|-------|---------|-------------|
| users | User accounts and roles | id |
| companies | Employer-owned company profiles | id |
| categories | Job categories | id |
| jobs | Job listings | id |
| skills | Reusable technical and professional skills | id |
| job_skills | Job-to-skill mappings | job_id, skill_id |
| applications | Candidate job applications | id |
| saved_jobs | User job bookmarks | user_id, job_id |

## 5. Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ COMPANIES : owns
    COMPANIES ||--o{ JOBS : publishes
    CATEGORIES ||--o{ JOBS : classifies
    JOBS ||--o{ JOB_SKILLS : requires
    SKILLS ||--o{ JOB_SKILLS : maps
    USERS ||--o{ APPLICATIONS : submits
    JOBS ||--o{ APPLICATIONS : receives
    USERS ||--o{ SAVED_JOBS : saves
    JOBS ||--o{ SAVED_JOBS : bookmarked
```

## 6. Database Relationships

- One user can own multiple companies.
- One company can publish multiple jobs.
- One category can contain multiple jobs.
- One job can require multiple skills.
- One skill can belong to multiple jobs.
- One candidate can submit multiple applications.
- One job can receive multiple applications.
- One user can save multiple jobs.

## 7. User Roles

- JOB_SEEKER
- EMPLOYER
- ADMIN

Public registration must only allow JOB_SEEKER
and EMPLOYER roles.

Administrator privileges must be assigned through
an authorized administrative process.

## 8. Status Values

### User Account

- ACTIVE
- INACTIVE
- SUSPENDED

### Company

- ACTIVE
- INACTIVE
- SUSPENDED

### Job

- DRAFT
- OPEN
- CLOSED
- EXPIRED

### Application

- APPLIED
- UNDER_REVIEW
- SHORTLISTED
- INTERVIEW
- SELECTED
- REJECTED
- WITHDRAWN

## 9. Job Classification

### Employment Types

- FULL_TIME
- PART_TIME
- INTERNSHIP
- CONTRACT

### Work Modes

- ON_SITE
- REMOTE
- HYBRID

### Salary Periods

- MONTHLY
- YEARLY

Salary values use DECIMAL(12,2).
The default currency is INR.
Experience values are measured in years.

## 10. Database Constraints

The schema includes:

- 8 primary keys
- 9 foreign keys
- 7 additional unique constraints
- 18 CHECK constraints
- Composite primary keys
- NOT NULL constraints
- Default column values
- Performance indexes

### Referential Integrity

RESTRICT protects important parent records
from accidental deletion.

CASCADE removes dependent skill mappings
and saved-job records when permitted.

Application history is protected using
restricted foreign key deletion rules.

## 11. Database Indexes

### Index Summary

| Index Type | Count |
|---|---:|
| Primary indexes | 8 |
| Additional unique indexes | 7 |
| Explicit non-unique indexes | 17 |
| **Total logical indexes** | **32** |

All nine foreign key relationships have supporting indexes.

Composite indexes are designed according to common filtering,
sorting, relationship lookup and pagination requirements.
Actual index selection depends on query patterns and the
database query optimizer.


Indexes support:

- Email-based account lookup
- Company slug lookup
- Employer-owned company queries
- Category-based job filtering
- Employment type filtering
- Work mode filtering
- Location filtering
- Salary filtering
- Featured and latest job queries
- Candidate application history
- Employer application management
- Saved-job retrieval
- Skill-based job matching

Actual index usage depends on query patterns,
data distribution and the TiDB query optimizer.

## 12. Database Setup

### Step 1: Create the Database

```sql
CREATE DATABASE IF NOT EXISTS job_portal
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

### Step 2: Verify Constraint Settings

```sql
SHOW VARIABLES LIKE 'foreign_key_checks';

SHOW VARIABLES LIKE 'tidb_enable_foreign_key';

SHOW GLOBAL VARIABLES LIKE 'tidb_enable_check_constraint';
```

Ensure that foreign key and CHECK constraint
enforcement are enabled.

If CHECK constraints are disabled and the
database account has the required privileges:

```sql
SET GLOBAL tidb_enable_check_constraint = ON;
```

Verify the configuration before creating tables.

### Step 3: Execute the Schema

Execute database/schema.sql using the TiDB
Cloud SQL Editor or a compatible SQL client.

Verify the tables using:

```sql
USE job_portal;
SHOW TABLES;
```

Inspect table definitions using SHOW CREATE TABLE.

IF NOT EXISTS does not modify existing tables.
Existing schema changes require explicit migrations.

### Step 4: Insert Sample Data

Execute database/seed.sql only against an
empty development database.

Use a single database session with execution
stopping on errors.

Do not execute the seed script repeatedly.

## 13. Sample Data

| Table | Sample Records |
|-------|----------------|
| users | 9 |
| companies | 6 |
| categories | 8 |
| jobs | 6 |
| skills | 17 |
| job_skills | 18 |
| applications | 3 |
| saved_jobs | 4 |
| Total | 71 |

All sample records are fictional.

Sample accounts are inactive and contain
non-authenticating password placeholders.

Resume references are fictional and do not
represent actual uploaded files.

## 14. Backend Configuration

The Spring Boot backend reads database
credentials from environment variables:

- DB_URL
- DB_USERNAME
- DB_PASSWORD

Example JDBC URL:

```properties
DB_URL=jdbc:mysql://YOUR_TIDB_HOST:4000/job_portal?sslMode=VERIFY_IDENTITY
```

Database credentials must never be committed
to the GitHub repository.

The current Hibernate configuration is:

```properties
spring.jpa.hibernate.ddl-auto=none
spring.jpa.open-in-view=false
spring.jpa.show-sql=false
```

Schema management is performed using
version-controlled SQL scripts.

## 15. Database Verification

The development verification process covers:

- Table creation
- Primary key definitions
- Foreign key definitions
- Unique constraints
- CHECK constraint definitions
- Employer and company relationships
- Job and category relationships
- Many-to-many skill relationships
- Candidate application relationships
- Saved-job relationships
- Duplicate record prevention
- Invalid foreign key rejection
- Invalid salary range rejection
- Orphan record detection
- Query execution plans
- Final sample record counts

CHECK constraints should be verified using
SHOW CREATE TABLE and invalid-data tests.

Metadata availability may vary by TiDB version.

## 16. Security Considerations

- Store only securely hashed real passwords.
- Keep development sample accounts inactive.
- Protect database credentials using secrets.
- Use TLS for database connections.
- Enforce role-based access in the backend.
- Validate all incoming API requests.
- Use parameterized database queries.
- Restrict access to candidate resume files.
- Preserve important recruitment history.
- Never expose sensitive user information.

Authentication, authorization and password
hashing will be implemented in later phases.

## 17. Future Enhancements

- Versioned database migrations
- Password reset token storage
- Candidate profile management
- Resume file storage integration
- Authentication session management
- Email verification
- Company membership management
- Application status history
- Audit logging
- Advanced search optimization
- Database backup and recovery

## 18. Development Status

Database schema version: 1.0.0

Initial database design, table creation,
sample data insertion and development
integrity checks are complete.

Next development stage:

Spring Boot JPA entity classes and mappings.
