package com.digitalbanking.compte.web;

import com.digitalbanking.compte.entities.AppUser;
import com.digitalbanking.compte.repositories.AppUserRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class AppUserRestController {
    private AppUserRepository appUserRepository;

    @PostMapping("/register")
    public AppUser register(@RequestBody AppUser user) {
        // In a real app, we would hash the password here
        return appUserRepository.save(user);
    }

    @PostMapping("/login")
    public AppUser login(@RequestBody AppUser loginRequest) {
        AppUser user = appUserRepository.findByUsername(loginRequest.getUsername());
        if (user != null && user.getPassword().equals(loginRequest.getPassword())) {
            return user;
        }
        throw new RuntimeException("Invalid credentials");
    }
}
