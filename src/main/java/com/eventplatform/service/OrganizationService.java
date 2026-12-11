package com.eventplatform.service;


import com.eventplatform.DTO.OrganizationLoginRequest;
import com.eventplatform.DTO.OrganizationRequest;
import com.eventplatform.entity.Organization;
import com.eventplatform.repository.OrganizationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class OrganizationService {

    @Autowired
    private final OrganizationRepository organizationRepository;

    @Autowired
    private final JwtService jwtService;



    @Autowired
    private final PasswordEncoder passwordEncoder;

    public OrganizationService(
            OrganizationRepository organizationRepository, JwtService jwtService,
            PasswordEncoder passwordEncoder) {

        this.organizationRepository = organizationRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    public Long registerOrganization(OrganizationRequest request) {

        if (organizationRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException(
                    "Email already registered"
            );
        }

        Organization organization = new Organization();

        organization.setOrganizationName(request.getOrganizationName());
        organization.setEmail(request.getEmail().trim().toLowerCase());
        organization.setPhone(request.getPhone());

        organization.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        organization.setLogoUrl(request.getLogoUrl());
        organization.setDescription(request.getDescription());

        Organization savedOrganization =
                organizationRepository.save(organization);

        return savedOrganization.getId();
    }

    public String loginOrganization(OrganizationLoginRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        Organization organization = organizationRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid email or password"));

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                organization.getPassword()
        );

        if (!passwordMatches) {
            throw new IllegalArgumentException(
                    "Invalid email or password");
        }

        return jwtService.generateToken(organization.getEmail());
    }
}