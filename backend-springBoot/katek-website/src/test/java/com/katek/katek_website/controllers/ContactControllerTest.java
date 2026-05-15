package com.katek.katek_website.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.katek.katek_website.dto.ContactDTO;
import com.katek.katek_website.models.ContactMessage;
import com.katek.katek_website.repositories.ContactMessageRepository;
import com.katek.katek_website.security.JwtTokenProvider;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ContactController.class)
@AutoConfigureMockMvc(addFilters = false)
public class ContactControllerTest {

    @Autowired
    private MockMvc mvc;

    @MockBean
    private ContactMessageRepository repository;

    @MockBean
    private UserDetailsService userDetailsService;

    @MockBean
    private PasswordEncoder passwordEncoder;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private ObjectMapper mapper;

    @Test
    void submitContactReturnsSaved() throws Exception {
        ContactDTO dto = new ContactDTO();
        dto.setName("Alice");
        dto.setEmail("alice@example.com");
        dto.setMessage("Hello");

        ContactMessage saved = new ContactMessage();
        saved.setName(dto.getName());
        saved.setEmail(dto.getEmail());
        saved.setMessage(dto.getMessage());

        when(repository.save(any(ContactMessage.class))).thenReturn(saved);

        mvc.perform(post("/api/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath(".name").value("Alice"));
    }
}
