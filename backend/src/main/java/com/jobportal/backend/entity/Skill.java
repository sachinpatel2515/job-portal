
package com.jobportal.backend.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Entity
@Table(name = "skills")
public class Skill {

    // ==========================================
    // PRIMARY KEY
    // ==========================================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ==========================================
    // SKILL INFORMATION
    // ==========================================

    @Column(name = "name", nullable = false, unique = true, length = 100)
    private String name;

    @Column(name = "slug", nullable = false, unique = true, length = 120)
    private String slug;

    // ==========================================
    // TIMESTAMP
    // ==========================================

    @Column(name = "created_at", nullable = false, updatable = false, secondPrecision = 6)
    private LocalDateTime createdAt;

    // ==========================================
    // CONSTRUCTORS
    // ==========================================

    public Skill() {
    }

    public Skill(String name, String slug) {
        this.name = name;
        this.slug = slug;
    }

    // ==========================================
    // JPA LIFECYCLE CALLBACK
    // ==========================================

    @PrePersist
    protected void onCreate() {

        if (createdAt == null) {
            createdAt = LocalDateTime.now(ZoneOffset.UTC);
        }
    }

    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
