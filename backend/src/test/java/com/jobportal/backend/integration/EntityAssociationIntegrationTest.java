
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import com.jobportal.backend.entity.*;
import com.jobportal.backend.entity.enums.UserRole;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;

import org.hibernate.Hibernate;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.Field;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(
    webEnvironment = SpringBootTest.WebEnvironment.NONE,
    properties = "spring.jpa.hibernate.ddl-auto=validate"
)
@Transactional(readOnly = true)
@EnabledIfEnvironmentVariable(
    named = "RUN_DB_INTEGRATION_TESTS",
    matches = "true"
)
class EntityAssociationIntegrationTest {

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // HELPER METHODS
    // ==========================================

    private <T> List<T> findAll(Class<T> entityClass) {

        return entityManager.createQuery(
                "SELECT e FROM "
                + entityClass.getSimpleName()
                + " e",
                entityClass
        ).getResultList();
    }

    private void assertForeignKey(
            String table,
            String column,
            Long id,
            Long expectedId
    ) {

        Number actualId = (Number) entityManager
                .createNativeQuery(
                    "SELECT " + column
                    + " FROM " + table
                    + " WHERE id = :id"
                )
                .setParameter("id", id)
                .getSingleResult();

        assertNotNull(actualId);

        assertEquals(
                expectedId,
                Long.valueOf(actualId.longValue())
        );
    }

    private void assertAssociationMapping(
            Class<?> entityClass,
            String fieldName,
            Class<?> targetClass,
            String columnName,
            String foreignKeyName
    ) throws NoSuchFieldException {

        Field field =
                entityClass.getDeclaredField(fieldName);

        ManyToOne association =
                field.getAnnotation(ManyToOne.class);

        JoinColumn joinColumn =
                field.getAnnotation(JoinColumn.class);

        assertNotNull(association);
        assertNotNull(joinColumn);

        assertAll(
            () -> assertEquals(
                targetClass, field.getType()
            ),
            () -> assertEquals(
                FetchType.LAZY, association.fetch()
            ),
            () -> assertFalse(
                association.optional()
            ),
            () -> assertEquals(
                0, association.cascade().length
            ),
            () -> assertEquals(
                columnName, joinColumn.name()
            ),
            () -> assertFalse(
                joinColumn.nullable()
            ),
            () -> assertEquals(
                foreignKeyName,
                joinColumn.foreignKey().name()
            )
        );
    }

    // ==========================================
    // TEST 1: COMPANY -> USER
    // ==========================================

    @Test
    @DisplayName("Should retrieve company owners")
    void testCompanyOwnerAssociation() {

        List<Company> companies =
                findAll(Company.class);

        assertEquals(6, companies.size());

        for (Company company : companies) {

            User owner = company.getOwner();

            assertNotNull(owner);
            assertNotNull(owner.getId());

            assertEquals(
                    UserRole.EMPLOYER,
                    owner.getRole()
            );

            assertForeignKey(
                    "companies",
                    "owner_id",
                    company.getId(),
                    owner.getId()
            );
        }

        Company company =
                entityManager.find(Company.class, 1L);

        assertNotNull(company);

        assertEquals(
                4L,
                company.getOwner().getId()
        );
    }

    // ==========================================
    // TEST 2: JOB -> COMPANY
    // ==========================================

    @Test
    @DisplayName("Should retrieve companies associated with jobs")
    void testJobCompanyAssociation() {

        List<Job> jobs = findAll(Job.class);

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            Company company = job.getCompany();

            assertNotNull(company);
            assertNotNull(company.getId());
            assertNotNull(company.getName());

            assertForeignKey(
                    "jobs",
                    "company_id",
                    job.getId(),
                    company.getId()
            );
        }

        Job job =
                entityManager.find(Job.class, 1L);

        assertNotNull(job);

        assertEquals(
                "TechNova",
                job.getCompany().getName()
        );
    }

    // ==========================================
    // TEST 3: JOB -> CATEGORY
    // ==========================================

    @Test
    @DisplayName("Should retrieve job categories")
    void testJobCategoryAssociation() {

        List<Job> jobs = findAll(Job.class);

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            Category category = job.getCategory();

            assertNotNull(category);
            assertNotNull(category.getId());
            assertNotNull(category.getName());

            assertForeignKey(
                    "jobs",
                    "category_id",
                    job.getId(),
                    category.getId()
            );
        }

        Job job =
                entityManager.find(Job.class, 1L);

        assertNotNull(job);

        assertEquals(
                "Software Development",
                job.getCategory().getName()
        );
    }

    // ==========================================
    // TEST 4: JOB SKILL -> JOB
    // ==========================================

    @Test
    @DisplayName("Should retrieve jobs from JobSkill")
    void testJobSkillJobAssociation() {

        List<JobSkill> records =
                findAll(JobSkill.class);

        assertEquals(18, records.size());

        for (JobSkill record : records) {

            Job job = record.getJob();

            assertNotNull(job);

            assertEquals(
                    record.getId().getJobId(),
                    job.getId()
            );

            assertNotNull(job.getTitle());
        }
    }

    // ==========================================
    // TEST 5: JOB SKILL -> SKILL
    // ==========================================

    @Test
    @DisplayName("Should retrieve skills from JobSkill")
    void testJobSkillSkillAssociation() {

        List<JobSkill> records =
                findAll(JobSkill.class);

        assertEquals(18, records.size());

        for (JobSkill record : records) {

            Skill skill = record.getSkill();

            assertNotNull(skill);

            assertEquals(
                    record.getId().getSkillId(),
                    skill.getId()
            );

            assertNotNull(skill.getName());
        }
    }

    // ==========================================
    // TEST 6: APPLICATION -> USER
    // ==========================================

    @Test
    @DisplayName("Should retrieve application candidates")
    void testApplicationUserAssociation() {

        List<Application> applications =
                findAll(Application.class);

        assertEquals(3, applications.size());

        for (Application application : applications) {

            User user = application.getUser();

            assertNotNull(user);

            assertEquals(
                    UserRole.JOB_SEEKER,
                    user.getRole()
            );

            assertForeignKey(
                    "applications",
                    "user_id",
                    application.getId(),
                    user.getId()
            );
        }
    }

    // ==========================================
    // TEST 7: APPLICATION -> JOB
    // ==========================================

    @Test
    @DisplayName("Should retrieve jobs from applications")
    void testApplicationJobAssociation() {

        List<Application> applications =
                findAll(Application.class);

        assertEquals(3, applications.size());

        for (Application application : applications) {

            Job job = application.getJob();

            assertNotNull(job);
            assertNotNull(job.getTitle());

            assertForeignKey(
                    "applications",
                    "job_id",
                    application.getId(),
                    job.getId()
            );
        }
    }

    // ==========================================
    // TEST 8: SAVED JOB -> USER
    // ==========================================

    @Test
    @DisplayName("Should retrieve users from saved jobs")
    void testSavedJobUserAssociation() {

        List<SavedJob> records =
                findAll(SavedJob.class);

        assertEquals(4, records.size());

        for (SavedJob record : records) {

            User user = record.getUser();

            assertNotNull(user);

            assertEquals(
                    record.getId().getUserId(),
                    user.getId()
            );

            assertEquals(
                    UserRole.JOB_SEEKER,
                    user.getRole()
            );
        }
    }

    // ==========================================
    // TEST 9: SAVED JOB -> JOB
    // ==========================================

    @Test
    @DisplayName("Should retrieve jobs from saved jobs")
    void testSavedJobJobAssociation() {

        List<SavedJob> records =
                findAll(SavedJob.class);

        assertEquals(4, records.size());

        for (SavedJob record : records) {

            Job job = record.getJob();

            assertNotNull(job);

            assertEquals(
                    record.getId().getJobId(),
                    job.getId()
            );

            assertNotNull(job.getTitle());
        }
    }

    // ==========================================
    // TEST 10: ALL ASSOCIATION ANNOTATIONS
    // ==========================================

    @Test
    @DisplayName("Should verify all nine association mappings")
    void testAssociationAnnotations() throws Exception {

        assertAssociationMapping(
                Company.class,
                "owner",
                User.class,
                "owner_id",
                "fk_companies_owner"
        );

        assertAssociationMapping(
                Job.class,
                "company",
                Company.class,
                "company_id",
                "fk_jobs_company"
        );

        assertAssociationMapping(
                Job.class,
                "category",
                Category.class,
                "category_id",
                "fk_jobs_category"
        );

        assertAssociationMapping(
                JobSkill.class,
                "job",
                Job.class,
                "job_id",
                "fk_job_skills_job"
        );

        assertAssociationMapping(
                JobSkill.class,
                "skill",
                Skill.class,
                "skill_id",
                "fk_job_skills_skill"
        );

        assertAssociationMapping(
                Application.class,
                "user",
                User.class,
                "user_id",
                "fk_applications_user"
        );

        assertAssociationMapping(
                Application.class,
                "job",
                Job.class,
                "job_id",
                "fk_applications_job"
        );

        assertAssociationMapping(
                SavedJob.class,
                "user",
                User.class,
                "user_id",
                "fk_saved_jobs_user"
        );

        assertAssociationMapping(
                SavedJob.class,
                "job",
                Job.class,
                "job_id",
                "fk_saved_jobs_job"
        );
    }

    // ==========================================
    // TEST 11: LAZY LOADING
    // ==========================================

    @Test
    @DisplayName("Should lazily initialize job associations")
    void testLazyLoading() {

        entityManager.clear();

        Job job =
                entityManager.find(Job.class, 1L);

        assertNotNull(job);

        Company company = job.getCompany();
        Category category = job.getCategory();

        assertFalse(
                Hibernate.isInitialized(company)
        );

        assertFalse(
                Hibernate.isInitialized(category)
        );

        // Access non-identifier properties.
        assertEquals(
                "TechNova",
                company.getName()
        );

        assertTrue(
                Hibernate.isInitialized(company)
        );

        assertEquals(
                "Software Development",
                category.getName()
        );

        assertTrue(
                Hibernate.isInitialized(category)
        );
    }

    // ==========================================
    // TEST 12: JPQL JOIN
    // ==========================================

    @Test
    @DisplayName("Should find jobs by company using JPQL JOIN")
    void testJobCompanyJoin() {

        List<Job> jobs = entityManager
                .createQuery(
                    """
                    SELECT j
                    FROM Job j
                    JOIN j.company c
                    WHERE c.name = :companyName
                    """,
                    Job.class
                )
                .setParameter(
                    "companyName", "TechNova"
                )
                .getResultList();

        assertEquals(1, jobs.size());

        assertEquals(
                "Java Backend Developer",
                jobs.getFirst().getTitle()
        );
    }

    // ==========================================
    // TEST 13: JPQL FETCH JOIN
    // ==========================================

    @Test
    @DisplayName("Should initialize associations using JOIN FETCH")
    void testJobFetchJoin() {

        entityManager.clear();

        List<Job> jobs = entityManager
                .createQuery(
                    """
                    SELECT j
                    FROM Job j
                    JOIN FETCH j.company
                    JOIN FETCH j.category
                    """,
                    Job.class
                )
                .getResultList();

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            assertTrue(
                Hibernate.isInitialized(
                    job.getCompany()
                )
            );

            assertTrue(
                Hibernate.isInitialized(
                    job.getCategory()
                )
            );
        }

        // Detach all entities.
        entityManager.clear();

        // Already fetched associations remain readable.
        for (Job job : jobs) {

            assertNotNull(
                    job.getCompany().getName()
            );

            assertNotNull(
                    job.getCategory().getName()
            );
        }
    }

    // ==========================================
    // TEST 14: MULTI-LEVEL ASSOCIATION
    // ==========================================

    @Test
    @DisplayName("Should navigate Job to Company to Owner")
    void testMultiLevelAssociation() {

        Job job =
                entityManager.find(Job.class, 1L);

        assertNotNull(job);

        Company company = job.getCompany();
        User owner = company.getOwner();

        assertAll(
            () -> assertEquals(
                1L, company.getId()
            ),
            () -> assertEquals(
                "TechNova", company.getName()
            ),
            () -> assertEquals(
                4L, owner.getId()
            ),
            () -> assertEquals(
                UserRole.EMPLOYER,
                owner.getRole()
            )
        );
    }

    // ==========================================
    // TEST 15: JOB SKILLS JOIN QUERY
    // ==========================================

    @Test
    @DisplayName("Should retrieve skill names for a job")
    void testJobSkillsJoinQuery() {

        List<String> skills = entityManager
                .createQuery(
                    """
                    SELECT s.name
                    FROM JobSkill js
                    JOIN js.skill s
                    WHERE js.job.id = :jobId
                    ORDER BY s.name
                    """,
                    String.class
                )
                .setParameter("jobId", 1L)
                .getResultList();

        assertEquals(
                List.of(
                    "Java",
                    "MySQL",
                    "Spring Boot"
                ),
                skills
        );
    }

    // ==========================================
    // TEST 16: SAVED JOBS JOIN QUERY
    // ==========================================

    @Test
    @DisplayName("Should retrieve saved jobs for a candidate")
    void testSavedJobsJoinQuery() {

        List<Long> jobIds = entityManager
                .createQuery(
                    """
                    SELECT j.id
                    FROM SavedJob sj
                    JOIN sj.job j
                    WHERE sj.user.id = :userId
                    ORDER BY j.id
                    """,
                    Long.class
                )
                .setParameter("userId", 2L)
                .getResultList();

        assertEquals(
                List.of(1L, 3L, 6L),
                jobIds
        );
    }
}
