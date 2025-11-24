package com.psyss.controller;

import com.psyss.repository.AppointmentRepository;
import com.psyss.repository.ForumRepository;
import com.psyss.repository.ResourceRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ForumRepository forumRepo;
    private final AppointmentRepository apptRepo;
    private final ResourceRepository resourceRepo;

    public AdminController(ForumRepository forumRepo, AppointmentRepository apptRepo, ResourceRepository resourceRepo) {
        this.forumRepo = forumRepo;
        this.apptRepo = apptRepo;
        this.resourceRepo = resourceRepo;
    }

    @GetMapping("/usage")
    public ResponseEntity<?> usage() {
        Map<String, Object> metrics = new HashMap<>();
        metrics.put("activeUsers", 12);
        metrics.put("screeningsPerWeek", 24);
        metrics.put("appointments", apptRepo.count());
        metrics.put("chatsPerDay", 30);
        metrics.put("phqDistribution", List.of(
                Map.of("range","0-4","count",5),
                Map.of("range","5-9","count",8),
                Map.of("range","10-14","count",3),
                Map.of("range","15-19","count",1)
        ));
        metrics.put("recentAppointments", apptRepo.findAll().stream().limit(10).map(a -> Map.of(
                "id", a.getId(),
                "time", a.getTime(),
                "student", a.getStudentId(),
                "counselor", a.getCounselor(),
                "status", a.getStatus()
        )).collect(Collectors.toList()));
        return ResponseEntity.ok(Map.of("metrics", metrics));
    }

    @GetMapping("/flagged-posts")
    public ResponseEntity<?> flagged() {
        var posts = forumRepo.findAll().stream()
                .filter(p -> (p.getFlags()!=null && p.getFlags() > 0) && !p.getRemoved())
                .map(p -> Map.of(
                        "id", p.getId(),
                        "author", p.getAuthor(),
                        "text", p.getText(),
                        "flags", p.getFlags(),
                        "createdAt", p.getCreatedAt()
                )).collect(Collectors.toList());
        return ResponseEntity.ok(posts);
    }

    @PostMapping("/resolve-post/{id}")
    public ResponseEntity<?> resolve(@PathVariable Long id, @RequestBody Map<String,String> body) {
        String action = body.get("action");
        if ("remove".equalsIgnoreCase(action)) {
            forumRepo.findById(id).ifPresent(p -> { p.setRemoved(true); forumRepo.save(p); });
        } else {
            forumRepo.findById(id).ifPresent(p -> { p.setFlags(0); forumRepo.save(p); });
        }
        return ResponseEntity.ok(Map.of("message","ok"));
    }
}
