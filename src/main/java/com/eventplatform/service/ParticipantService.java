package com.eventplatform.service;

import com.eventplatform.DTO.ParticipantRequest;
import com.eventplatform.entity.Event;
import com.eventplatform.entity.Participant;
import com.eventplatform.repository.EventRepository;
import com.eventplatform.repository.ParticipantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ParticipantService {

    @Autowired
    private final ParticipantRepository participantRepository;

    @Autowired
    private final EventRepository eventRepository;

    public ParticipantService(
            ParticipantRepository participantRepository,
            EventRepository eventRepository) {
        this.participantRepository = participantRepository;
        this.eventRepository = eventRepository;
    }

    public Participant registerParticipant(
            Long eventId, ParticipantRequest request) {

        Event event = eventRepository.findById(eventId)
                .filter(e -> "PUBLISHED".equals(e.getStatus()))
                .orElseThrow(() ->
                        new IllegalArgumentException("Published event not found"));

        if (participantRepository.existsByEmailAndEventId(
                request.getEmail(), eventId)) {
            throw new IllegalArgumentException(
                    "You are already registered for this event");
        }
        long registeredCount =
                participantRepository.countByEventId(eventId);

        if (registeredCount >= event.getCapacity()) {
            throw new IllegalArgumentException("Event is fully booked");
        }

        Participant participant = new Participant();
        participant.setName(request.getName());
        participant.setEmail(request.getEmail());
        participant.setPhone(request.getPhone());
        participant.setRegistrationId(
                java.util.UUID.randomUUID().toString());
        participant.setEvent(event);

        return participantRepository.save(participant);
    }

    public List<Participant> getParticipantsByEvent(Long eventId) {

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Event not found"));

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        if (!event.getOrganization().getEmail().equals(email)) {
            throw new IllegalArgumentException("Unauthorized access");
        }

        return participantRepository.findByEventId(eventId);
    }

    public List<Participant> searchParticipants(
            Long eventId, String keyword) {

        getParticipantsByEvent(eventId);

        return participantRepository
                .findByEventIdAndNameContainingIgnoreCaseOrEventIdAndEmailContainingIgnoreCase(
                        eventId, keyword, eventId, keyword);
    }
}