package com.securenotes.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.securenotes.dto.NoteResponse;
import com.securenotes.service.NoteService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final NoteService noteService;

    public AdminController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping("/notes")
    public List<NoteResponse> listAllNotes() {
        return noteService.listAllNotes();
    }
}
