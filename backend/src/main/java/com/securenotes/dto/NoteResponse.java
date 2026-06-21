package com.securenotes.dto;

import java.time.LocalDateTime;

public class NoteResponse {

        private String id;
        private String title;
        private String content;
        private String ownerUsername;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public NoteResponse() {
        }

        public NoteResponse(String id, String title, String content, String ownerUsername, LocalDateTime createdAt,
                        LocalDateTime updatedAt) {
                this.id = id;
                this.title = title;
                this.content = content;
                this.ownerUsername = ownerUsername;
                this.createdAt = createdAt;
                this.updatedAt = updatedAt;
        }

        public String getId() {
                return id;
        }

        public void setId(String id) {
                this.id = id;
        }

        public String getTitle() {
                return title;
        }

        public void setTitle(String title) {
                this.title = title;
        }

        public String getContent() {
                return content;
        }

        public void setContent(String content) {
                this.content = content;
        }

        public String getOwnerUsername() {
                return ownerUsername;
        }

        public void setOwnerUsername(String ownerUsername) {
                this.ownerUsername = ownerUsername;
        }

        public LocalDateTime getCreatedAt() {
                return createdAt;
        }

        public void setCreatedAt(LocalDateTime createdAt) {
                this.createdAt = createdAt;
        }

        public LocalDateTime getUpdatedAt() {
                return updatedAt;
        }

        public void setUpdatedAt(LocalDateTime updatedAt) {
                this.updatedAt = updatedAt;
        }
}
