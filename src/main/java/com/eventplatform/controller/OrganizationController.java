package com.eventplatform.controller;

import com.eventplatform.DTO.OrganizationLoginRequest;
import com.eventplatform.DTO.OrganizationRequest;
import com.eventplatform.service.OrganizationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/organizations")
public class OrganizationController {

    @Autowired
    private final OrganizationService organizationService;


    public OrganizationController(
            OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerOrganization(
            @Valid @RequestBody OrganizationRequest request) {

        Long organizationId =
                organizationService.registerOrganization(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of(
                        "message", "Organization registered successfully",
                        "organizationId", organizationId
                ));
    }


    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginOrganization(
            @Valid @RequestBody OrganizationLoginRequest request) {

        String token = organizationService.loginOrganization(request);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Login successful",
                        "token", token
                )
        );
    }
}