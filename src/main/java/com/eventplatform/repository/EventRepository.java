package com.eventplatform.repository;

import com.eventplatform.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface EventRepository
        extends JpaRepository<Event, Long> {

    List<Event> findByOrganizationId(Long organizationId);

    List<Event> findByStatus(String status);
}