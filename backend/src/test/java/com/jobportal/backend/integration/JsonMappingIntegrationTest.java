
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import com.jobportal.backend.entity.Company;
import com.jobportal.backend.entity.Job;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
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
class JsonMappingIntegrationTest {

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // HELPER METHODS
    // ==========================================

    private Company getCompany() {

        Company company = entityManager.find(
                Company.class, 1L
        );

        assertNotNull(company);

        return company;
    }

    private Job getJob() {

        Job job = entityManager.find(
                Job.class, 1L
        );

        assertNotNull(job);

        return job;
    }

    private void assertValidJsonList(List<String> values) {

        assertNotNull(values);
        assertFalse(values.isEmpty());

        for (Object value : values) {

            assertInstanceOf(String.class, value);

            assertFalse(((String) value).isBlank());
        }
    }

    private void assertMatchesDatabase(
            String table,
            String column,
            Long id,
            List<String> values
    ) {

        assertValidJsonList(values);

        String sql =
                "SELECT JSON_LENGTH(" + column + ") "
                + "FROM " + table + " WHERE id = :id";

        Number length = (Number) entityManager
                .createNativeQuery(sql)
                .setParameter("id", id)
                .getSingleResult();

        assertEquals(length.intValue(), values.size());

        for (int i = 0; i < values.size(); i++) {

            String elementSql =
                    "SELECT JSON_UNQUOTE(JSON_EXTRACT("
                    + column + ", :path)) "
                    + "FROM " + table + " WHERE id = :id";

            Object databaseValue = entityManager
                    .createNativeQuery(elementSql)
                    .setParameter("path", "$[" + i + "]")
                    .setParameter("id", id)
                    .getSingleResult();

            assertEquals(values.get(i), databaseValue);
        }
    }

    // ==========================================
    // TEST 1: COMPANY CULTURE
    // ==========================================

    @Test
    @DisplayName("Should deserialize company culture JSON")
    void testCompanyCulture() {

        Company company = getCompany();

        assertMatchesDatabase(
                "companies",
                "culture",
                company.getId(),
                company.getCulture()
        );
    }

    // ==========================================
    // TEST 2: COMPANY BENEFITS
    // ==========================================

    @Test
    @DisplayName("Should deserialize company benefits JSON")
    void testCompanyBenefits() {

        Company company = getCompany();

        assertMatchesDatabase(
                "companies",
                "benefits",
                company.getId(),
                company.getBenefits()
        );
    }

    // ==========================================
    // TEST 3: COMPANY TECHNOLOGIES
    // ==========================================

    @Test
    @DisplayName("Should deserialize company technologies JSON")
    void testCompanyTechnologies() {

        Company company = getCompany();

        assertMatchesDatabase(
                "companies",
                "technologies",
                company.getId(),
                company.getTechnologies()
        );
    }

    // ==========================================
    // TEST 4: COMPANY SPECIALTIES
    // ==========================================

    @Test
    @DisplayName("Should deserialize company specialties JSON")
    void testCompanySpecialties() {

        Company company = getCompany();

        assertMatchesDatabase(
                "companies",
                "specialties",
                company.getId(),
                company.getSpecialties()
        );
    }

    // ==========================================
    // TEST 5: JOB RESPONSIBILITIES
    // ==========================================

    @Test
    @DisplayName("Should deserialize job responsibilities JSON")
    void testJobResponsibilities() {

        Job job = getJob();

        assertMatchesDatabase(
                "jobs",
                "responsibilities",
                job.getId(),
                job.getResponsibilities()
        );
    }

    // ==========================================
    // TEST 6: JOB QUALIFICATIONS
    // ==========================================

    @Test
    @DisplayName("Should deserialize job qualifications JSON")
    void testJobQualifications() {

        Job job = getJob();

        assertMatchesDatabase(
                "jobs",
                "qualifications",
                job.getId(),
                job.getQualifications()
        );
    }

    // ==========================================
    // TEST 7: JOB BENEFITS
    // ==========================================

    @Test
    @DisplayName("Should deserialize job benefits JSON")
    void testJobBenefits() {

        Job job = getJob();

        assertMatchesDatabase(
                "jobs",
                "benefits",
                job.getId(),
                job.getBenefits()
        );
    }

    // ==========================================
    // TEST 8: ALL COMPANY JSON MAPPINGS
    // ==========================================

    @Test
    @DisplayName("Should deserialize JSON for all companies")
    void testAllCompanyJsonMappings() {

        List<Company> companies = entityManager
                .createQuery(
                    "SELECT c FROM Company c",
                    Company.class
                )
                .getResultList();

        assertEquals(6, companies.size());

        for (Company company : companies) {

            assertAll(
                () -> assertValidJsonList(
                    company.getCulture()
                ),
                () -> assertValidJsonList(
                    company.getBenefits()
                ),
                () -> assertValidJsonList(
                    company.getTechnologies()
                ),
                () -> assertValidJsonList(
                    company.getSpecialties()
                )
            );
        }
    }

    // ==========================================
    // TEST 9: ALL JOB JSON MAPPINGS
    // ==========================================

    @Test
    @DisplayName("Should deserialize JSON for all jobs")
    void testAllJobJsonMappings() {

        List<Job> jobs = entityManager
                .createQuery(
                    "SELECT j FROM Job j",
                    Job.class
                )
                .getResultList();

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            assertAll(
                () -> assertValidJsonList(
                    job.getResponsibilities()
                ),
                () -> assertValidJsonList(
                    job.getQualifications()
                ),
                () -> assertValidJsonList(
                    job.getBenefits()
                )
            );
        }
    }

    // ==========================================
    // TEST 10: JSON ROUND-TRIP
    // ==========================================

    @Test
    @Transactional
    @DisplayName("Should serialize and deserialize JSON")
    void testJsonRoundTrip() {

        Company company = getCompany();

        List<String> originalTechnologies =
                new ArrayList<>(
                    company.getTechnologies()
                );

        List<String> testTechnologies = List.of(
                "Java",
                "Spring Boot",
                "React",
                "MySQL",
                "REST API"
        );

        company.setTechnologies(testTechnologies);

        // Execute the SQL UPDATE.
        entityManager.flush();

        // Remove cached entity objects.
        entityManager.clear();

        // Retrieve a fresh entity from the database.
        Company reloaded = getCompany();

        assertEquals(
                testTechnologies,
                reloaded.getTechnologies()
        );

        assertMatchesDatabase(
                "companies",
                "technologies",
                reloaded.getId(),
                reloaded.getTechnologies()
        );

        // Restore original values inside the transaction.
        reloaded.setTechnologies(originalTechnologies);

        entityManager.flush();
        entityManager.clear();

        assertEquals(
                originalTechnologies,
                getCompany().getTechnologies()
        );

        // Spring rolls back this test transaction by default.
    }
}
