package com.kh.diary.controller;

import com.kh.diary.controller.dto.request.DiaryRequest;
import com.kh.diary.controller.dto.response.PostResponse;
import com.kh.diary.entity.Diary;
import com.kh.diary.service.DiaryService;
import org.springframework.beans.factory.annotation.Value;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/posts")
public class DiaryController {

    private final DiaryService diaryService;

    @Value("${app.upload-dir:./uploads}")
    private String uploadDir;

    private String getUploadDir() {
        // 상대 경로를 절대 경로로 변환
        File dir = new File(uploadDir);
        if (!dir.isAbsolute()) {
            // 프로젝트 루트 기준으로 절대 경로 생성
            String projectRoot = System.getProperty("user.dir");
            dir = new File(projectRoot, uploadDir);
        }
        return dir.getAbsolutePath();
    }

    @GetMapping
    public ResponseEntity<List<PostResponse.Simple>> getAll(@RequestParam(required = false) Long memberNo) {
        List<Diary> diaries = diaryService.getAll(memberNo);
        List<PostResponse.Simple> result = diaries.stream().map(PostResponse.Simple::of).toList();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{diaryNo}")
    public ResponseEntity<PostResponse.Detail> getOne(@PathVariable Long diaryNo) {
        Diary diary = diaryService.findOne(diaryNo);
        return ResponseEntity.ok(PostResponse.Detail.of(diary));
    }

    // =========================================================
    // CREATE
    // =========================================================

    // ✅ 1) JSON 생성 (React가 기존처럼 보내는 방식)
    @PostMapping(consumes = "application/json")
    public ResponseEntity<PostResponse.Detail> createJson(
            @Valid @RequestBody DiaryRequest.Create request
    ) {
        Diary diary = diaryService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(PostResponse.Detail.of(diary));
    }

    // ✅ 2) multipart 생성 (파일 포함)
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<PostResponse.Detail> createMultipart(
            @Valid @ModelAttribute DiaryRequest.Create request,
            @RequestPart(required = false) MultipartFile upfile
    ) throws IOException {

        saveFileAndSetPath(request, upfile);

        Diary diary = diaryService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(PostResponse.Detail.of(diary));
    }

    // =========================================================
    // UPDATE (PUT)
    // =========================================================

    // ✅ 1) JSON PUT
    @PutMapping(value = "/{diaryNo}", consumes = "application/json")
    public ResponseEntity<PostResponse.Detail> updateJson(
            @PathVariable Long diaryNo,
            @Valid @RequestBody DiaryRequest.Update request
    ) {
        Diary diary = diaryService.update(diaryNo, request);
        return ResponseEntity.ok(PostResponse.Detail.of(diary));
    }

    // ✅ 2) multipart PUT (파일 포함)
    @PutMapping(value = "/{diaryNo}", consumes = "multipart/form-data")
    public ResponseEntity<PostResponse.Detail> updateMultipart(
            @PathVariable Long diaryNo,
            @Valid @ModelAttribute DiaryRequest.Update request,
            @RequestPart(required = false) MultipartFile upfile
    ) throws IOException {

        saveFileAndSetPath(request, upfile);

        Diary diary = diaryService.update(diaryNo, request);
        return ResponseEntity.ok(PostResponse.Detail.of(diary));
    }

    // =========================================================
    // PATCH
    // =========================================================

    // ✅ 1) JSON PATCH
    @PatchMapping(value = "/{diaryNo}", consumes = "application/json")
    public ResponseEntity<PostResponse.Detail> patchJson(
            @PathVariable Long diaryNo,
            @Valid @RequestBody DiaryRequest.Patch request
    ) {
        Diary diary = diaryService.patch(diaryNo, request);
        return ResponseEntity.ok(PostResponse.Detail.of(diary));
    }

    // ✅ 2) multipart PATCH (파일 포함)
    @PatchMapping(value = "/{diaryNo}", consumes = "multipart/form-data")
    public ResponseEntity<PostResponse.Detail> patchMultipart(
            @PathVariable Long diaryNo,
            @Valid @ModelAttribute DiaryRequest.Patch request,
            @RequestPart(required = false) MultipartFile upfile
    ) throws IOException {

        saveFileAndSetPath(request, upfile);

        Diary diary = diaryService.patch(diaryNo, request);
        return ResponseEntity.ok(PostResponse.Detail.of(diary));
    }

    // =========================================================

    @DeleteMapping("/{diaryNo}")
    public ResponseEntity<Void> delete(@PathVariable Long diaryNo) {
        diaryService.delete(diaryNo);
        return ResponseEntity.noContent().build();
    }

    // =========================================================
    // 공통 파일 저장 로직 (Board 스타일)
    // =========================================================

    private void saveFileAndSetPath(DiaryRequest.Create request, MultipartFile upfile) throws IOException {
        if (upfile == null || upfile.isEmpty()) {
            System.out.println("[파일 저장] 파일이 없거나 비어있음");
            return;
        }

        String absolutePath = getUploadDir();
        File dir = new File(absolutePath);
        if (!dir.exists()) {
            boolean created = dir.mkdirs();
            if (!created) {
                throw new IOException("업로드 디렉토리 생성 실패: " + absolutePath);
            }
            System.out.println("[파일 저장] 디렉토리 생성: " + absolutePath);
        }

        String originalFilename = upfile.getOriginalFilename();
        if (originalFilename == null || originalFilename.isEmpty()) {
            throw new IOException("파일명이 없습니다.");
        }

        File file = new File(dir, originalFilename);
        
        System.out.println("[파일 저장] 저장 시도: " + file.getAbsolutePath());
        System.out.println("[파일 저장] 파일 크기: " + upfile.getSize() + " bytes");
        
        try {
            upfile.transferTo(file);
        } catch (IOException e) {
            System.err.println("[파일 저장] 저장 실패: " + e.getMessage());
            throw new IOException("파일 저장 실패: " + e.getMessage(), e);
        }
        
        System.out.println("[파일 저장] 저장 완료: " + file.getAbsolutePath());
        System.out.println("[파일 저장] 파일 존재 확인: " + file.exists());
        System.out.println("[파일 저장] 파일 크기 확인: " + file.length() + " bytes");

        request.setImagePath("/uploads/" + originalFilename);
        System.out.println("[파일 저장] 이미지 경로 설정: " + request.getImagePath());
    }

    private void saveFileAndSetPath(DiaryRequest.Update request, MultipartFile upfile) throws IOException {
        if (upfile == null || upfile.isEmpty()) {
            System.out.println("[파일 저장] 파일이 없거나 비어있음");
            return;
        }

        String absolutePath = getUploadDir();
        File dir = new File(absolutePath);
        if (!dir.exists()) {
            boolean created = dir.mkdirs();
            if (!created) {
                throw new IOException("업로드 디렉토리 생성 실패: " + absolutePath);
            }
        }

        String originalFilename = upfile.getOriginalFilename();
        if (originalFilename == null || originalFilename.isEmpty()) {
            throw new IOException("파일명이 없습니다.");
        }

        File file = new File(dir, originalFilename);
        upfile.transferTo(file);
        request.setImagePath("/uploads/" + originalFilename);
    }

    private void saveFileAndSetPath(DiaryRequest.Patch request, MultipartFile upfile) throws IOException {
        if (upfile == null || upfile.isEmpty()) {
            System.out.println("[파일 저장] 파일이 없거나 비어있음");
            return;
        }

        String absolutePath = getUploadDir();
        File dir = new File(absolutePath);
        if (!dir.exists()) {
            boolean created = dir.mkdirs();
            if (!created) {
                throw new IOException("업로드 디렉토리 생성 실패: " + absolutePath);
            }
        }

        String originalFilename = upfile.getOriginalFilename();
        if (originalFilename == null || originalFilename.isEmpty()) {
            throw new IOException("파일명이 없습니다.");
        }

        File file = new File(dir, originalFilename);
        upfile.transferTo(file);
        request.setImagePath("/uploads/" + originalFilename);
    }
}