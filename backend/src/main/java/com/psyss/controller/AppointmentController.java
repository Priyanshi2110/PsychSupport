package com.psyss.controller;

import com.psyss.model.Appointment;
import com.psyss.service.AppointmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService service;

    public AppointmentController(AppointmentService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Appointment>> list(@AuthenticationPrincipal org.springframework.security.core.userdetails.User user) {
        String studentId = user != null ? user.getUsername() : null;
        return ResponseEntity.ok(service.listForStudent(studentId));
    }

    @PostMapping
    public ResponseEntity<?> book(@RequestBody Map<String,String> body,
                                  @AuthenticationPrincipal org.springframework.security.core.userdetails.User user) {
        String time = body.get("time");
        String studentId = user != null ? user.getUsername() : "anonymous";
        Appointment a = service.book(studentId, time != null ? time : Instant.now().toString());
        return ResponseEntity.ok(a);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancel(@PathVariable Long id) {
        service.cancel(id);
        return ResponseEntity.ok(Map.of("message","cancelled"));
    }
}
