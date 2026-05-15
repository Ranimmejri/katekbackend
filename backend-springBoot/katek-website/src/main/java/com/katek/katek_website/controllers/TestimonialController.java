package com.katek.katek_website.controllers;

import com.katek.katek_website.models.Testimonial;
import com.katek.katek_website.repositories.TestimonialRepository;
import com.katek.katek_website.dto.TestimonialDTO;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/testimonials")
public class TestimonialController {

    private final TestimonialRepository repository;

    public TestimonialController(TestimonialRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Testimonial> list() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Testimonial> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Testimonial> create(@Valid @RequestBody TestimonialDTO dto) {
        Testimonial entity = new Testimonial();
        entity.setAuthorName(dto.getAuthorName());
        entity.setAuthorTitle(dto.getAuthorTitle());
        entity.setContent(dto.getContent());
        entity.setRating(dto.getRating());
        Testimonial saved = repository.save(entity);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Testimonial> update(@PathVariable Long id, @Valid @RequestBody TestimonialDTO payload) {
        return repository.findById(id).map(existing -> {
            existing.setAuthorName(payload.getAuthorName());
            existing.setAuthorTitle(payload.getAuthorTitle());
            existing.setContent(payload.getContent());
            existing.setRating(payload.getRating());
            repository.save(existing);
            return ResponseEntity.ok(existing);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return repository.findById(id).map(t -> {
            repository.deleteById(id);
            return ResponseEntity.noContent().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
