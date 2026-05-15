package com.katek.katek_website.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.katek.katek_website.dto.ServiceDTO;
import com.katek.katek_website.models.ServiceEntity;
import com.katek.katek_website.repositories.ServiceRepository;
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

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ServiceController.class)
@AutoConfigureMockMvc(addFilters = false)
public class ServiceControllerTest {

    @Autowired
    private MockMvc mvc;

    @MockBean
    private ServiceRepository repository;

    @MockBean
    private UserDetailsService userDetailsService;

    @MockBean
    private PasswordEncoder passwordEncoder;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private ObjectMapper mapper;

    @Test
    void listReturnsServices() throws Exception {
        ServiceEntity s = new ServiceEntity();
        s.setTitle("Test Service");
        when(repository.findAll()).thenReturn(List.of(s));

        mvc.perform(get("/api/services").accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Test Service"));
    }

    @Test
    void createValidService() throws Exception {
        ServiceDTO dto = new ServiceDTO();
        dto.setTitle("New Service");
        dto.setDescription("Service description");

        ServiceEntity saved = new ServiceEntity();
        saved.setTitle(dto.getTitle());
        when(repository.save(any(ServiceEntity.class))).thenReturn(saved);

        mvc.perform(post("/api/services")
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath(".title").value("New Service"));
    }
}
