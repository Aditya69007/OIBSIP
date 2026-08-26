package com.aditya.digitallibrary.config;

import com.aditya.digitallibrary.entity.Role;
import com.aditya.digitallibrary.entity.User;
import com.aditya.digitallibrary.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeData(UserRepository userRepository) {
        return args -> {

            if (!userRepository.existsByEmail("admin@library.com")) {
                User admin = User.builder()
                        .name("Library Admin")
                        .email("admin@library.com")
                        .password("admin123")
                        .role(Role.ADMIN)
                        .build();

                userRepository.save(admin);
            }

            if (!userRepository.existsByEmail("user@library.com")) {
                User user = User.builder()
                        .name("Demo User")
                        .email("user@library.com")
                        .password("user123")
                        .role(Role.USER)
                        .build();

                userRepository.save(user);
            }
        };
    }
}