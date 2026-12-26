
package com.jobportal.backend.entity.id;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class JobSkillId implements Serializable {

    private static final long serialVersionUID = 1L;

    // ==========================================
    // COMPOSITE PRIMARY KEY FIELDS
    // ==========================================

    @Column(name = "job_id", nullable = false)
    private Long jobId;

    @Column(name = "skill_id", nullable = false)
    private Long skillId;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public JobSkillId() {
    }

    public JobSkillId(Long jobId, Long skillId) {
        this.jobId = jobId;
        this.skillId = skillId;
    }

    // ==========================================
    // GETTERS
    // ==========================================

    public Long getJobId() {
        return jobId;
    }

    public Long getSkillId() {
        return skillId;
    }

    // ==========================================
    // EQUALS METHOD
    // ==========================================

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (!(obj instanceof JobSkillId other)) {
            return false;
        }

        return Objects.equals(jobId, other.jobId)
                && Objects.equals(skillId, other.skillId);
    }

    // ==========================================
    // HASHCODE METHOD
    // ==========================================

    @Override
    public int hashCode() {
        return Objects.hash(jobId, skillId);
    }
}
