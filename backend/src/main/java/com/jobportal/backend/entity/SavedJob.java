
package com.jobportal.backend.entity;

import com.jobportal.backend.entity.id.SavedJobId;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Objects;

@Entity
@Table(name = "saved_jobs")
public class SavedJob {

    // ==========================================
    // COMPOSITE PRIMARY KEY
    // ==========================================

    @EmbeddedId
    private SavedJobId id = new SavedJobId();

    // ==========================================
    // USER ASSOCIATION
    // ==========================================

    @MapsId("userId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_saved_jobs_user"))
    private User user;

    // ==========================================
    // JOB ASSOCIATION
    // ==========================================

    @MapsId("jobId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false, foreignKey = @ForeignKey(name = "fk_saved_jobs_job"))
    private Job job;

    // ==========================================
    // SAVED TIMESTAMP
    // ==========================================

    @Column(name = "saved_at", nullable = false, updatable = false, secondPrecision = 6)
    private LocalDateTime savedAt;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public SavedJob() {
    }

    public SavedJob(User user, Job job) {

        this.user = Objects.requireNonNull(
                user, "User is required");

        this.job = Objects.requireNonNull(
                job, "Job is required");

        if (user.getId() == null || job.getId() == null) {
            throw new IllegalArgumentException(
                    "User and Job must have persistent IDs");
        }

        this.id = new SavedJobId(
                user.getId(),
                job.getId());
    }

    // ==========================================
    // JPA LIFECYCLE CALLBACK
    // ==========================================

    @PrePersist
    protected void onCreate() {

        if (savedAt == null) {
            savedAt = LocalDateTime.now(ZoneOffset.UTC);
        }
    }

    // ==========================================
    // GETTERS
    // ==========================================

    public SavedJobId getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public Job getJob() {
        return job;
    }

    public LocalDateTime getSavedAt() {
        return savedAt;
    }
}
