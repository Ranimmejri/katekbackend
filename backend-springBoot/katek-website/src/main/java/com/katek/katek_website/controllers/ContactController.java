package com.katek.katek_website.controllers;

import com.katek.katek_website.models.ContactMessage;
import com.katek.katek_website.repositories.ContactMessageRepository;
import com.katek.katek_website.dto.ContactDTO;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ContactController {

    private final ContactMessageRepository repository;

    public ContactController(ContactMessageRepository repository) {
        this.repository = repository;
    }

    @PostMapping("/api/contact")
    public ResponseEntity<ContactMessage> submit(@Valid @RequestBody ContactDTO payload) {
        ContactMessage m = new ContactMessage();
        m.setName(payload.getName());
        m.setEmail(payload.getEmail());
        m.setSubject(payload.getSubject());
        m.setMessage(payload.getMessage());
        ContactMessage saved = repository.save(m);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/api/contact/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public List<ContactMessage> listMessages() {
        return repository.findAll();
    }

    @DeleteMapping("/api/contact/messages/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        return repository.findById(id).map(m -> {
            repository.deleteById(id);
            return ResponseEntity.noContent().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
