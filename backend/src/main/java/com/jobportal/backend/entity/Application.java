
package com.jobportal.backend.entity;

import com.jobportal.backend.entity.enums.ApplicationStatus;

import jakarta.persistence.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Entity
@Table(name = "applications", uniqueConstraints = {
        @UniqueConstraint(name = "uk_applications_user_job", columnNames = { "user_id", "job_id" })
})
public class Application {

    // ==========================================
    // PRIMARY KEY
    // ==========================================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ==========================================
    // CANDIDATE ASSOCIATION
    // ==========================================

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_applications_user"))
    private User user;

    // ==========================================
    // JOB ASSOCIATION
    // ==========================================

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false, foreignKey = @ForeignKey(name = "fk_applications_job"))
    private Job job;

    // ==========================================
    // APPLICATION DOCUMENTS
    // ==========================================

    @Column(name = "resume_key", nullable = false, length = 500)
    private String resumeKey;

    @Column(name = "cover_letter", columnDefinition = "TEXT")
    private String coverLetter;

    // ==========================================
    // APPLICATION STATUS
    // ==========================================

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(name = "status", nullable = false, length = 30)
    private ApplicationStatus status = ApplicationStatus.APPLIED;

    // ==========================================
    // APPLICATION TIMESTAMPS
    // ==========================================

    @Column(name = "applied_at", nullable = false, updatable = false, secondPrecision = 6)
    private LocalDateTime appliedAt;

    @Column(name = "reviewed_at", secondPrecision = 6)
    private LocalDateTime reviewedAt;

    @Column(name = "updated_at", nullable = false, secondPrecision = 6)
    private LocalDateTime updatedAt;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public Application() {
    }

    public Application(
            User user,
            Job job,
            String resumeKey) {
        this(user, job, resumeKey, null);
    }

    public Application(
            User user,
            Job job,
            String resumeKey,
            String coverLetter) {
        this.user = user;
        this.job = job;
        this.resumeKey = resumeKey;
        this.coverLetter = coverLetter;
    }

    // ==========================================
    // JPA LIFECYCLE CALLBACKS
    // ==========================================

    @PrePersist
    protected void onCreate() {

        LocalDateTime now = LocalDateTime.now(ZoneOffset.UTC);

        if (appliedAt == null) {
            appliedAt = now;
        }

        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now(ZoneOffset.UTC);
    }

    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public Job getJob() {
        return job;
    }

    public String getResumeKey() {
        return resumeKey;
    }

    public void setResumeKey(String resumeKey) {
        this.resumeKey = resumeKey;
    }

    public String getCoverLetter() {
        return coverLetter;
    }

    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public LocalDateTime getReviewedAt() {
        return reviewedAt;
    }

    public void setReviewedAt(LocalDateTime reviewedAt) {
        this.reviewedAt = reviewedAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
