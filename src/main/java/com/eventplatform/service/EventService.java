package com.eventplatform.service;

import com.eventplatform.DTO.EventRequest;
import com.eventplatform.entity.Event;
import com.eventplatform.entity.Organization;
import com.eventplatform.repository.EventRepository;
import com.eventplatform.repository.OrganizationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    @Autowired
    private final EventRepository eventRepository;

    @Autowired
    private final OrganizationRepository organizationRepository;

    public EventService(
            EventRepository eventRepository,
            OrganizationRepository organizationRepository) {

        this.eventRepository = eventRepository;
        this.organizationRepository = organizationRepository;
    }

    public Event createEvent(EventRequest request) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        Organization organization = organizationRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Organization not found"));

        if (!request.getEndDate().isAfter(request.getStartDate())) {
            throw new IllegalArgumentException(
                    "End date must be after start date");
        }


        Event event = new Event();

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setStartDate(request.getStartDate());
        event.setEndDate(request.getEndDate());
        event.setCapacity(request.getCapacity());
        event.setOrganization(organization);

        return eventRepository.save(event);
    }

    public List<Event> getMyEvents() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        Organization organization = organizationRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Organization not found"));

        return eventRepository.findByOrganizationId(organization.getId());
    }

    public Event getEventById(Long eventId) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        Organization organization = organizationRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Organization not found"));

        return eventRepository.findById(eventId)
                .filter(event ->
                        event.getOrganization().getId()
                                .equals(organization.getId()))
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Event not found"));
    }

    public Event updateEvent(Long eventId, EventRequest request) {

        Event event = getEventById(eventId);

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new IllegalArgumentException("End date must be after start date");
        }

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setStartDate(request.getStartDate());
        event.setEndDate(request.getEndDate());
        event.setCapacity(request.getCapacity());

        return eventRepository.save(event);
    }

    public void deleteEvent(Long eventId) {
        Event event = getEventById(eventId);
        eventRepository.delete(event);
    }

    public List<Event> getPublishedEvents(){
        return eventRepository.findByStatus("PUBLISHED");
    }

    public Event publishEvent(Long eventId) {
        Event event = getEventById(eventId);
        event.setStatus("PUBLISHED");
        return eventRepository.save(event);
    }

    public Event unpublishEvent(Long eventId) {
        Event event = getEventById(eventId);
        event.setStatus("DRAFT");
        return eventRepository.save(event);
    }
}