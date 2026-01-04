package com.kh.diary.entity;

import jakarta.persistence.*;
import lombok.*;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "diaries")
public class Diary extends BaseTimeEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "diary_no")
    private Long diaryNo;

    @Column(name = "diary_title", length = 200, nullable = false)
    private String title;

    @Lob
    @Column(name = "diary_content", nullable = false)
    private String content;

    @Column(name = "diary_date", length = 10, nullable = false)
    private String date;

    @Column(name = "image_path")
    private String imagePath;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_no", nullable = false)
    private Member member;

    @Builder
    public Diary(String title, String content, String date, String imagePath, Member member) {
        this.title = title;
        this.content = content;
        this.date = date;
        this.imagePath = imagePath;
        this.member = member;
    }

    // ✅ PUT: 전체 교체 (파일은 null이면 기존 유지하도록 처리)
    public void updateAll(String title, String content, String date, String imagePath) {
        this.title = title;
        this.content = content;
        this.date = date;
        if (imagePath != null) this.imagePath = imagePath;
    }

    // ✅ PATCH: null 아닌 것만 적용 (파일도 동일)
    public void patch(String title, String content, String date, String imagePath) {
        if (title != null) this.title = title;
        if (content != null) this.content = content;
        if (date != null) this.date = date;
        if (imagePath != null) this.imagePath = imagePath;
    }
}
