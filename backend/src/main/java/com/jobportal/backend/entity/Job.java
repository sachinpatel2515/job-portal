
package com.jobportal.backend.entity;

import com.jobportal.backend.entity.enums.JobType;
import com.jobportal.backend.entity.enums.WorkMode;
import com.jobportal.backend.entity.enums.SalaryPeriod;
import com.jobportal.backend.entity.enums.JobStatus;

import jakarta.persistence.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "jobs")
public class Job {

    // ==========================================
    // PRIMARY KEY
    // ==========================================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ==========================================
    // ENTITY ASSOCIATIONS
    // ==========================================

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "company_id", nullable = false, foreignKey = @ForeignKey(name = "fk_jobs_company"))
    private Company company;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "category_id", nullable = false, foreignKey = @ForeignKey(name = "fk_jobs_category"))
    private Category category;

    // ==========================================
    // BASIC JOB INFORMATION
    // ==========================================

    @Column(name = "title", nullable = false, length = 150)
    private String title;

    @Column(name = "location", nullable = false, length = 150)
    private String location;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(name = "job_type", nullable = false, length = 30)
    private JobType jobType;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(name = "work_mode", nullable = false, length = 20)
    private WorkMode workMode;

    // ==========================================
    // SALARY INFORMATION
    // ==========================================

    @Column(name = "salary_min", precision = 12, scale = 2)
    private BigDecimal salaryMin;

    @Column(name = "salary_max", precision = 12, scale = 2)
    private BigDecimal salaryMax;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(name = "salary_period", length = 15)
    private SalaryPeriod salaryPeriod;

    @JdbcTypeCode(SqlTypes.CHAR)
    @Column(name = "currency", nullable = false, length = 3)
    private String currency = "INR";

    // ==========================================
    // EXPERIENCE REQUIREMENTS
    // ==========================================

    @Column(name = "experience_min")
    private Short experienceMin;

    @Column(name = "experience_max")
    private Short experienceMax;

    // ==========================================
    // JOB DESCRIPTION
    // ==========================================

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    // ==========================================
    // JSON COLUMN MAPPINGS
    // ==========================================

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "responsibilities", columnDefinition = "JSON")
    private List<String> responsibilities = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "qualifications", columnDefinition = "JSON")
    private List<String> qualifications = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "benefits", columnDefinition = "JSON")
    private List<String> benefits = new ArrayList<>();

    // ==========================================
    // ADDITIONAL JOB INFORMATION
    // ==========================================

    @Column(name = "education", length = 255)
    private String education;

    @Column(name = "department", length = 100)
    private String department;

    @Column(name = "openings", nullable = false)
    private int openings = 1;

    // ==========================================
    // JOB VISIBILITY AND STATUS
    // ==========================================

    @Column(name = "featured", nullable = false)
    private boolean featured = false;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(name = "status", nullable = false, length = 20)
    private JobStatus status = JobStatus.DRAFT;

    // ==========================================
    // PUBLICATION TIMESTAMPS
    // ==========================================

    @Column(name = "posted_at", secondPrecision = 6)
    private LocalDateTime postedAt;

    @Column(name = "expires_at", secondPrecision = 6)
    private LocalDateTime expiresAt;

    // ==========================================
    // AUDIT TIMESTAMPS
    // ==========================================

    @Column(name = "created_at", nullable = false, updatable = false, secondPrecision = 6)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false, secondPrecision = 6)
    private LocalDateTime updatedAt;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public Job() {
    }

    public Job(
            Company company,
            Category category,
            String title,
            String location,
            JobType jobType,
            WorkMode workMode,
            String description) {
        this.company = company;
        this.category = category;
        this.title = title;
        this.location = location;
        this.jobType = jobType;
        this.workMode = workMode;
        this.description = description;
    }

    // ==========================================
    // JPA LIFECYCLE CALLBACKS
    // ==========================================

    @PrePersist
    protected void onCreate() {

        LocalDateTime now = LocalDateTime.now(ZoneOffset.UTC);

        if (createdAt == null) {
            createdAt = now;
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

    public Company getCompany() {
        return company;
    }

    public void setCompany(Company company) {
        this.company = company;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public JobType getJobType() {
        return jobType;
    }

    public void setJobType(JobType jobType) {
        this.jobType = jobType;
    }

    public WorkMode getWorkMode() {
        return workMode;
    }

    public void setWorkMode(WorkMode workMode) {
        this.workMode = workMode;
    }

    public BigDecimal getSalaryMin() {
        return salaryMin;
    }

    public void setSalaryMin(BigDecimal salaryMin) {
        this.salaryMin = salaryMin;
    }

    public BigDecimal getSalaryMax() {
        return salaryMax;
    }

    public void setSalaryMax(BigDecimal salaryMax) {
        this.salaryMax = salaryMax;
    }

    public SalaryPeriod getSalaryPeriod() {
        return salaryPeriod;
    }

    public void setSalaryPeriod(SalaryPeriod salaryPeriod) {
        this.salaryPeriod = salaryPeriod;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public Short getExperienceMin() {
        return experienceMin;
    }

    public void setExperienceMin(Short experienceMin) {
        this.experienceMin = experienceMin;
    }

    public Short getExperienceMax() {
        return experienceMax;
    }

    public void setExperienceMax(Short experienceMax) {
        this.experienceMax = experienceMax;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<String> getResponsibilities() {
        return responsibilities;
    }

    public void setResponsibilities(List<String> responsibilities) {
        this.responsibilities = responsibilities == null
                ? new ArrayList<>()
                : new ArrayList<>(responsibilities);
    }

    public List<String> getQualifications() {
        return qualifications;
    }

    public void setQualifications(List<String> qualifications) {
        this.qualifications = qualifications == null
                ? new ArrayList<>()
                : new ArrayList<>(qualifications);
    }

    public List<String> getBenefits() {
        return benefits;
    }

    public void setBenefits(List<String> benefits) {
        this.benefits = benefits == null
                ? new ArrayList<>()
                : new ArrayList<>(benefits);
    }

    public String getEducation() {
        return education;
    }

    public void setEducation(String education) {
        this.education = education;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public int getOpenings() {
        return openings;
    }

    public void setOpenings(int openings) {
        this.openings = openings;
    }

    public boolean isFeatured() {
        return featured;
    }

    public void setFeatured(boolean featured) {
        this.featured = featured;
    }

    public JobStatus getStatus() {
        return status;
    }

    public void setStatus(JobStatus status) {
        this.status = status;
    }

    public LocalDateTime getPostedAt() {
        return postedAt;
    }

    public void setPostedAt(LocalDateTime postedAt) {
        this.postedAt = postedAt;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
