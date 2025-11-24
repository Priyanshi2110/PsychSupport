package com.psyss.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;

@Entity
@Table(name = "appointments")
@Data
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String studentId;
    private String counselor;
    private Instant time;
    private String status = "REQUESTED";
    private Instant createdAt = Instant.now();
}
