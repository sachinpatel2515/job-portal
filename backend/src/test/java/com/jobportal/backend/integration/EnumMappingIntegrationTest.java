
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import com.jobportal.backend.entity.User;
import com.jobportal.backend.entity.Company;
import com.jobportal.backend.entity.Job;
import com.jobportal.backend.entity.Application;

import com.jobportal.backend.entity.enums.*;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.test.annotation.Rollback;

import java.lang.reflect.Field;
import java.util.Arrays;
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
class EnumMappingIntegrationTest {

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // HELPER METHODS
    // ==========================================

    private void assertEnumMatchesDatabase(
            String table,
            String column,
            Long id,
            Enum<?> value
    ) {

        String sql =
                "SELECT " + column
                + " FROM " + table
                + " WHERE id = :id";

        Object databaseValue = entityManager
                .createNativeQuery(sql)
                .setParameter("id", id)
                .getSingleResult();

        String expected =
                value == null ? null : value.name();

        assertEquals(expected, databaseValue);
    }

    private void assertEnumConstants(
            Class<? extends Enum<?>> enumClass,
            String... expected
    ) {

        List<String> actual = Arrays.stream(
                enumClass.getEnumConstants()
        )
        .map(Enum::name)
        .toList();

        assertEquals(List.of(expected), actual);
    }

    private void assertVarcharMapping(
            Class<?> entityClass,
            String fieldName
    ) throws NoSuchFieldException {

        Field field =
                entityClass.getDeclaredField(fieldName);

        Enumerated enumerated =
                field.getAnnotation(Enumerated.class);

        JdbcTypeCode jdbcType =
                field.getAnnotation(JdbcTypeCode.class);

        assertTrue(field.getType().isEnum());

        assertNotNull(enumerated);
        assertNotNull(jdbcType);

        assertEquals(
                EnumType.STRING,
                enumerated.value()
        );

        assertEquals(
                SqlTypes.VARCHAR,
                jdbcType.value()
        );
    }

    // ==========================================
    // TEST 1: USER ROLE
    // ==========================================

    @Test
    @DisplayName("Should map all user roles correctly")
    void testUserRoleMapping() {

        List<User> users = entityManager
                .createQuery(
                    "SELECT u FROM User u",
                    User.class
                )
                .getResultList();

        assertEquals(9, users.size());

        for (User user : users) {

            assertNotNull(user.getRole());

            assertEnumMatchesDatabase(
                    "users",
                    "role",
                    user.getId(),
                    user.getRole()
            );
        }

        assertEquals(
                UserRole.ADMIN,
                entityManager.find(
                    User.class, 1L
                ).getRole()
        );

        assertEquals(
                UserRole.JOB_SEEKER,
                entityManager.find(
                    User.class, 2L
                ).getRole()
        );

        assertEquals(
                UserRole.EMPLOYER,
                entityManager.find(
                    User.class, 4L
                ).getRole()
        );
    }

    // ==========================================
    // TEST 2: USER STATUS
    // ==========================================

    @Test
    @DisplayName("Should map all user statuses")
    void testUserStatusMapping() {

        List<User> users = entityManager
                .createQuery(
                    "SELECT u FROM User u",
                    User.class
                )
                .getResultList();

        assertEquals(9, users.size());

        for (User user : users) {

            assertEquals(
                    UserStatus.INACTIVE,
                    user.getStatus()
            );

            assertEnumMatchesDatabase(
                    "users",
                    "status",
                    user.getId(),
                    user.getStatus()
            );
        }
    }

    // ==========================================
    // TEST 3: COMPANY STATUS
    // ==========================================

    @Test
    @DisplayName("Should map all company statuses")
    void testCompanyStatusMapping() {

        List<Company> companies = entityManager
                .createQuery(
                    "SELECT c FROM Company c",
                    Company.class
                )
                .getResultList();

        assertEquals(6, companies.size());

        for (Company company : companies) {

            assertEquals(
                    CompanyStatus.ACTIVE,
                    company.getStatus()
            );

            assertEnumMatchesDatabase(
                    "companies",
                    "status",
                    company.getId(),
                    company.getStatus()
            );
        }
    }

    // ==========================================
    // TEST 4: JOB TYPE
    // ==========================================

    @Test
    @DisplayName("Should map all seeded job types")
    void testJobTypeMapping() {

        List<Job> jobs = entityManager
                .createQuery(
                    "SELECT j FROM Job j",
                    Job.class
                )
                .getResultList();

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            assertNotNull(job.getJobType());

            assertEnumMatchesDatabase(
                    "jobs",
                    "job_type",
                    job.getId(),
                    job.getJobType()
            );
        }

        assertEquals(
                JobType.FULL_TIME,
                entityManager.find(
                    Job.class, 1L
                ).getJobType()
        );

        assertEquals(
                JobType.CONTRACT,
                entityManager.find(
                    Job.class, 5L
                ).getJobType()
        );

        assertEquals(
                JobType.INTERNSHIP,
                entityManager.find(
                    Job.class, 6L
                ).getJobType()
        );
    }

    // ==========================================
    // TEST 5: WORK MODE
    // ==========================================

    @Test
    @DisplayName("Should map all work modes")
    void testWorkModeMapping() {

        List<Job> jobs = entityManager
                .createQuery(
                    "SELECT j FROM Job j",
                    Job.class
                )
                .getResultList();

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            assertNotNull(job.getWorkMode());

            assertEnumMatchesDatabase(
                    "jobs",
                    "work_mode",
                    job.getId(),
                    job.getWorkMode()
            );
        }

        assertEquals(
                WorkMode.HYBRID,
                entityManager.find(
                    Job.class, 1L
                ).getWorkMode()
        );

        assertEquals(
                WorkMode.ON_SITE,
                entityManager.find(
                    Job.class, 2L
                ).getWorkMode()
        );

        assertEquals(
                WorkMode.REMOTE,
                entityManager.find(
                    Job.class, 3L
                ).getWorkMode()
        );
    }

    // ==========================================
    // TEST 6: SALARY PERIOD
    // ==========================================

    @Test
    @DisplayName("Should map monthly and yearly salary periods")
    void testSalaryPeriodMapping() {

        List<Job> jobs = entityManager
                .createQuery(
                    "SELECT j FROM Job j",
                    Job.class
                )
                .getResultList();

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            assertNotNull(job.getSalaryPeriod());

            assertEnumMatchesDatabase(
                    "jobs",
                    "salary_period",
                    job.getId(),
                    job.getSalaryPeriod()
            );
        }

        assertEquals(
                SalaryPeriod.YEARLY,
                entityManager.find(
                    Job.class, 1L
                ).getSalaryPeriod()
        );

        assertEquals(
                SalaryPeriod.MONTHLY,
                entityManager.find(
                    Job.class, 6L
                ).getSalaryPeriod()
        );
    }

    // ==========================================
    // TEST 7: JOB STATUS
    // ==========================================

    @Test
    @DisplayName("Should map all seeded job statuses")
    void testJobStatusMapping() {

        List<Job> jobs = entityManager
                .createQuery(
                    "SELECT j FROM Job j",
                    Job.class
                )
                .getResultList();

        assertEquals(6, jobs.size());

        for (Job job : jobs) {

            assertEquals(
                    JobStatus.OPEN,
                    job.getStatus()
            );

            assertEnumMatchesDatabase(
                    "jobs",
                    "status",
                    job.getId(),
                    job.getStatus()
            );
        }
    }

    // ==========================================
    // TEST 8: APPLICATION STATUS
    // ==========================================

    @Test
    @DisplayName("Should map application statuses")
    void testApplicationStatusMapping() {

        List<Application> applications = entityManager
                .createQuery(
                    "SELECT a FROM Application a",
                    Application.class
                )
                .getResultList();

        assertEquals(3, applications.size());

        for (Application application : applications) {

            assertNotNull(application.getStatus());

            assertEnumMatchesDatabase(
                    "applications",
                    "status",
                    application.getId(),
                    application.getStatus()
            );
        }

        assertEquals(
                ApplicationStatus.APPLIED,
                entityManager.find(
                    Application.class, 1L
                ).getStatus()
        );

        assertEquals(
                ApplicationStatus.UNDER_REVIEW,
                entityManager.find(
                    Application.class, 2L
                ).getStatus()
        );

        assertEquals(
                ApplicationStatus.SHORTLISTED,
                entityManager.find(
                    Application.class, 3L
                ).getStatus()
        );
    }

    // ==========================================
    // TEST 9: ALL ENUM CONSTANTS
    // ==========================================

    @Test
    @DisplayName("Should define all 29 enum constants")
    void testAllEnumConstants() {

        assertEnumConstants(
                UserRole.class,
                "JOB_SEEKER",
                "EMPLOYER",
                "ADMIN"
        );

        assertEnumConstants(
                UserStatus.class,
                "ACTIVE",
                "INACTIVE",
                "SUSPENDED"
        );

        assertEnumConstants(
                CompanyStatus.class,
                "ACTIVE",
                "INACTIVE",
                "SUSPENDED"
        );

        assertEnumConstants(
                JobType.class,
                "FULL_TIME",
                "PART_TIME",
                "INTERNSHIP",
                "CONTRACT"
        );

        assertEnumConstants(
                WorkMode.class,
                "ON_SITE",
                "REMOTE",
                "HYBRID"
        );

        assertEnumConstants(
                SalaryPeriod.class,
                "MONTHLY",
                "YEARLY"
        );

        assertEnumConstants(
                JobStatus.class,
                "DRAFT",
                "OPEN",
                "CLOSED",
                "EXPIRED"
        );

        assertEnumConstants(
                ApplicationStatus.class,
                "APPLIED",
                "UNDER_REVIEW",
                "SHORTLISTED",
                "INTERVIEW",
                "SELECTED",
                "REJECTED",
                "WITHDRAWN"
        );
    }

    // ==========================================
    // TEST 10: VARCHAR ANNOTATIONS
    // ==========================================

    @Test
    @DisplayName("Should use STRING and VARCHAR enum mappings")
    void testVarcharAnnotations() throws Exception {

        assertVarcharMapping(User.class, "role");
        assertVarcharMapping(User.class, "status");

        assertVarcharMapping(Company.class, "status");

        assertVarcharMapping(Job.class, "jobType");
        assertVarcharMapping(Job.class, "workMode");
        assertVarcharMapping(Job.class, "salaryPeriod");
        assertVarcharMapping(Job.class, "status");

        assertVarcharMapping(
                Application.class,
                "status"
        );
    }

    // ==========================================
    // TEST 11: NULLABLE ENUM
    // ==========================================

    @Test
    @Transactional
    @Rollback
    @DisplayName("Should support nullable salary period")
    void testNullableSalaryPeriod() {

        Job job = entityManager.find(Job.class, 1L);

        assertNotNull(job);

        // All salary fields must be null together
        // to satisfy the database CHECK constraint.
        job.setSalaryMin(null);
        job.setSalaryMax(null);
        job.setSalaryPeriod(null);

        entityManager.flush();
        entityManager.clear();

        Job reloaded =
                entityManager.find(Job.class, 1L);

        assertNotNull(reloaded);

        assertAll(
            () -> assertNull(reloaded.getSalaryMin()),
            () -> assertNull(reloaded.getSalaryMax()),
            () -> assertNull(reloaded.getSalaryPeriod())
        );

        assertEnumMatchesDatabase(
                "jobs",
                "salary_period",
                reloaded.getId(),
                reloaded.getSalaryPeriod()
        );

        // Test transaction is rolled back automatically.
    }

    // ==========================================
    // TEST 12: ENUM ROUND-TRIP
    // ==========================================

    @Test
    @Transactional
    @Rollback
    @DisplayName("Should persist and retrieve every job status")
    void testEnumRoundTrip() {

        for (JobStatus status : JobStatus.values()) {

            Job job =
                    entityManager.find(Job.class, 1L);

            assertNotNull(job);

            job.setStatus(status);

            entityManager.flush();
            entityManager.clear();

            Job reloaded =
                    entityManager.find(Job.class, 1L);

            assertNotNull(reloaded);

            assertEquals(
                    status,
                    reloaded.getStatus()
            );

            assertEnumMatchesDatabase(
                    "jobs",
                    "status",
                    reloaded.getId(),
                    reloaded.getStatus()
            );
        }

        // All temporary changes are rolled back.
    }
}
