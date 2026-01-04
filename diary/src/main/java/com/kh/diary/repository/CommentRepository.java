package com.kh.diary.repository;

import com.kh.diary.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByPost_DiaryNoOrderByIdAsc(Long postId);
}




