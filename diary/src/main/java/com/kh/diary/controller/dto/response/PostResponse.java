package com.kh.diary.controller.dto.response;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

public class PostResponse {

    @Getter
    @Builder
    public static class Simple {
        private Long diaryNo;
        private String title;
        private String date;
        private Long memberNo;
        private String imagePath;
        private LocalDateTime createdAt;

        public static Simple of(com.kh.diary.entity.Diary diary) {
            return Simple.builder()
                    .diaryNo(diary.getDiaryNo())
                    .title(diary.getTitle())
                    .date(diary.getDate())
                    .memberNo(diary.getMember().getMemberNo())
                    .imagePath(diary.getImagePath())
                    .createdAt(diary.getCreatedAt())
                    .build();
        }
    }

    @Getter
    @Builder
    public static class Detail {
        private Long diaryNo;
        private String title;
        private String content;
        private String date;
        private Long memberNo;
        private String imagePath;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public static Detail of(com.kh.diary.entity.Diary diary) {
            return Detail.builder()
                    .diaryNo(diary.getDiaryNo())
                    .title(diary.getTitle())
                    .content(diary.getContent())
                    .date(diary.getDate())
                    .memberNo(diary.getMember().getMemberNo())
                    .imagePath(diary.getImagePath())
                    .createdAt(diary.getCreatedAt())
                    .updatedAt(diary.getUpdatedAt())
                    .build();
        }
    }
}
