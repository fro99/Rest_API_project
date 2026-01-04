package com.kh.diary.controller.dto.request;

import com.kh.diary.entity.Member;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

public class MemberRequest {

    @Getter
    @Setter
    public static class Signup {

        @NotBlank
        @Size(min = 4, max = 200)
        private String memberId;

        @NotBlank
        @Size(max = 200)
        private String email;

        @NotBlank
        @Size(min = 4, max = 200)
        private String password;

        @NotBlank
        @Size(max = 100)
        private String name;

        /** DTO → Entity (Builder 사용) */
        public Member toEntity() {
            return Member.builder()
                    .memberId(memberId)
                    .email(email)
                    .password(password)
                    .name(name)
                    .build();
        }
    }

    @Getter
    @Setter
    public static class Login {

        @NotBlank
        private String memberId;

        @NotBlank
        private String password;
    }

    @Getter
    @Setter
    public static class Update {
        @Size(max = 100)
        private String name;

        @Size(min = 4, max = 200)
        private String password;
    }
}