package com.psyss.service;

import com.psyss.model.Appointment;
import com.psyss.repository.AppointmentRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.format.DateTimeParseException;
import java.util.List;

@Service
public class AppointmentService {
    private final AppointmentRepository repo;

    public AppointmentService(AppointmentRepository repo) {
        this.repo = repo;
    }

    public Appointment book(String studentId, String timeIso) {
        Appointment a = new Appointment();
        a.setStudentId(studentId);
        try {
            a.setTime(Instant.parse(timeIso));
        } catch (DateTimeParseException ex) {
            a.setTime(Instant.now());
        }
        a.setStatus("CONFIRMED");
        return repo.save(a);
    }

    public List<Appointment> listForStudent(String studentId) {
        return repo.findByStudentIdOrderByTimeDesc(studentId);
    }

    public void cancel(Long id) {
        repo.findById(id).ifPresent(a -> {
            a.setStatus("CANCELLED");
            repo.save(a);
        });
    }
}
