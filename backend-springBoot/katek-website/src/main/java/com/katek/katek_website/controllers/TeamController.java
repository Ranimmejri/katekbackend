package com.katek.katek_website.controllers;

import com.katek.katek_website.models.TeamMember;
import com.katek.katek_website.repositories.TeamMemberRepository;
import com.katek.katek_website.dto.TeamMemberDTO;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/team")
public class TeamController {

    private final TeamMemberRepository repository;

    public TeamController(TeamMemberRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<TeamMember> list() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamMember> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TeamMember> create(@Valid @RequestBody TeamMemberDTO dto) {
        TeamMember entity = new TeamMember();
        entity.setName(dto.getName());
        entity.setRole(dto.getRole());
        entity.setBio(dto.getBio());
        entity.setImageUrl(dto.getImageUrl());
        entity.setSocialLinks(dto.getSocialLinks());
        TeamMember saved = repository.save(entity);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TeamMember> update(@PathVariable Long id, @Valid @RequestBody TeamMemberDTO payload) {
        return repository.findById(id).map(existing -> {
            existing.setName(payload.getName());
            existing.setRole(payload.getRole());
            existing.setBio(payload.getBio());
            existing.setImageUrl(payload.getImageUrl());
            existing.setSocialLinks(payload.getSocialLinks());
            repository.save(existing);
            return ResponseEntity.ok(existing);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return repository.findById(id).map(m -> {
            repository.deleteById(id);
            return ResponseEntity.noContent().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
