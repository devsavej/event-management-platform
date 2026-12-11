package com.eventplatform.DTO;

import com.eventplatform.entity.Participant;

import java.time.LocalDateTime;

public class ParticipantResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String registrationId;
    private LocalDateTime registeredAt;

    public ParticipantResponse(Participant participant) {
        this.id = participant.getId();
        this.name = participant.getName();
        this.email = participant.getEmail();
        this.phone = participant.getPhone();
        this.registrationId = participant.getRegistrationId();
        this.registeredAt = participant.getRegisteredAt();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getRegistrationId() {
        return registrationId;
    }

    public void setRegistrationId(String registrationId) {
        this.registrationId = registrationId;
    }

    public LocalDateTime getRegisteredAt() {
        return registeredAt;
    }

    public void setRegisteredAt(LocalDateTime registeredAt) {
        this.registeredAt = registeredAt;
    }
}