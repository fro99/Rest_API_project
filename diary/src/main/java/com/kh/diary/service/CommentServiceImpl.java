package com.kh.diary.service;

import com.kh.diary.controller.dto.request.CommentRequest;
import com.kh.diary.entity.Comment;
import com.kh.diary.entity.Diary;
import com.kh.diary.entity.Member;
import com.kh.diary.exception.NotFoundException;
import com.kh.diary.repository.CommentRepository;
import com.kh.diary.repository.DiaryRepository;
import com.kh.diary.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RequiredArgsConstructor
@Service
@Transactional
public class CommentServiceImpl implements CommentService {

    private final CommentRepository commentRepository;
    private final DiaryRepository diaryRepository;
    private final MemberRepository memberRepository;

    @Override
    @Transactional(readOnly = true)
    public List<Comment> getCommentsByPost(Long postId) {
        return commentRepository.findByPost_DiaryNoOrderByIdAsc(postId);
    }

    @Override
    public Comment createComment(Long postId, CommentRequest.Create request) {
        Diary post = diaryRepository.findById(postId)
                .orElseThrow(() -> new NotFoundException("Post not found"));
        Member author = memberRepository.findById(request.getMemberNo())
                .orElseThrow(() -> new NotFoundException("Member not found"));

        Comment comment = new Comment(request.getContent(), post, author);
        return commentRepository.save(comment);
    }
}




