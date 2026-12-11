package com.eventplatform.repository;

import com.eventplatform.entity.Participant;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ParticipantRepository
        extends JpaRepository<Participant, Long> {

    boolean existsByEmailAndEventId(String email, Long eventId);

    List<Participant> findByEventId(Long eventId);

    long countByEventId(Long eventId);

    List<Participant> findByEventIdAndNameContainingIgnoreCaseOrEventIdAndEmailContainingIgnoreCase(
            Long eventId1, String name,
            Long eventId2, String email);
}
