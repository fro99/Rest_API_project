package com.kh.diary.service;

import com.kh.diary.controller.dto.request.DiaryRequest;
import com.kh.diary.entity.Diary;

import java.util.List;

public interface DiaryService {
    List<Diary> getAll(Long memberNo);
    Diary findOne(Long diaryNo);
    Diary create(DiaryRequest.Create request);
    Diary update(Long diaryNo, DiaryRequest.Update request);
    Diary patch(Long diaryNo, DiaryRequest.Patch request);
    void delete(Long diaryNo);
    List<Diary> findByDate(String date, Long memberNo);
    List<Diary> findByMonth(int year, int month, Long memberNo);
}
