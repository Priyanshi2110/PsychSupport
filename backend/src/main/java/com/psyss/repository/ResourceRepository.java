package com.psyss.repository;

import com.psyss.model.ResourceItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResourceRepository extends JpaRepository<ResourceItem, Long> {
}
