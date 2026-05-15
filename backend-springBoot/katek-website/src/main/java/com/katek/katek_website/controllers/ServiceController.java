package com.katek.katek_website.controllers;

import com.katek.katek_website.models.ServiceEntity;
import com.katek.katek_website.repositories.ServiceRepository;
import com.katek.katek_website.dto.ServiceDTO;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class ServiceController {

    private final ServiceRepository serviceRepository;

    public ServiceController(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    @GetMapping
    public List<ServiceEntity> list() {
        return serviceRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceEntity> getById(@PathVariable Long id) {
        return serviceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ServiceEntity> create(@Valid @RequestBody ServiceDTO dto) {
        ServiceEntity entity = new ServiceEntity();
        entity.setTitle(dto.getTitle());
        entity.setDescription(dto.getDescription());
        entity.setIcon(dto.getIcon());
        entity.setFeatures(dto.getFeatures());
        ServiceEntity saved = serviceRepository.save(entity);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ServiceEntity> update(@PathVariable Long id, @Valid @RequestBody ServiceDTO payload) {
        return serviceRepository.findById(id).map(existing -> {
            existing.setTitle(payload.getTitle());
            existing.setDescription(payload.getDescription());
            existing.setIcon(payload.getIcon());
            existing.setFeatures(payload.getFeatures());
            existing.setUpdatedAt(java.time.LocalDateTime.now());
            serviceRepository.save(existing);
            return ResponseEntity.ok(existing);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return serviceRepository.findById(id).map(s -> {
            serviceRepository.deleteById(id);
            return ResponseEntity.noContent().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
