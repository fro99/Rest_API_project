package com.kh.diary.service;

import com.kh.diary.controller.dto.request.MemberRequest;
import com.kh.diary.entity.Member;
import com.kh.diary.exception.ConflictException;
import com.kh.diary.exception.NotFoundException;
import com.kh.diary.exception.UnauthorizedException;
import com.kh.diary.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor
@Service
@Transactional
public class MemberServiceImpl implements MemberService {

    private final MemberRepository memberRepository;

    @Override
    public Member signup(MemberRequest.Signup request) {
        if (memberRepository.existsByMemberId(request.getMemberId())) {
            throw new ConflictException("Member ID already exists");
        }
        if (memberRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException("Email already exists");
        }

        Member member = Member.builder()
                .memberId(request.getMemberId())
                .email(request.getEmail())
                .password(request.getPassword())
                .name(request.getName())
                .build();

        return memberRepository.save(member);
    }

    @Override
    @Transactional(readOnly = true)
    public Member login(MemberRequest.Login request) {
        Member member = memberRepository.findByMemberId(request.getMemberId())
                .orElseThrow(() -> new NotFoundException("Member not found"));

        if (!member.passwordMatches(request.getPassword())) {
            throw new UnauthorizedException("Invalid password");
        }

        return member;
    }

    @Override
    @Transactional(readOnly = true)
    public Member getByMemberNo(Long memberNo) {
        return memberRepository.findById(memberNo)
                .orElseThrow(() -> new NotFoundException("Member not found"));
    }

    @Override
    public Member update(Long memberNo, MemberRequest.Update request) {
        Member member = memberRepository.findById(memberNo)
                .orElseThrow(() -> new NotFoundException("Member not found"));

        if (request.getName() != null && !request.getName().isBlank()) {
            member.changeName(request.getName());
        }
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            member.changePassword(request.getPassword());
        }

        return memberRepository.save(member);
    }

    @Override
    public void delete(Long memberNo) {
        Member member = memberRepository.findById(memberNo)
                .orElseThrow(() -> new NotFoundException("Member not found"));
        memberRepository.delete(member);
    }
}
