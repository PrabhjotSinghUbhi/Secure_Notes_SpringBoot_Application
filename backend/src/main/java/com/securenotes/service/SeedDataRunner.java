package com.securenotes.service;

import java.time.LocalDateTime;
import java.util.Arrays;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.securenotes.model.AppUser;
import com.securenotes.model.Note;
import com.securenotes.repository.NoteRepository;
import com.securenotes.repository.UserRepository;

@Component
public class SeedDataRunner implements CommandLineRunner {

    private final UserRepository userRepository;
    private final NoteRepository noteRepository;
    private final PasswordEncoder passwordEncoder;

    public SeedDataRunner(UserRepository userRepository, NoteRepository noteRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.noteRepository = noteRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedAdminUser();
        seedDemoUserAndNotes();
    }

    private void seedAdminUser() {
        if (userRepository.existsByUsername("admin")) {
            return;
        }

        AppUser admin = new AppUser();
        admin.setUsername("admin");
        admin.setPassword(passwordEncoder.encode("adminX7p!42"));
        admin.setRoles(Arrays.asList("ROLE_USER", "ROLE_ADMIN"));
        userRepository.save(admin);
    }

    private void seedDemoUserAndNotes() {
        if (!userRepository.existsByUsername("demo")) {
            AppUser demo = new AppUser();
            demo.setUsername("demo");
            demo.setPassword(passwordEncoder.encode("demoX7p!42"));
            demo.setRoles(Arrays.asList("ROLE_USER"));
            userRepository.save(demo);
        }

        if (!noteRepository.findByOwnerUsernameOrderByUpdatedAtDesc("demo").isEmpty()) {
            return;
        }

        LocalDateTime now = LocalDateTime.now();
        Note first = new Note("Welcome note", "This is a private note stored for the demo user.", "demo", now.minusDays(1), now.minusDays(1));
        Note second = new Note("JWT reminder", "Login gives a token, and every note request sends that token back.", "demo", now, now);
        noteRepository.save(first);
        noteRepository.save(second);
    }
}
