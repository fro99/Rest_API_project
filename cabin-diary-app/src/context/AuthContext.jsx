import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

// API 호출 헬퍼 함수
const apiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    // Content-Type 확인
    const contentType = response.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      // JSON이 아닌 응답 (보통 HTML 에러 페이지)
      const text = await response.text()
      console.error('Non-JSON response:', text.substring(0, 200))
      throw new Error(`서버 연결 실패 (${response.status}). Spring Boot 서버가 실행 중인지 확인하세요.`)
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: `HTTP ${response.status} 에러` }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('서버에 연결할 수 없습니다. Spring Boot 서버가 실행 중인지 확인하세요.')
    }
    throw error
  }
}

export const AuthProvider = ({ children }) => {
  // 현재 로그인된 사용자 (React 형식: loginId, nickname 사용)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('diaryUser')
    return savedUser ? JSON.parse(savedUser) : null
  })

  // 로그인 상태 저장
  useEffect(() => {
    if (user) {
      localStorage.setItem('diaryUser', JSON.stringify(user))
    } else {
      localStorage.removeItem('diaryUser')
    }
  }, [user])

  // 회원가입: loginId(아이디) + nickname(닉네임) + password + email
  const register = async (loginId, nickname, password, email) => {
    const trimmedId = loginId.trim()
    const trimmedNickname = nickname.trim()
    const trimmedEmail = email ? email.trim() : ''

    if (!trimmedId) {
      throw new Error('아이디를 입력해 주세요.')
    }
    if (!trimmedNickname) {
      throw new Error('닉네임을 입력해 주세요.')
    }
    if (password.length < 4) {
      throw new Error('비밀번호는 4자리 이상이어야 합니다.')
    }

    try {
      const response = await apiCall('/api/members', {
        method: 'POST',
        body: JSON.stringify({
          memberId: trimmedId,
          name: trimmedNickname,
          password,
          email: trimmedEmail || trimmedId + '@example.com', // email이 없으면 기본값
        }),
      })

      // 응답을 React 형식으로 변환
      if (!response.memberNo) {
        throw new Error('회원가입 응답에 회원번호가 없습니다.')
      }

      const newUser = {
        memberNo: response.memberNo,
        memberId: response.memberId,
        loginId: response.memberId,
        nickname: response.name,
        email: response.email,
      }

      // 회원가입 후 자동 로그인
      setUser(newUser)
    } catch (error) {
      // 에러 메시지 변환
      if (error.message.includes('Member ID already exists') || error.message.includes('Email already exists') || error.message.includes('409')) {
        throw new Error('이미 사용 중인 아이디입니다.')
      }
      throw error
    }
  }

  // 로그인: 아이디 + 비밀번호
  const login = async (loginId, password) => {
    const trimmedId = loginId.trim()

    if (!trimmedId) {
      throw new Error('아이디를 입력해 주세요.')
    }
    if (!password) {
      throw new Error('비밀번호를 입력해 주세요.')
    }

    try {
      const response = await apiCall('/api/members/login', {
        method: 'POST',
        body: JSON.stringify({
          memberId: trimmedId,
          password,
        }),
      })

      // 응답을 React 형식으로 변환
      if (!response.memberNo) {
        throw new Error('로그인 응답에 회원번호가 없습니다.')
      }

      const loggedInUser = {
        memberNo: response.memberNo,
        memberId: response.memberId,
        loginId: response.memberId,
        nickname: response.name,
        email: response.email,
      }

      setUser(loggedInUser)
    } catch (error) {
      if (error.message.includes('Member not found') || error.message.includes('Invalid password')) {
        throw new Error('아이디 또는 비밀번호가 올바르지 않습니다.')
      }
      throw error
    }
  }

  const logout = () => {
    setUser(null)
  }

  // 닉네임/비밀번호 수정 (마이페이지용)
  const updateUser = async (newData) => {
    if (!user) return

    try {
      const updatePayload = {}
      if (newData.nickname) {
        updatePayload.name = newData.nickname
      }
      if (newData.password) {
        updatePayload.password = newData.password
      }

      const response = await apiCall(`/api/members/${user.memberNo}`, {
        method: 'PUT',
        body: JSON.stringify(updatePayload),
      })

      // 응답을 React 형식으로 변환
      const updatedUser = {
        memberNo: response.memberNo,
        memberId: response.memberId,
        loginId: response.memberId,
        nickname: response.name,
        email: response.email,
      }

      setUser(updatedUser)
    } catch (error) {
      throw error
    }
  }

  // 회원 탈퇴
  const deleteUser = async () => {
    if (!user) return

    try {
      await apiCall(`/api/members/${user.memberNo}`, {
        method: 'DELETE',
      })

      setUser(null)
    } catch (error) {
      throw error
    }
  }

  const value = {
    user,
    isLoggedIn: !!user,
    register,
    login,
    logout,
    updateUser,
    deleteUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}