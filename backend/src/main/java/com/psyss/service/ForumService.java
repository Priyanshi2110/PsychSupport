package com.psyss.service;

import com.psyss.model.ForumPost;
import com.psyss.repository.ForumRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ForumService {

    private final ForumRepository repo;

    public ForumService(ForumRepository repo) {
        this.repo = repo;
    }

    public List<ForumPost> listVisible() {
        return repo.findByRemovedFalseOrderByCreatedAtDesc();
    }

    public ForumPost create(String author, String text, String authorId) {
        ForumPost p = new ForumPost();
        p.setAuthor(author);
        p.setText(text);
        p.setAuthorId(authorId);
        return repo.save(p);
    }

    public Optional<ForumPost> findById(Long id) {
        return repo.findById(id);
    }

    public void report(Long id) {
        repo.findById(id).ifPresent(p -> {
            p.setFlags((p.getFlags() == null ? 0 : p.getFlags()) + 1);
            repo.save(p);
        });
    }

    public void remove(Long id) {
        repo.findById(id).ifPresent(p -> {
            p.setRemoved(true);
            repo.save(p);
        });
    }
}
