package com.kh.diary.controller;

import com.kh.diary.controller.dto.request.MemberRequest;
import com.kh.diary.controller.dto.response.MemberResponse;
import com.kh.diary.entity.Member;
import com.kh.diary.service.MemberService;
import com.kh.diary.service.DiaryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/members")
public class MemberController {

    private final MemberService memberService;
    private final DiaryService diaryService;

    @PostMapping
    public ResponseEntity<MemberResponse.Detail> signup(@Valid @RequestBody MemberRequest.Signup request) {
        Member saved = memberService.signup(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(MemberResponse.Detail.of(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<MemberResponse.LoginResult> login(@Valid @RequestBody MemberRequest.Login request) {
        Member member = memberService.login(request);
        return ResponseEntity.ok(MemberResponse.LoginResult.of(member));
    }

    @GetMapping("/{memberNo}")
    public ResponseEntity<MemberResponse.Detail> getOne(@PathVariable Long memberNo) {
        Member member = memberService.getByMemberNo(memberNo);
        return ResponseEntity.ok(MemberResponse.Detail.of(member));
    }

    @PutMapping("/{memberNo}")
    public ResponseEntity<MemberResponse.Detail> update(@PathVariable Long memberNo, @Valid @RequestBody MemberRequest.Update request) {
        Member updated = memberService.update(memberNo, request);
        return ResponseEntity.ok(MemberResponse.Detail.of(updated));
    }

    @DeleteMapping("/{memberNo}")
    public ResponseEntity<Void> delete(@PathVariable Long memberNo) {
        memberService.delete(memberNo);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{memberNo}/posts")
    public ResponseEntity<java.util.List<com.kh.diary.controller.dto.response.PostResponse.Simple>> getMemberPosts(
            @PathVariable Long memberNo
    ) {
        java.util.List<com.kh.diary.entity.Diary> diaries = diaryService.getAll(memberNo);
        java.util.List<com.kh.diary.controller.dto.response.PostResponse.Simple> result = diaries.stream()
                .map(com.kh.diary.controller.dto.response.PostResponse.Simple::of)
                .toList();
        return ResponseEntity.ok(result);
    }
}
