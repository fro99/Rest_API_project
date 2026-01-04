package com.kh.diary.entity;

import jakarta.persistence.*;
import lombok.*;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder
@Entity
@Table(name = "members", uniqueConstraints = {
        @UniqueConstraint(name = "uk_members_member_id", columnNames = "member_id"),
        @UniqueConstraint(name = "uk_members_email", columnNames = "member_email")
})
public class Member extends BaseTimeEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "member_no")
    private Long memberNo;

    @Column(name = "member_id", nullable = false, length = 200, unique = true)
    private String memberId;

    @Column(name = "member_email", nullable = false, length = 200)
    private String email;

    @Column(name = "member_password", nullable = false, length = 200)
    private String password;

    @Column(name = "member_name", nullable = false, length = 100)
    private String name;

    public void changeName(String name) {
        this.name = name;
    }

    public void changePassword(String password) {
        this.password = password;
    }

    public boolean passwordMatches(String rawPassword) {
        return this.password != null && this.password.equals(rawPassword);
    }
}
