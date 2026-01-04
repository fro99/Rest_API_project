import React from 'react'
import {
  HeaderContainer,
  Logo,
  Nav,
  NavLink,
  NavLinks,
  UserInfo,
  LogoutButton,
  MyPageLink,
} from './Layout.styled'
import { ROUTES } from '../../routes/routePaths'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const isActive = (path) => (location.pathname === path ? 'active' : '')

  const handleLogout = () => {
    logout()
    navigate(ROUTES.LOGIN)
  }

  return (
    <HeaderContainer>
      <Nav>
        <Logo to={ROUTES.HOME}>Cabin Diary</Logo>

        {user && (
          <>
            <NavLinks>
              <NavLink to={ROUTES.HOME} className={isActive(ROUTES.HOME)}>
                유리병
              </NavLink>

              <NavLink
                to={ROUTES.ENTRIES}
                className={isActive(ROUTES.ENTRIES)}
              >
                다이어리
              </NavLink>

              <NavLink
                to={ROUTES.GALLERY}
                className={isActive(ROUTES.GALLERY)}
              >
                갤러리
              </NavLink>

              <NavLink
                to={ROUTES.CALENDAR}
                className={isActive(ROUTES.CALENDAR)}
              >
                캘린더
              </NavLink>
            </NavLinks>

            <UserInfo>
              {/* 닉네임 배지 → 마이페이지로 이동 */}
              <MyPageLink to={ROUTES.MY_PAGE}>
                {user.nickname} 님
              </MyPageLink>

              <LogoutButton onClick={handleLogout}>
                로그아웃
              </LogoutButton>
            </UserInfo>
          </>
        )}
      </Nav>
    </HeaderContainer>
  )
}

export default Header