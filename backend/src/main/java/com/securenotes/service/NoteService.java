package com.securenotes.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.Objects;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.securenotes.dto.NoteRequest;
import com.securenotes.dto.NoteResponse;
import com.securenotes.model.Note;
import com.securenotes.repository.NoteRepository;

@Service
@SuppressWarnings("null")
public class NoteService {

    private final NoteRepository noteRepository;

    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    public List<NoteResponse> listNotes(String username, String search) {
        String trimmedSearch = search == null ? "" : search.trim().toLowerCase(Locale.ROOT);
        return noteRepository.findByOwnerUsernameOrderByUpdatedAtDesc(username).stream()
                .filter(note -> matchesSearch(note, trimmedSearch))
                .map(this::toResponse)
                .toList();
    }

    public NoteResponse getNote(String username, String id) {
        return toResponse(findOwnedNote(Objects.requireNonNull(username), Objects.requireNonNull(id)));
    }

    public NoteResponse createNote(String username, NoteRequest request) {
        LocalDateTime now = LocalDateTime.now();
        Note note = new Note();
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setOwnerUsername(username);
        note.setCreatedAt(now);
        note.setUpdatedAt(now);
        return toResponse(noteRepository.save(note));
    }

    public NoteResponse updateNote(String username, String id, NoteRequest request) {
        Note note = findOwnedNote(Objects.requireNonNull(username), Objects.requireNonNull(id));
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setUpdatedAt(LocalDateTime.now());
        return toResponse(noteRepository.save(note));
    }

    public void deleteNote(String username, String id) {
        findOwnedNote(Objects.requireNonNull(username), Objects.requireNonNull(id));
        noteRepository.deleteById(Objects.requireNonNull(id));
    }

    public List<NoteResponse> listAllNotes() {
        return noteRepository.findAllByOrderByUpdatedAtDesc().stream()
                .map(this::toResponse)
                .toList();
    }

    private Note findOwnedNote(String username, String id) {
        return noteRepository.findByIdAndOwnerUsername(Objects.requireNonNull(id), Objects.requireNonNull(username))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Note not found"));
    }

    private boolean matchesSearch(Note note, String search) {
        if (search.isBlank()) {
            return true;
        }
        return containsIgnoreCase(note.getTitle(), search) || containsIgnoreCase(note.getContent(), search);
    }

    private boolean containsIgnoreCase(String value, String search) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(search);
    }

    private NoteResponse toResponse(Note note) {
        return new NoteResponse(
                note.getId(),
                note.getTitle(),
                note.getContent(),
                note.getOwnerUsername(),
                note.getCreatedAt(),
                note.getUpdatedAt());
    }
}
