
package com.jobportal.backend.entity;

import com.jobportal.backend.entity.id.JobSkillId;

import jakarta.persistence.*;

import java.util.Objects;

@Entity
@Table(name = "job_skills")
public class JobSkill {

    // ==========================================
    // COMPOSITE PRIMARY KEY
    // ==========================================

    @EmbeddedId
    private JobSkillId id = new JobSkillId();

    // ==========================================
    // JOB ASSOCIATION
    // ==========================================

    @MapsId("jobId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "job_id",
            nullable = false,
            foreignKey = @ForeignKey(
                    name = "fk_job_skills_job"
            )
    )
    private Job job;

    // ==========================================
    // SKILL ASSOCIATION
    // ==========================================

    @MapsId("skillId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "skill_id",
            nullable = false,
            foreignKey = @ForeignKey(
                    name = "fk_job_skills_skill"
            )
    )
    private Skill skill;

    // ==========================================
    // SKILL REQUIREMENT
    // ==========================================

    @Column(name = "required", nullable = false)
    private boolean required = true;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public JobSkill() {
    }

    public JobSkill(Job job, Skill skill) {
        this(job, skill, true);
    }

    public JobSkill(
            Job job,
            Skill skill,
            boolean required
    ) {
        this.job = Objects.requireNonNull(job, "Job is required");

        this.skill = Objects.requireNonNull(skill, "Skill is required");

        if (job.getId() == null || skill.getId() == null) {
            throw new IllegalArgumentException(
                    "Job and Skill must have persistent IDs"
            );
        }

        this.id = new JobSkillId(
                job.getId(),
                skill.getId()
        );

        this.required = required;
    }

    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public JobSkillId getId() {
        return id;
    }

    public Job getJob() {
        return job;
    }

    public Skill getSkill() {
        return skill;
    }

    public boolean isRequired() {
        return required;
    }

    public void setRequired(boolean required) {
        this.required = required;
    }
}
