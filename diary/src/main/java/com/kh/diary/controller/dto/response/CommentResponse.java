package com.kh.diary.controller.dto.response;

import com.kh.diary.entity.Comment;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

public class CommentResponse {

    @Getter
    @Builder
    public static class Simple {
        private Long id;
        private String content;
        private Long memberNo;
        private String memberName;
        private LocalDateTime createdAt;

        public static Simple of(Comment comment) {
            return Simple.builder()
                    .id(comment.getId())
                    .content(comment.getContent())
                    .memberNo(comment.getAuthor().getMemberNo())
                    .memberName(comment.getAuthor().getName())
                    .createdAt(comment.getCreatedAt())
                    .build();
        }
    }
}




