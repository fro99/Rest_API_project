package com.kh.diary.service;

import com.kh.diary.controller.dto.request.CommentRequest;
import com.kh.diary.entity.Comment;

import java.util.List;

public interface CommentService {

    List<Comment> getCommentsByPost(Long postId);

    Comment createComment(Long postId, CommentRequest.Create request);
}




