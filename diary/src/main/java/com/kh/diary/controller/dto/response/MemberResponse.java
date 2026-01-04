package com.kh.diary.controller.dto.response;

import com.kh.diary.entity.Member;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

public class MemberResponse {

    @Getter
    @Builder
    public static class Detail {
        private Long memberNo;
        private String memberId;
        private String email;
        private String name;
        private LocalDateTime createdAt;

        public static Detail of(Member member) {
            return Detail.builder()
                    .memberNo(member.getMemberNo())
                    .memberId(member.getMemberId())
                    .email(member.getEmail())
                    .name(member.getName())
                    .createdAt(member.getCreatedAt())
                    .build();
        }
    }

    @Getter
    @Builder
    public static class LoginResult {
        private Long memberNo;
        private String memberId;
        private String email;
        private String name;

        public static LoginResult of(Member member) {
            return LoginResult.builder()
                    .memberNo(member.getMemberNo())
                    .memberId(member.getMemberId())
                    .email(member.getEmail())
                    .name(member.getName())
                    .build();
        }
    }
}
