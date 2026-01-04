package com.kh.diary.controller.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

public class CommentRequest {

    @Getter
    @Setter
    public static class Create {

        @NotBlank
        @Size(max = 1000)
        private String content;

        @NotNull
        private Long memberNo;
    }
}




