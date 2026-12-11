package com.eventplatform.controller;

import com.eventplatform.DTO.EventRequest;
import com.eventplatform.DTO.EventResponse;
import com.eventplatform.entity.Event;
import com.eventplatform.service.EventService;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class EventController {

    @Autowired
    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createEvent(
            @Valid @RequestBody EventRequest request) {

        Event event = eventService.createEvent(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of(
                        "message", "Event created successfully"
                ));
    }

    @GetMapping
    public ResponseEntity<List<EventResponse>> getMyEvents() {

        List<EventResponse> response =
                eventService.getMyEvents()
                        .stream()
                        .map(EventResponse::new)
                        .toList();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventResponse> getEventById(
            @PathVariable Long id) {

        Event event = eventService.getEventById(id);

        return ResponseEntity.ok(new EventResponse(event));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(
            @PathVariable Long id,
            @Valid @RequestBody EventRequest request) {

        return ResponseEntity.ok(eventService.updateEvent(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.ok("Event deleted successfully");
    }

    @GetMapping("/public")
    public ResponseEntity<List<EventResponse>> getPublishedEvents() {

        List<EventResponse> response =
                eventService.getPublishedEvents()
                        .stream()
                        .map(EventResponse::new)
                        .toList();

        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}/publish")
    public ResponseEntity<String> publishEvent(@PathVariable Long id) {
        eventService.publishEvent(id);
        return ResponseEntity.ok("Event published successfully");
    }

    @PatchMapping("/{id}/unpublish")
    public ResponseEntity<String> unpublishEvent(@PathVariable Long id) {
        eventService.unpublishEvent(id);
        return ResponseEntity.ok("Event unpublished successfully");
    }

}