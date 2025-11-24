package com.psyss.controller;

import com.psyss.model.ResourceItem;
import com.psyss.repository.ResourceRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    private final ResourceRepository repo;

    public ResourceController(ResourceRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public ResponseEntity<List<ResourceItem>> list() {
        return ResponseEntity.ok(repo.findAll());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody ResourceItem item) {
        return ResponseEntity.ok(repo.save(item));
    }
}
