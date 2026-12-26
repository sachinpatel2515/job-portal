
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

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
class EntityMappingIntegrationTest {

    // ==========================================
    // ENTITY MANAGER
    // ==========================================

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // HELPER METHOD
    // ==========================================

    private long countRecords(String entityName) {

        return entityManager.createQuery(
                "SELECT COUNT(e) FROM " + entityName + " e",
                Long.class
        ).getSingleResult();
    }

    // ==========================================
    // TEST 1: ENTITY MANAGER
    // ==========================================

    @Test
    @DisplayName("EntityManager should be initialized")
    void testEntityManagerInitialization() {

        assertNotNull(entityManager);
        assertTrue(entityManager.isOpen());
    }

    // ==========================================
    // TEST 2: DATABASE CONNECTIVITY
    // ==========================================

    @Test
    @DisplayName("Database connection should be available")
    void testDatabaseConnection() {

        Number result = (Number) entityManager
                .createNativeQuery("SELECT 1")
                .getSingleResult();

        assertEquals(1, result.intValue());
    }

    // ==========================================
    // TEST 3: USERS
    // ==========================================

    @Test
    @DisplayName("Users table should contain 9 records")
    void testUserCount() {

        assertEquals(9L, countRecords("User"));
    }

    // ==========================================
    // TEST 4: COMPANIES
    // ==========================================

    @Test
    @DisplayName("Companies table should contain 6 records")
    void testCompanyCount() {

        assertEquals(6L, countRecords("Company"));
    }

    // ==========================================
    // TEST 5: CATEGORIES
    // ==========================================

    @Test
    @DisplayName("Categories table should contain 8 records")
    void testCategoryCount() {

        assertEquals(8L, countRecords("Category"));
    }

    // ==========================================
    // TEST 6: JOBS
    // ==========================================

    @Test
    @DisplayName("Jobs table should contain 6 records")
    void testJobCount() {

        assertEquals(6L, countRecords("Job"));
    }

    // ==========================================
    // TEST 7: SKILLS
    // ==========================================

    @Test
    @DisplayName("Skills table should contain 17 records")
    void testSkillCount() {

        assertEquals(17L, countRecords("Skill"));
    }

    // ==========================================
    // TEST 8: JOB SKILLS
    // ==========================================

    @Test
    @DisplayName("Job skills should contain 18 records")
    void testJobSkillCount() {

        assertEquals(18L, countRecords("JobSkill"));
    }

    // ==========================================
    // TEST 9: APPLICATIONS
    // ==========================================

    @Test
    @DisplayName("Applications should contain 3 records")
    void testApplicationCount() {

        assertEquals(3L, countRecords("Application"));
    }

    // ==========================================
    // TEST 10: SAVED JOBS
    // ==========================================

    @Test
    @DisplayName("Saved jobs should contain 4 records")
    void testSavedJobCount() {

        assertEquals(4L, countRecords("SavedJob"));
    }

    // ==========================================
    // TEST 11: TOTAL DATABASE RECORDS
    // ==========================================

    @Test
    @DisplayName("Database should contain 71 sample records")
    void testTotalDatabaseRecords() {

        long total =
                countRecords("User")
                + countRecords("Company")
                + countRecords("Category")
                + countRecords("Job")
                + countRecords("Skill")
                + countRecords("JobSkill")
                + countRecords("Application")
                + countRecords("SavedJob");

        assertEquals(71L, total);
    }
}
