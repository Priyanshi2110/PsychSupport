package com.psyss.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;

@Entity
@Table(name = "forum_posts")
@Data
public class ForumPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String author;
    private String authorId;
    @Column(columnDefinition = "TEXT")
    private String text;
    private Integer flags = 0;
    private Boolean removed = false;
    private Instant createdAt = Instant.now();
}
