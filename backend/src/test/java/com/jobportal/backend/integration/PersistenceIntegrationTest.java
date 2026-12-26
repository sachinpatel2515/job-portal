
package com.jobportal.backend.integration;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import com.jobportal.backend.entity.Category;
import com.jobportal.backend.entity.Skill;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.test.annotation.Rollback;
import org.springframework.test.context.transaction.TestTransaction;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(
    webEnvironment = SpringBootTest.WebEnvironment.NONE,
    properties = "spring.jpa.hibernate.ddl-auto=validate"
)
@Transactional
@Rollback
@EnabledIfEnvironmentVariable(
    named = "RUN_DB_INTEGRATION_TESTS",
    matches = "true"
)
class PersistenceIntegrationTest {

    @PersistenceContext
    private EntityManager entityManager;

    // ==========================================
    // HELPER METHODS
    // ==========================================

    private String uniqueSlug() {

        return "integration-test-" + UUID.randomUUID();
    }

    private Category createCategory() {

        String slug = uniqueSlug();

        return new Category(slug, slug);
    }

    private Skill createSkill() {

        String slug = uniqueSlug();

        return new Skill(slug, slug);
    }

    private long countRecords(String entityName) {

        return entityManager.createQuery(
                "SELECT COUNT(e) FROM "
                + entityName + " e",
                Long.class
        ).getSingleResult();
    }

    // ==========================================
    // TEST 1: TRANSIENT ENTITY
    // ==========================================

    @Test
    @DisplayName("New entity should be transient")
    void testTransientEntity() {

        Category category = createCategory();

        assertNull(category.getId());

        assertFalse(
                entityManager.contains(category)
        );
    }

    // ==========================================
    // TEST 2: CATEGORY PERSISTENCE
    // ==========================================

    @Test
    @DisplayName("Should persist and retrieve a category")
    void testCategoryPersistence() {

        Category category = createCategory();

        entityManager.persist(category);
        entityManager.flush();

        Long id = category.getId();

        assertNotNull(id);

        entityManager.clear();

        Category reloaded =
                entityManager.find(Category.class, id);

        assertNotNull(reloaded);

        assertAll(
            () -> assertEquals(
                category.getName(),
                reloaded.getName()
            ),
            () -> assertEquals(
                category.getSlug(),
                reloaded.getSlug()
            )
        );
    }

    // ==========================================
    // TEST 3: SKILL PERSISTENCE
    // ==========================================

    @Test
    @DisplayName("Should persist and retrieve a skill")
    void testSkillPersistence() {

        Skill skill = createSkill();

        entityManager.persist(skill);
        entityManager.flush();

        Long id = skill.getId();

        assertNotNull(id);

        entityManager.clear();

        Skill reloaded =
                entityManager.find(Skill.class, id);

        assertNotNull(reloaded);

        assertEquals(
                skill.getName(),
                reloaded.getName()
        );

        assertEquals(
                skill.getSlug(),
                reloaded.getSlug()
        );
    }

    // ==========================================
    // TEST 4: GENERATED PRIMARY KEYS
    // ==========================================

    @Test
    @DisplayName("Should generate distinct primary keys")
    void testGeneratedPrimaryKeys() {

        Category first = createCategory();
        Category second = createCategory();

        entityManager.persist(first);
        entityManager.persist(second);

        entityManager.flush();

        assertNotNull(first.getId());
        assertNotNull(second.getId());

        assertTrue(first.getId() > 0);
        assertTrue(second.getId() > 0);

        assertNotEquals(
                first.getId(),
                second.getId()
        );
    }

    // ==========================================
    // TEST 5: CATEGORY PRE-PERSIST
    // ==========================================

    @Test
    @DisplayName("Should initialize category timestamps")
    void testCategoryPrePersist() {

        Category category = createCategory();

        LocalDateTime before =
                LocalDateTime.now(ZoneOffset.UTC);

        entityManager.persist(category);
        entityManager.flush();

        Long id = category.getId();

        entityManager.clear();

        Category reloaded =
                entityManager.find(Category.class, id);

        assertNotNull(reloaded);
        assertNotNull(reloaded.getCreatedAt());
        assertNotNull(reloaded.getUpdatedAt());

        assertFalse(
                reloaded.getCreatedAt()
                    .isBefore(before.minusSeconds(1))
        );

        assertFalse(
                reloaded.getCreatedAt()
                    .isAfter(
                        LocalDateTime.now(ZoneOffset.UTC)
                            .plusSeconds(1)
                    )
        );

        assertEquals(
                reloaded.getCreatedAt(),
                reloaded.getUpdatedAt()
        );
    }

    // ==========================================
    // TEST 6: SKILL PRE-PERSIST
    // ==========================================

    @Test
    @DisplayName("Should initialize skill creation timestamp")
    void testSkillPrePersist() {

        Skill skill = createSkill();

        entityManager.persist(skill);
        entityManager.flush();

        Long id = skill.getId();

        entityManager.clear();

        Skill reloaded =
                entityManager.find(Skill.class, id);

        assertNotNull(reloaded);
        assertNotNull(reloaded.getCreatedAt());
    }

    // ==========================================
    // TEST 7: MANAGED AND DETACHED STATES
    // ==========================================

    @Test
    @DisplayName("Should manage and detach entities")
    void testEntityStates() {

        Category category = createCategory();

        assertFalse(
                entityManager.contains(category)
        );

        entityManager.persist(category);
        entityManager.flush();

        assertTrue(
                entityManager.contains(category)
        );

        entityManager.detach(category);

        assertFalse(
                entityManager.contains(category)
        );

        Category reloaded = entityManager.find(
                Category.class,
                category.getId()
        );

        assertNotNull(reloaded);

        assertTrue(
                entityManager.contains(reloaded)
        );

        assertNotSame(category, reloaded);
    }

    // ==========================================
    // TEST 8: DIRTY CHECKING
    // ==========================================

    @Test
    @DisplayName("Should update managed entities automatically")
    void testDirtyChecking() {

        Category category = createCategory();

        entityManager.persist(category);
        entityManager.flush();

        Long id = category.getId();

        String updatedName =
                "Updated " + UUID.randomUUID();

        category.setName(updatedName);

        // No persist() or merge() is required.
        entityManager.flush();
        entityManager.clear();

        Category reloaded =
                entityManager.find(Category.class, id);

        assertNotNull(reloaded);

        assertEquals(
                updatedName,
                reloaded.getName()
        );
    }

    // ==========================================
    // TEST 9: PRE-UPDATE CALLBACK
    // ==========================================

    @Test
    @DisplayName("Should update modification timestamp")
    void testPreUpdate() throws InterruptedException {

        Category category = createCategory();

        entityManager.persist(category);
        entityManager.flush();

        Long id = category.getId();

        entityManager.clear();

        Category managed =
                entityManager.find(Category.class, id);

        assertNotNull(managed);

        LocalDateTime originalCreatedAt =
                managed.getCreatedAt();

        LocalDateTime originalUpdatedAt =
                managed.getUpdatedAt();

        // Ensure distinguishable timestamps.
        Thread.sleep(50);

        managed.setName(
                "Modified " + UUID.randomUUID()
        );

        entityManager.flush();
        entityManager.clear();

        Category reloaded =
                entityManager.find(Category.class, id);

        assertNotNull(reloaded);

        assertEquals(
                originalCreatedAt,
                reloaded.getCreatedAt()
        );

        assertTrue(
                reloaded.getUpdatedAt()
                    .isAfter(originalUpdatedAt)
        );
    }

    // ==========================================
    // TEST 10: MERGE DETACHED ENTITY
    // ==========================================

    @Test
    @DisplayName("Should merge detached entity changes")
    void testMergeDetachedEntity() {

        Category category = createCategory();

        entityManager.persist(category);
        entityManager.flush();

        Long id = category.getId();

        entityManager.detach(category);

        assertFalse(
                entityManager.contains(category)
        );

        String updatedName =
                "Merged " + UUID.randomUUID();

        category.setName(updatedName);

        Category merged =
                entityManager.merge(category);

        assertTrue(
                entityManager.contains(merged)
        );

        assertFalse(
                entityManager.contains(category)
        );

        entityManager.flush();
        entityManager.clear();

        Category reloaded =
                entityManager.find(Category.class, id);

        assertNotNull(reloaded);

        assertEquals(
                updatedName,
                reloaded.getName()
        );
    }

    // ==========================================
    // TEST 11: CONTROLLED DELETION
    // ==========================================

    @Test
    @DisplayName("Should delete a temporary entity")
    void testControlledDeletion() {

        long originalCount =
                countRecords("Skill");

        Skill skill = createSkill();

        entityManager.persist(skill);
        entityManager.flush();

        Long id = skill.getId();

        assertNotNull(id);

        assertEquals(
                originalCount + 1,
                countRecords("Skill")
        );

        // Delete only the temporary test record.
        entityManager.remove(skill);

        entityManager.flush();
        entityManager.clear();

        assertNull(
                entityManager.find(Skill.class, id)
        );

        assertEquals(
                originalCount,
                countRecords("Skill")
        );
    }

    // ==========================================
    // TEST 12: INDEPENDENT ROLLBACK VERIFICATION
    // ==========================================

    @Test
    @DisplayName("Should roll back inserts and updates")
    void testIndependentTransactionRollback() {

        assertTrue(TestTransaction.isActive());

        long originalCategoryCount =
                countRecords("Category");

        long originalSkillCount =
                countRecords("Skill");

        Category existing =
                entityManager.find(Category.class, 1L);

        assertNotNull(existing);

        String originalName =
                existing.getName();

        LocalDateTime originalUpdatedAt =
                existing.getUpdatedAt();

        Category category = createCategory();
        Skill skill = createSkill();

        entityManager.persist(category);
        entityManager.persist(skill);

        existing.setName(
                "Temporary " + UUID.randomUUID()
        );

        entityManager.flush();

        Long categoryId = category.getId();
        Long skillId = skill.getId();

        assertNotNull(categoryId);
        assertNotNull(skillId);

        assertEquals(
                originalCategoryCount + 1,
                countRecords("Category")
        );

        assertEquals(
                originalSkillCount + 1,
                countRecords("Skill")
        );

        assertNotEquals(
                originalName,
                existing.getName()
        );

        // Explicitly roll back the first transaction.
        TestTransaction.flagForRollback();
        TestTransaction.end();

        assertFalse(TestTransaction.isActive());

        // Start an independent transaction.
        TestTransaction.start();

        try {

            entityManager.clear();

            assertNull(
                entityManager.find(
                    Category.class, categoryId
                )
            );

            assertNull(
                entityManager.find(
                    Skill.class, skillId
                )
            );

            Category restored =
                    entityManager.find(
                        Category.class, 1L
                    );

            assertNotNull(restored);

            assertEquals(
                    originalName,
                    restored.getName()
            );

            assertEquals(
                    originalUpdatedAt,
                    restored.getUpdatedAt()
            );

            assertEquals(
                    originalCategoryCount,
                    countRecords("Category")
            );

            assertEquals(
                    originalSkillCount,
                    countRecords("Skill")
            );

        } finally {

            TestTransaction.flagForRollback();
            TestTransaction.end();
        }
    }
}
