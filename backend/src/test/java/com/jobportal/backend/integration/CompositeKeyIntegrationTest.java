
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import com.jobportal.backend.entity.Job;
import com.jobportal.backend.entity.Skill;
import com.jobportal.backend.entity.User;
import com.jobportal.backend.entity.JobSkill;
import com.jobportal.backend.entity.SavedJob;

import com.jobportal.backend.entity.id.JobSkillId;
import com.jobportal.backend.entity.id.SavedJobId;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.MapsId;
import jakarta.persistence.PersistenceException;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.test.annotation.Rollback;

import java.io.Serializable;
import java.lang.reflect.Field;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.NONE, properties = "spring.jpa.hibernate.ddl-auto=validate")
@Transactional(readOnly = true)
@EnabledIfEnvironmentVariable(
    named = "RUN_DB_INTEGRATION_TESTS",
    matches = "true"
)
class CompositeKeyIntegrationTest {

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // HELPER METHODS
    // ==========================================

    private void assertEmbeddedIdMapping(
            Class<?> entityClass,
            Class<?> idClass) throws NoSuchFieldException {

        assertTrue(
                idClass.isAnnotationPresent(
                        Embeddable.class));

        assertTrue(
                Serializable.class.isAssignableFrom(
                        idClass));

        Field idField = entityClass.getDeclaredField("id");

        assertEquals(
                idClass,
                idField.getType());

        assertTrue(
                idField.isAnnotationPresent(
                        EmbeddedId.class));
    }

    private void assertMapsIdMapping(
            Class<?> entityClass,
            String fieldName,
            String expectedId) throws NoSuchFieldException {

        Field field = entityClass.getDeclaredField(fieldName);

        MapsId mapsId = field.getAnnotation(MapsId.class);

        assertNotNull(mapsId);

        assertEquals(
                expectedId,
                mapsId.value());
    }

    // ==========================================
    // TEST 1: JOB SKILL ID EQUALITY
    // ==========================================

    @Test
    @DisplayName("JobSkillId should implement equality")
    void testJobSkillIdEquality() {

        JobSkillId first = new JobSkillId(1L, 1L);

        JobSkillId second = new JobSkillId(1L, 1L);

        JobSkillId differentJob = new JobSkillId(2L, 1L);

        JobSkillId differentSkill = new JobSkillId(1L, 2L);

        assertAll(
                () -> assertEquals(first, first),
                () -> assertEquals(first, second),
                () -> assertEquals(second, first),
                () -> assertNotEquals(first, differentJob),
                () -> assertNotEquals(first, differentSkill),
                () -> assertNotEquals(first, null),
                () -> assertNotEquals(first, "invalid"));
    }

    // ==========================================
    // TEST 2: SAVED JOB ID EQUALITY
    // ==========================================

    @Test
    @DisplayName("SavedJobId should implement equality")
    void testSavedJobIdEquality() {

        SavedJobId first = new SavedJobId(2L, 1L);

        SavedJobId second = new SavedJobId(2L, 1L);

        SavedJobId differentUser = new SavedJobId(3L, 1L);

        SavedJobId differentJob = new SavedJobId(2L, 3L);

        assertAll(
                () -> assertEquals(first, first),
                () -> assertEquals(first, second),
                () -> assertEquals(second, first),
                () -> assertNotEquals(first, differentUser),
                () -> assertNotEquals(first, differentJob),
                () -> assertNotEquals(first, null),
                () -> assertNotEquals(first, "invalid"));
    }

    // ==========================================
    // TEST 3: JOB SKILL HASH CODE
    // ==========================================

    @Test
    @DisplayName("Equal JobSkillId objects should have equal hash codes")
    void testJobSkillIdHashCode() {

        JobSkillId first = new JobSkillId(1L, 1L);

        JobSkillId second = new JobSkillId(1L, 1L);

        assertEquals(
                first.hashCode(),
                second.hashCode());

        Set<JobSkillId> identifiers = new HashSet<>();

        identifiers.add(first);
        identifiers.add(second);
        identifiers.add(new JobSkillId(1L, 2L));

        assertEquals(2, identifiers.size());

        assertTrue(
                identifiers.contains(
                        new JobSkillId(1L, 1L)));
    }

    // ==========================================
    // TEST 4: SAVED JOB HASH CODE
    // ==========================================

    @Test
    @DisplayName("Equal SavedJobId objects should have equal hash codes")
    void testSavedJobIdHashCode() {

        SavedJobId first = new SavedJobId(2L, 1L);

        SavedJobId second = new SavedJobId(2L, 1L);

        assertEquals(
                first.hashCode(),
                second.hashCode());

        Set<SavedJobId> identifiers = new HashSet<>();

        identifiers.add(first);
        identifiers.add(second);
        identifiers.add(new SavedJobId(2L, 3L));

        assertEquals(2, identifiers.size());

        assertTrue(
                identifiers.contains(
                        new SavedJobId(2L, 1L)));
    }

    // ==========================================
    // TEST 5: JOB SKILL ANNOTATIONS
    // ==========================================

    @Test
    @DisplayName("JobSkill should use correct composite ID annotations")
    void testJobSkillAnnotations() throws Exception {

        assertEmbeddedIdMapping(
                JobSkill.class,
                JobSkillId.class);

        assertMapsIdMapping(
                JobSkill.class,
                "job",
                "jobId");

        assertMapsIdMapping(
                JobSkill.class,
                "skill",
                "skillId");
    }

    // ==========================================
    // TEST 6: SAVED JOB ANNOTATIONS
    // ==========================================

    @Test
    @DisplayName("SavedJob should use correct composite ID annotations")
    void testSavedJobAnnotations() throws Exception {

        assertEmbeddedIdMapping(
                SavedJob.class,
                SavedJobId.class);

        assertMapsIdMapping(
                SavedJob.class,
                "user",
                "userId");

        assertMapsIdMapping(
                SavedJob.class,
                "job",
                "jobId");
    }

    // ==========================================
    // TEST 7: ALL JOB SKILL IDENTIFIERS
    // ==========================================

    @Test
    @DisplayName("All JobSkill identifiers should be unique")
    void testAllJobSkillIdentifiers() {

        List<JobSkill> records = entityManager
                .createQuery(
                        "SELECT js FROM JobSkill js",
                        JobSkill.class)
                .getResultList();

        assertEquals(18, records.size());

        Set<JobSkillId> identifiers = new HashSet<>();

        for (JobSkill record : records) {

            assertNotNull(record.getId());

            assertTrue(
                    identifiers.add(record.getId()));

            assertEquals(
                    record.getId().getJobId(),
                    record.getJob().getId());

            assertEquals(
                    record.getId().getSkillId(),
                    record.getSkill().getId());
        }

        assertEquals(18, identifiers.size());
    }

    // ==========================================
    // TEST 8: ALL SAVED JOB IDENTIFIERS
    // ==========================================

    @Test
    @DisplayName("All SavedJob identifiers should be unique")
    void testAllSavedJobIdentifiers() {

        List<SavedJob> records = entityManager
                .createQuery(
                        "SELECT sj FROM SavedJob sj",
                        SavedJob.class)
                .getResultList();

        assertEquals(4, records.size());

        Set<SavedJobId> identifiers = new HashSet<>();

        for (SavedJob record : records) {

            assertNotNull(record.getId());

            assertTrue(
                    identifiers.add(record.getId()));

            assertEquals(
                    record.getId().getUserId(),
                    record.getUser().getId());

            assertEquals(
                    record.getId().getJobId(),
                    record.getJob().getId());
        }

        assertEquals(4, identifiers.size());
    }

    // ==========================================
    // TEST 9: JOB SKILL KEY COMBINATION
    // ==========================================

    @Test
    @DisplayName("JobSkill should require both identifier values")
    void testJobSkillKeyCombination() {

        assertNotNull(
                entityManager.find(
                        JobSkill.class,
                        new JobSkillId(1L, 1L)));

        assertNotNull(
                entityManager.find(
                        JobSkill.class,
                        new JobSkillId(1L, 2L)));

        assertNull(
                entityManager.find(
                        JobSkill.class,
                        new JobSkillId(1L, 17L)));
    }

    // ==========================================
    // TEST 10: SAVED JOB KEY COMBINATION
    // ==========================================

    @Test
    @DisplayName("SavedJob should require both identifier values")
    void testSavedJobKeyCombination() {

        assertNotNull(
                entityManager.find(
                        SavedJob.class,
                        new SavedJobId(2L, 1L)));

        assertNotNull(
                entityManager.find(
                        SavedJob.class,
                        new SavedJobId(2L, 3L)));

        assertNull(
                entityManager.find(
                        SavedJob.class,
                        new SavedJobId(3L, 1L)));
    }

    // ==========================================
    // TEST 11: JOB SKILL PERSISTENCE
    // ==========================================

    @Test
    @Transactional
    @Rollback
    @DisplayName("Should persist and retrieve a new JobSkill")
    void testJobSkillPersistence() {

        Job job = entityManager.find(Job.class, 1L);

        Skill skill = entityManager.find(Skill.class, 17L);

        assertNotNull(job);
        assertNotNull(skill);

        JobSkillId id = new JobSkillId(1L, 17L);

        assertNull(
                entityManager.find(JobSkill.class, id));

        JobSkill jobSkill = new JobSkill(job, skill);

        entityManager.persist(jobSkill);

        entityManager.flush();
        entityManager.clear();

        JobSkill reloaded = entityManager.find(JobSkill.class, id);

        assertNotNull(reloaded);

        assertAll(
                () -> assertEquals(id, reloaded.getId()),
                () -> assertEquals(
                        1L, reloaded.getJob().getId()),
                () -> assertEquals(
                        17L, reloaded.getSkill().getId()));

        // Transaction is rolled back automatically.
    }

    // ==========================================
    // TEST 12: SAVED JOB PERSISTENCE
    // ==========================================

    @Test
    @Transactional
    @Rollback
    @DisplayName("Should persist and retrieve a new SavedJob")
    void testSavedJobPersistence() {

        User user = entityManager.find(User.class, 3L);

        Job job = entityManager.find(Job.class, 1L);

        assertNotNull(user);
        assertNotNull(job);

        SavedJobId id = new SavedJobId(3L, 1L);

        assertNull(
                entityManager.find(SavedJob.class, id));

       SavedJob savedJob = new SavedJob(user, job);

        entityManager.persist(savedJob);

        entityManager.flush();
        entityManager.clear();

        SavedJob reloaded = entityManager.find(SavedJob.class, id);

        assertNotNull(reloaded);

        assertAll(
                () -> assertEquals(id, reloaded.getId()),
                () -> assertEquals(
                        3L, reloaded.getUser().getId()),
                () -> assertEquals(
                        1L, reloaded.getJob().getId()),
                () -> assertNotNull(reloaded.getSavedAt()));

        // Transaction is rolled back automatically.
    }

    // ==========================================
    // TEST 13: DUPLICATE JOB SKILL KEY
    // ==========================================

    @Test
    @Transactional
    @Rollback
    @DisplayName("Database should reject duplicate JobSkill keys")
    void testDuplicateJobSkillKey() {

        assertNotNull(
                entityManager.find(
                        JobSkill.class,
                        new JobSkillId(1L, 1L)));

        PersistenceException exception = assertThrows(
                PersistenceException.class,
                () -> entityManager
                        .createNativeQuery(
                                """
                                        INSERT INTO job_skills
                                            (job_id, skill_id, required)
                                        VALUES (1, 1, TRUE)
                                        """)
                        .executeUpdate());

        assertDuplicateKeyError(exception);
    }

    // ==========================================
    // TEST 14: DUPLICATE SAVED JOB KEY
    // ==========================================

    @Test
    @Transactional
    @Rollback
    @DisplayName("Database should reject duplicate SavedJob keys")
    void testDuplicateSavedJobKey() {

        assertNotNull(
                entityManager.find(
                        SavedJob.class,
                        new SavedJobId(2L, 1L)));

        PersistenceException exception = assertThrows(
                PersistenceException.class,
                () -> entityManager
                        .createNativeQuery(
                                """
                                        INSERT INTO saved_jobs
                                            (user_id, job_id)
                                        VALUES (2, 1)
                                        """)
                        .executeUpdate());

        assertDuplicateKeyError(exception);
    }

    // ==========================================
    // DUPLICATE KEY ERROR VERIFICATION
    // ==========================================

    private void assertDuplicateKeyError(
            Throwable exception) {

        Throwable cause = exception;

        while (cause != null) {

            if (cause instanceof java.sql.SQLException sql) {

                // MySQL/TiDB duplicate entry error code.
                assertEquals(1062, sql.getErrorCode());

                return;
            }

            cause = cause.getCause();
        }

        fail("Expected database duplicate key error");
    }
}
