package com.bookswipe.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public String sayHello() {
        return "Hello! BookSwipe Backend is Working!";
    }

    @GetMapping("/welcome")
    public String welcome() {
        return "Welcome to BookSwipe!";
    }

    @GetMapping("/about")
    public String about() {
        return "BookSwipe is a book discovery application.";
    }
}