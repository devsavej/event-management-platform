package com.eventplatform.controller;

import com.eventplatform.DTO.ParticipantRequest;
import com.eventplatform.DTO.ParticipantResponse;
import com.eventplatform.entity.Participant;
import com.eventplatform.service.ParticipantService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public/events")
public class ParticipantController {

    @Autowired
    private final ParticipantService participantService;

    public ParticipantController(ParticipantService participantService) {
        this.participantService = participantService;
    }

    @PostMapping("/{eventId}/register")
    public ResponseEntity<?> registerParticipant(
            @PathVariable Long eventId,
            @Valid @RequestBody ParticipantRequest request) {

        Participant participant =
                participantService.registerParticipant(eventId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                        "message", "Registration successful",
                        "registrationId", participant.getRegistrationId()
                )
        );
    }


    @GetMapping("/{eventId}/participants/search")
    public ResponseEntity<List<Participant>> searchParticipants(
            @PathVariable Long eventId,
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                participantService.searchParticipants(eventId, keyword)
        );
    }

    @GetMapping("/{eventId}/participants")
    public ResponseEntity<List<ParticipantResponse>> getParticipants(
            @PathVariable Long eventId) {

        List<ParticipantResponse> response =
                participantService.getParticipantsByEvent(eventId)
                        .stream()
                        .map(ParticipantResponse::new)
                        .toList();

        return ResponseEntity.ok(response);
    }
}