
package com.jobportal.backend.entity.id;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class SavedJobId implements Serializable {

    private static final long serialVersionUID = 1L;

    // ==========================================
    // COMPOSITE PRIMARY KEY FIELDS
    // ==========================================

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "job_id", nullable = false)
    private Long jobId;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public SavedJobId() {
    }

    public SavedJobId(Long userId, Long jobId) {
        this.userId = userId;
        this.jobId = jobId;
    }

    // ==========================================
    // GETTERS
    // ==========================================

    public Long getUserId() {
        return userId;
    }

    public Long getJobId() {
        return jobId;
    }

    // ==========================================
    // EQUALS METHOD
    // ==========================================

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (!(obj instanceof SavedJobId other)) {
            return false;
        }

        return Objects.equals(userId, other.userId)
                && Objects.equals(jobId, other.jobId);
    }

    // ==========================================
    // HASHCODE METHOD
    // ==========================================

    @Override
    public int hashCode() {
        return Objects.hash(userId, jobId);
    }
}
