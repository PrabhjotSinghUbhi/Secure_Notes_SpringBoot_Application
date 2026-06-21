package com.securenotes.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.securenotes.model.Note;

public interface NoteRepository extends MongoRepository<Note, String> {

    List<Note> findByOwnerUsernameOrderByUpdatedAtDesc(String ownerUsername);

    Optional<Note> findByIdAndOwnerUsername(String id, String ownerUsername);

    List<Note> findAllByOrderByUpdatedAtDesc();
}
