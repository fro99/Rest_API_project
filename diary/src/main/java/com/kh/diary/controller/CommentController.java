package com.kh.diary.controller;

import com.kh.diary.controller.dto.request.CommentRequest;
import com.kh.diary.controller.dto.response.CommentResponse;
import com.kh.diary.entity.Comment;
import com.kh.diary.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/posts/{postId}/comments")
public class CommentController {

    private final CommentService commentService;

    @GetMapping
    public ResponseEntity<List<CommentResponse.Simple>> getComments(@PathVariable Long postId) {
        List<Comment> comments = commentService.getCommentsByPost(postId);
        List<CommentResponse.Simple> result = comments.stream()
                .map(CommentResponse.Simple::of)
                .toList();
        return ResponseEntity.ok(result);
    }

    @PostMapping
    public ResponseEntity<CommentResponse.Simple> createComment(
            @PathVariable Long postId,
            @Valid @RequestBody CommentRequest.Create request
    ) {
        Comment saved = commentService.createComment(postId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(CommentResponse.Simple.of(saved));
    }
}




