
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import com.jobportal.backend.entity.Application;
import com.jobportal.backend.entity.Category;
import com.jobportal.backend.entity.Company;
import com.jobportal.backend.entity.Job;
import com.jobportal.backend.entity.JobSkill;
import com.jobportal.backend.entity.SavedJob;
import com.jobportal.backend.entity.Skill;
import com.jobportal.backend.entity.User;

import com.jobportal.backend.entity.id.JobSkillId;
import com.jobportal.backend.entity.id.SavedJobId;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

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
class EntityRetrievalIntegrationTest {

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // TEST 1: USER RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve User by ID")
    void testRetrieveUser() {

        User user = entityManager.find(
                User.class, 1L
        );

        assertNotNull(user);

        assertAll(
            () -> assertEquals(1L, user.getId()),
            () -> assertEquals(
                "Demo Administrator",
                user.getFullName()
            ),
            () -> assertNotNull(user.getEmail()),
            () -> assertNotNull(user.getRole()),
            () -> assertNotNull(user.getStatus()),
            () -> assertNotNull(user.getCreatedAt()),
            () -> assertNotNull(user.getUpdatedAt())
        );
    }

    // ==========================================
    // TEST 2: COMPANY RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve Company by ID")
    void testRetrieveCompany() {

        Company company = entityManager.find(
                Company.class, 1L
        );

        assertNotNull(company);

        assertAll(
            () -> assertEquals(1L, company.getId()),
            () -> assertEquals(
                "TechNova", company.getName()
            ),
            () -> assertEquals(
                "technova", company.getSlug()
            ),
            () -> assertNotNull(company.getOwner()),
            () -> assertNotNull(company.getCreatedAt()),
            () -> assertNotNull(company.getUpdatedAt())
        );
    }

    // ==========================================
    // TEST 3: CATEGORY RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve Category by ID")
    void testRetrieveCategory() {

        Category category = entityManager.find(
                Category.class, 1L
        );

        assertNotNull(category);

        assertAll(
            () -> assertEquals(1L, category.getId()),
            () -> assertEquals(
                "Software Development",
                category.getName()
            ),
            () -> assertEquals(
                "software-development",
                category.getSlug()
            ),
            () -> assertNotNull(category.getCreatedAt()),
            () -> assertNotNull(category.getUpdatedAt())
        );
    }

    // ==========================================
    // TEST 4: JOB RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve Job by ID")
    void testRetrieveJob() {

        Job job = entityManager.find(
                Job.class, 1L
        );

        assertNotNull(job);

        assertAll(
            () -> assertEquals(1L, job.getId()),
            () -> assertEquals(
                "Java Backend Developer",
                job.getTitle()
            ),
            () -> assertEquals(
                "Bengaluru", job.getLocation()
            ),
            () -> assertNotNull(job.getCompany()),
            () -> assertNotNull(job.getCategory()),
            () -> assertNotNull(job.getDescription()),
            () -> assertNotNull(job.getSalaryMin()),
            () -> assertNotNull(job.getSalaryMax()),
            () -> assertNotNull(job.getCreatedAt())
        );
    }

    // ==========================================
    // TEST 5: SKILL RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve Skill by ID")
    void testRetrieveSkill() {

        Skill skill = entityManager.find(
                Skill.class, 1L
        );

        assertNotNull(skill);

        assertAll(
            () -> assertEquals(1L, skill.getId()),
            () -> assertEquals(
                "Java", skill.getName()
            ),
            () -> assertEquals(
                "java", skill.getSlug()
            ),
            () -> assertNotNull(skill.getCreatedAt())
        );
    }

    // ==========================================
    // TEST 6: JOB SKILL RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve JobSkill by composite ID")
    void testRetrieveJobSkill() {

        JobSkillId id = new JobSkillId(1L, 1L);

        JobSkill jobSkill = entityManager.find(
                JobSkill.class, id
        );

        assertNotNull(jobSkill);

        assertAll(
            () -> assertEquals(id, jobSkill.getId()),
            () -> assertNotNull(jobSkill.getJob()),
            () -> assertNotNull(jobSkill.getSkill())
        );
    }

    // ==========================================
    // TEST 7: APPLICATION RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve Application by ID")
    void testRetrieveApplication() {

        Application application = entityManager.find(
                Application.class, 1L
        );

        assertNotNull(application);

        assertAll(
            () -> assertEquals(
                1L, application.getId()
            ),
            () -> assertNotNull(application.getUser()),
            () -> assertNotNull(application.getJob()),
            () -> assertNotNull(application.getResumeKey()),
            () -> assertNotNull(application.getStatus()),
            () -> assertNotNull(application.getAppliedAt()),
            () -> assertNotNull(application.getUpdatedAt())
        );
    }

    // ==========================================
    // TEST 8: SAVED JOB RETRIEVAL
    // ==========================================

    @Test
    @DisplayName("Should retrieve SavedJob by composite ID")
    void testRetrieveSavedJob() {

        SavedJobId id = new SavedJobId(2L, 1L);

        SavedJob savedJob = entityManager.find(
                SavedJob.class, id
        );

        assertNotNull(savedJob);

        assertAll(
            () -> assertEquals(id, savedJob.getId()),
            () -> assertNotNull(savedJob.getUser()),
            () -> assertNotNull(savedJob.getJob()),
            () -> assertNotNull(savedJob.getSavedAt())
        );
    }

    // ==========================================
    // TEST 9: NONEXISTENT SIMPLE ID
    // ==========================================

    @Test
    @DisplayName("Should return null for nonexistent IDs")
    void testNonexistentEntity() {

        Long missingId = -1L;

        assertAll(
            () -> assertNull(entityManager.find(
                User.class, missingId
            )),
            () -> assertNull(entityManager.find(
                Company.class, missingId
            )),
            () -> assertNull(entityManager.find(
                Category.class, missingId
            )),
            () -> assertNull(entityManager.find(
                Job.class, missingId
            )),
            () -> assertNull(entityManager.find(
                Skill.class, missingId
            )),
            () -> assertNull(entityManager.find(
                Application.class, missingId
            ))
        );
    }

    // ==========================================
    // TEST 10: NONEXISTENT COMPOSITE ID
    // ==========================================

    @Test
    @DisplayName("Should return null for missing composite IDs")
    void testNonexistentCompositeId() {

        JobSkillId jobSkillId =
                new JobSkillId(-1L, -1L);

        SavedJobId savedJobId =
                new SavedJobId(-1L, -1L);

        assertAll(
            () -> assertNull(entityManager.find(
                JobSkill.class, jobSkillId
            )),
            () -> assertNull(entityManager.find(
                SavedJob.class, savedJobId
            ))
        );
    }
}
