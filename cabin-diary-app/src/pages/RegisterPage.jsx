import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import {
  PageWrapper,
  Card,
  Title,
  SubTitle,
  Input,
  Button,
  LinkText,
} from './RegisterPage.styled'

const RegisterPage = () => {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [loginId, setLoginId] = useState('')   // ➜ 아이디
  const [nickname, setNickname] = useState('') // ➜ 닉네임
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  const isPwMatch =
    password.length > 0 &&
    confirm.length > 0 &&
    password === confirm

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const trimmedId = loginId.trim()
    const trimmedNickname = nickname.trim()

    if (!trimmedId) {
      setError('아이디를 입력해주세요.')
      return
    }

    // 아이디 간단 유효성 (공백X, 4자 이상)
    if (trimmedId.length < 4) {
      setError('아이디는 4자리 이상이어야 합니다.')
      return
    }
    if (/\s/.test(trimmedId)) {
      setError('아이디에는 공백을 사용할 수 없습니다.')
      return
    }

    if (!trimmedNickname) {
      setError('닉네임을 입력해주세요.')
      return
    }

    if (password.length < 4) {
      setError('비밀번호는 4자리 이상이어야 합니다.')
      return
    }

    if (password !== confirm) {
      setError('비밀번호가 서로 일치하지 않습니다.')
      return
    }

    try {
      // AuthContext.register(아이디, 닉네임, 비밀번호, email)
      await register(trimmedId, trimmedNickname, password, '')
      alert('회원가입이 완료되었습니다!')
      navigate('/login')
    } catch (err) {
      setError(err.message)
    }
  }

  const canSubmit =
    loginId.trim() &&
    nickname.trim() &&
    password.length >= 4 &&
    password === confirm

  return (
    <PageWrapper>
      <Card as="form" onSubmit={handleSubmit}>
        <Title>회원가입</Title>
        <SubTitle>따뜻한 오두막 일기장에 오신 걸 환영해요</SubTitle>

        {/* 로그인 아이디 */}
        <Input
          placeholder="아이디 (로그인에 사용됩니다)"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
        />

        {/* 닉네임 */}
        <Input
          placeholder="닉네임 (화면에 보이는 이름)"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />

        <Input
          type="password"
          placeholder="비밀번호 (4자리 이상)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Input
          type="password"
          placeholder="비밀번호 확인"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        {/* 비밀번호 일치 여부 */}
        {confirm.length > 0 && (
          isPwMatch ? (
            <p
              style={{
                color: '#2e8b57',
                fontSize: '13px',
                marginTop: '4px',
              }}
            >
              ✓ 비밀번호가 일치합니다
            </p>
          ) : (
            <p
              style={{
                color: '#d9534f',
                fontSize: '13px',
                marginTop: '4px',
              }}
            >
              ✗ 비밀번호가 서로 달라요
            </p>
          )
        )}

        {/* 에러 메시지 (아이디 중복, 유효성 실패 등) */}
        {error && (
          <p
            style={{
              color: '#d9534f',
              fontSize: '13px',
              marginTop: '6px',
              whiteSpace: 'pre-line',
            }}
          >
            {error}
          </p>
        )}

        <Button type="submit" disabled={!canSubmit}>
          가입하기
        </Button>

        <LinkText onClick={() => navigate('/login')}>
          이미 계정이 있으신가요? 로그인하기 →
        </LinkText>
      </Card>
    </PageWrapper>
  )
}

export default RegisterPage