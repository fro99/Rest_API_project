package com.kh.diary.service;

import com.kh.diary.controller.dto.request.MemberRequest;
import com.kh.diary.entity.Member;

public interface MemberService {
    Member signup(MemberRequest.Signup request);
    Member login(MemberRequest.Login request);
    Member getByMemberNo(Long memberNo);
    Member update(Long memberNo, MemberRequest.Update request);
    void delete(Long memberNo);
}
