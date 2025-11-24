package com.psyss.controller;

import com.psyss.model.ForumPost;
import com.psyss.service.ForumService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/forum")
public class ForumController {

    private final ForumService service;

    public ForumController(ForumService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<ForumPost>> list() {
        return ResponseEntity.ok(service.listVisible());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String,String> body,
                                    @AuthenticationPrincipal org.springframework.security.core.userdetails.User user) {
        String text = body.get("text");
        String author = body.getOrDefault("author", null);
        String authorId = user != null ? user.getUsername() : null;
        ForumPost p = service.create(author, text, authorId);
        return ResponseEntity.ok(p);
    }

    @PostMapping("/{id}/report")
    public ResponseEntity<?> report(@PathVariable Long id) {
        service.report(id);
        return ResponseEntity.ok(Map.of("message","reported"));
    }
}
