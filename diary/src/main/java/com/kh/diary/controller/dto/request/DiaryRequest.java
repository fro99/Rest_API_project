package com.kh.diary.controller.dto.request;

import com.kh.diary.entity.Diary;
import com.kh.diary.entity.Member;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

public class DiaryRequest {

    @Getter
    @Setter
    public static class Create {

        @NotBlank
        @Size(max = 200)
        private String title;

        @NotBlank
        private String content;

        @NotBlank
        @Size(max = 10)
        private String date; // '2025-12-08' 형식

        @NotNull
        private Long memberNo;

        // ✅ 업로드 경로 저장용
        private String imagePath; // 예: "/uploads/xxx.jpg"

        public Diary toEntity(Member member) {
            return Diary.builder()
                    .title(title)
                    .content(content)
                    .date(date)
                    .member(member)
                    .imagePath(imagePath)
                    .build();
        }
    }

    @Getter
    @Setter
    public static class Update {

        @NotBlank
        @Size(max = 200)
        private String title;

        @NotBlank
        private String content;

        @NotBlank
        @Size(max = 10)
        private String date;

        // ✅ 추가
        private String imagePath;
    }

    @Getter
    @Setter
    public static class Patch {

        @Size(max = 200)
        private String title;

        private String content;

        @Size(max = 10)
        private String date;

        // ✅ 추가
        private String imagePath;
    }
}
