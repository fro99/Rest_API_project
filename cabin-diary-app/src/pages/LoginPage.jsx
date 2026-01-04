import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  PageWrapper,
  BackgroundVideo,
  Overlay,
  LoginCard,
  Title,
  SubTitle,
  NicknameInput,
  EnterButton,
  RegisterLink,
} from './LoginPage.styled'

const LoginPage = () => {
  const [loginId, setLoginId] = useState('')   // ← 아이디
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const trimmedId = loginId.trim()

    if (!trimmedId) {
      setError('아이디를 입력해 주세요.')
      return
    }
    if (!password) {
      setError('비밀번호를 입력해 주세요.')
      return
    }

    try {
      // 아이디 + 비밀번호로 로그인
      await login(trimmedId, password)
      navigate('/')
    } catch (err) {
      setError(err.message || '로그인에 실패했습니다.')
    }
  }

  return (
    <PageWrapper>
      <BackgroundVideo autoPlay muted loop playsInline>
        <source src="/videos/cabin-login.mp4" type="video/mp4" />
      </BackgroundVideo>

      <Overlay />

      <LoginCard as="form" onSubmit={handleSubmit}>
        <Title>Cabin Diary</Title>
        <SubTitle>오두막 속 작은 유리병에 오늘을 담아요</SubTitle>

        <NicknameInput
          placeholder="아이디"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
        />

        <NicknameInput
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p
            style={{
              marginTop: '6px',
              marginBottom: '4px',
              color: '#d9534f',
              fontSize: '13px',
            }}
          >
            {error}
          </p>
        )}

        <EnterButton type="submit">들어가기</EnterButton>

        <RegisterLink onClick={() => navigate('/register')}>
          아직 계정이 없으신가요? 회원가입 하러 가기 →
        </RegisterLink>
      </LoginCard>
    </PageWrapper>
  )
}

export default LoginPage
