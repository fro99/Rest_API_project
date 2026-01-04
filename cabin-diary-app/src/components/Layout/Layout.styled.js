import styled from 'styled-components'
import { Link } from 'react-router-dom'

/* ------------------------------
    HEADER 영역
------------------------------ */

export const HeaderContainer = styled.header`
  width: 100%;
  padding: 14px 22px;
  background: rgba(255, 245, 235, 0.75);
  backdrop-filter: blur(8px);
  border-bottom: 1.5px solid rgba(255, 255, 255, 0.6);
  position: sticky;
  top: 0;
  z-index: 100;
  box-sizing: border-box;
`

export const Nav = styled.nav`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Logo = styled(Link)`
  font-size: 20px;
  font-weight: 700;
  color: #8d6143;
  text-decoration: none;

  &:hover {
    color: #a7744e;
  }
`

export const NavLinks = styled.div`
  display: flex;
  gap: 14px;
  align-items: center;
`

export const NavLink = styled(Link)`
  font-size: 14px;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 12px;
  color: #8d6143;
  font-weight: 500;
  transition: 0.2s;

  &.active {
    background: #d9b79d;
    color: white;
  }

  &:hover {
    background: #e7c9b5;
    color: #744d2e;
  }
`

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const MyPageLink = styled(Link)`
  padding: 6px 12px;
  border-radius: 12px;
  background: rgba(255, 240, 225, 0.85);
  color: #8d6143;
  font-size: 14px;
  text-decoration: none;
  font-weight: 500;
  transition: 0.2s ease;
  box-shadow: 0 2px 4px rgba(140, 100, 70, 0.15);

  &:hover {
    background: rgba(255, 235, 210, 0.95);
    transform: translateY(-1px);
    box-shadow: 0 3px 6px rgba(140, 100, 70, 0.25);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 3px rgba(140, 100, 70, 0.2);
  }
`

export const LogoutButton = styled.button`
  padding: 6px 12px;
  border-radius: 10px;
  background: #c8875e;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 13px;
  transition: 0.2s;

  &:hover {
    background: #b9754f;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`

/* ------------------------------
    LAYOUT 전체 영역
------------------------------ */

export const LayoutContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  background: #faf7f3;
`

export const MainContent = styled.main`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 16px 60px;
  box-sizing: border-box;
  overflow-x: hidden;
`