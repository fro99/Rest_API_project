package com.kh.diary.repository;

import com.kh.diary.entity.Diary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface DiaryRepository extends JpaRepository<Diary, Long> {

    // 기존
    List<Diary> findAllByMember_MemberNoOrderByDiaryNoDesc(Long memberNo);
    List<Diary> findAllByMember_MemberNoAndDateOrderByDiaryNoDesc(Long memberNo, String date);
    List<Diary> findAllByMember_MemberNoAndDateStartingWithOrderByDiaryNoDesc(Long memberNo, String yyyyMm);

    // ✅ 상세 조회: member까지 같이 로딩 (LazyInitialization 방지)
    @Query("select d from Diary d join fetch d.member where d.diaryNo = :diaryNo")
    Optional<Diary> findByDiaryNoWithMember(@Param("diaryNo") Long diaryNo);

    // ✅ 전체 목록: member까지 같이 로딩 (memberNo 없을 때)
    @Query("select d from Diary d join fetch d.member order by d.diaryNo desc")
    List<Diary> findAllWithMemberOrderByDiaryNoDesc();

    // ✅ 회원별 목록: member까지 같이 로딩
    @Query("select d from Diary d join fetch d.member where d.member.memberNo = :memberNo order by d.diaryNo desc")
    List<Diary> findAllByMemberNoWithMemberOrderByDiaryNoDesc(@Param("memberNo") Long memberNo);
}