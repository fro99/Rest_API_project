package com.kh.diary.service;

import com.kh.diary.controller.dto.request.DiaryRequest;
import com.kh.diary.entity.Diary;
import com.kh.diary.entity.Member;
import com.kh.diary.repository.DiaryRepository;
import com.kh.diary.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RequiredArgsConstructor
@Service
@Transactional
public class DiaryServiceImpl implements DiaryService {

    private final DiaryRepository diaryRepository;
    private final MemberRepository memberRepository;

    @Override
    @Transactional(readOnly = true)
    public List<Diary> getAll(Long memberNo) {
        if (memberNo == null) {
            return diaryRepository.findAllWithMemberOrderByDiaryNoDesc();
        }
        return diaryRepository.findAllByMemberNoWithMemberOrderByDiaryNoDesc(memberNo);
    }

    @Override
    @Transactional(readOnly = true)
    public Diary findOne(Long diaryNo) {
        return diaryRepository.findByDiaryNoWithMember(diaryNo)
                .orElseThrow(() -> new com.kh.diary.exception.NotFoundException("Diary not found"));
    }

    @Override
    public Diary create(DiaryRequest.Create request) {
        Member member = memberRepository.findById(request.getMemberNo())
                .orElseThrow(() -> new com.kh.diary.exception.NotFoundException("Member not found"));

        Diary diary = request.toEntity(member);
        return diaryRepository.save(diary);
    }

    @Override
    public Diary update(Long diaryNo, DiaryRequest.Update request) {
        Diary diary = diaryRepository.findByDiaryNoWithMember(diaryNo)
                .orElseThrow(() -> new com.kh.diary.exception.NotFoundException("Diary not found"));

        diary.updateAll(request.getTitle(), request.getContent(), request.getDate(), request.getImagePath());
        return diaryRepository.save(diary);
    }

    @Override
    public Diary patch(Long diaryNo, DiaryRequest.Patch request) {
        Diary diary = diaryRepository.findByDiaryNoWithMember(diaryNo)
                .orElseThrow(() -> new com.kh.diary.exception.NotFoundException("Diary not found"));

        diary.patch(request.getTitle(), request.getContent(), request.getDate(), request.getImagePath());
        return diaryRepository.save(diary);
    }

    @Override
    public void delete(Long diaryNo) {
        Diary diary = diaryRepository.findByDiaryNoWithMember(diaryNo)
                .orElseThrow(() -> new com.kh.diary.exception.NotFoundException("Diary not found"));
        diaryRepository.delete(diary);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Diary> findByDate(String date, Long memberNo) {
        return diaryRepository.findAllByMember_MemberNoAndDateOrderByDiaryNoDesc(memberNo, date);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Diary> findByMonth(int year, int month, Long memberNo) {
        String yyyyMm = String.format("%04d-%02d", year, month + 1);
        return diaryRepository.findAllByMember_MemberNoAndDateStartingWithOrderByDiaryNoDesc(memberNo, yyyyMm);
    }
}