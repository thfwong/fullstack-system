package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController {

  @RequestMapping("/")
    public String home() {
        return "Spring Boot is working";
    }

    @GetMapping("/api/users")
    public List<String> getUsers() {
        return List.of("Tony", "Alice");
    }
}


