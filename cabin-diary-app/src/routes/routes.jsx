import React from 'react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { ROUTES } from './routePaths'
import Layout from '../components/Layout/Layout'
import Home from '../pages/Home'
import DiaryListPage from '../pages/DiaryListPage'
import GalleryPage from '../pages/GalleryPage'
import CalendarPage from '../pages/CalendarPage'
import DiaryDetailPage from '../pages/DiaryDetailPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import MyPage from '../pages/MyPage'
import NotFoundPage from '../pages/NotFoundPage'

import { useAuth } from '../context/AuthContext'

const RequireAuth = ({ children }) => {
  const { isLoggedIn } = useAuth()
  if (!isLoggedIn) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }
  return children
}

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 로그인 페이지 */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />

        {/* 회원가입 페이지 */}
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

        {/* 인증된 사용자만 접근 가능한 메인 레이아웃 */}
        <Route
          path={ROUTES.HOME} // "/"
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route index element={<Home />} />
          <Route path="entries" element={<DiaryListPage />} />
          <Route path="entries/:entryId" element={<DiaryDetailPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="calendar" element={<CalendarPage />} />

          {/* 마이페이지 */}
          <Route path="mypage" element={<MyPage />} />
        </Route>

        {/* 404 Not Found */}
        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes