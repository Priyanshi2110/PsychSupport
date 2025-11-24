package com.psyss.repository;

import com.psyss.model.ForumPost;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ForumRepository extends JpaRepository<ForumPost, Long> {
    List<ForumPost> findByRemovedFalseOrderByCreatedAtDesc();
}
