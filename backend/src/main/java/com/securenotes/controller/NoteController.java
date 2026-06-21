package com.securenotes.controller;

import java.security.Principal;
import java.util.List;
import java.util.Objects;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.securenotes.dto.NoteRequest;
import com.securenotes.dto.NoteResponse;
import com.securenotes.service.NoteService;

@RestController
@RequestMapping("/api/notes")
@SuppressWarnings("null")
public class NoteController {

    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping
    public List<NoteResponse> listNotes(Principal principal, @RequestParam(required = false) String search) {
        return noteService.listNotes(principal.getName(), search);
    }

    @GetMapping("/{id}")
    public NoteResponse getNote(Principal principal, @PathVariable String id) {
        return noteService.getNote(principal.getName(), id);
    }

    @PostMapping
    public NoteResponse createNote(Principal principal, @Valid @RequestBody NoteRequest request) {
        return noteService.createNote(principal.getName(), request);
    }

    @PutMapping("/{id}")
    public NoteResponse updateNote(Principal principal, @PathVariable String id, @Valid @RequestBody NoteRequest request) {
        return noteService.updateNote(principal.getName(), id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteNote(Principal principal, @PathVariable String id) {
        noteService.deleteNote(Objects.requireNonNull(principal.getName()), Objects.requireNonNull(id));
    }
}
