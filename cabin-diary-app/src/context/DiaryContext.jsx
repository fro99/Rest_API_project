import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const DiaryContext = createContext()
export const useDiary = () => useContext(DiaryContext)

// ✅ API 호출 헬퍼 함수 (FormData 지원)
const apiCall = async (url, options = {}) => {
  try {
    const isFormData = options.body instanceof FormData

    const response = await fetch(url, {
      // ✅ FormData면 Content-Type 붙이면 안 됨 (브라우저가 boundary 포함해서 자동 설정)
      headers: {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...options.headers,
      },
      ...options,
    })

    // 204 No Content
    if (response.status === 204) return null

    // JSON 아닌 응답(에러 HTML 등) 방어
    const contentType = response.headers.get('content-type') || ''
    const isJson = contentType.includes('application/json')

    if (!response.ok) {
      // 에러 응답이 JSON이면 message 뽑고, 아니면 텍스트로 보기
      if (isJson) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.message || `HTTP ${response.status} 에러`)
      } else {
        const text = await response.text()
        console.error('Non-JSON error response:', text.substring(0, 200))
        throw new Error(`Internal server error (${response.status})`)
      }
    }

    // 정상인데 JSON이 아니면 null 처리
    if (!isJson) return null

    return response.json()
  } catch (error) {
    if (
      error.message.includes('Failed to fetch') ||
      error.message.includes('NetworkError')
    ) {
      throw new Error('서버에 연결할 수 없습니다. Spring Boot 서버가 실행 중인지 확인하세요.')
    }
    throw error
  }
}

export const DiaryProvider = ({ children }) => {
  const { user } = useAuth()

  const [entries, setEntries] = useState([])
  const [events, setEvents] = useState([])

  useEffect(() => {
    if (!user || !user.memberNo) {
      setEntries([])
      setEvents([])
      return
    }

    loadEntries()

    const EVENTS_KEY = `diaryEvents_${user.memberNo}`
    const savedEvents = localStorage.getItem(EVENTS_KEY)
    setEvents(savedEvents ? JSON.parse(savedEvents) : [])
  }, [user])

  const loadEntries = async () => {
    if (!user || !user.memberNo) return

    try {
      const response = await apiCall(`/api/posts?memberNo=${user.memberNo}`)

      const convertedEntries = (response || []).map((item) => {
        const imageUrl = item.imagePath || null
        if (imageUrl) {
          console.log('이미지 경로 변환:', item.imagePath, '->', imageUrl)
        }
        return {
          id: item.diaryNo,
          title: item.title,
          content: '', // Simple 응답엔 content 없음
          date: item.date,
          imageUrl,
          createdAt: item.createdAt,
        }
      })

      setEntries(convertedEntries)
    } catch (error) {
      console.error('다이어리 목록 로드 실패:', error)
      setEntries([])
    }
  }

  useEffect(() => {
    if (!user || !user.memberNo) return
    const EVENTS_KEY = `diaryEvents_${user.memberNo}`
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events))
  }, [events, user])

  // ✅ file(업로드 파일) 지원하도록 변경
  // 사용 예: addEntry(title, content, date, file)
  const addEntry = async (title, content, date, file) => {
    if (!user || !user.memberNo) return

    try {
      let response

      // ✅ 파일 있으면 multipart
      if (file) {
        const fd = new FormData()
        fd.append('title', title)
        fd.append('content', content)
        fd.append('date', date)
        fd.append('memberNo', String(user.memberNo))
        fd.append('upfile', file)

        response = await apiCall('/api/posts', {
          method: 'POST',
          body: fd,
        })
      } else {
        // ✅ 파일 없으면 기존 JSON
        response = await apiCall('/api/posts', {
          method: 'POST',
          body: JSON.stringify({
            title,
            content,
            date,
            memberNo: user.memberNo,
          }),
        })
      }

      const newEntry = {
        id: response.diaryNo,
        title: response.title,
        content: response.content,
        date: response.date,
        imageUrl: response.imagePath || null,
        createdAt: response.createdAt,
      }

      setEntries((prev) => [newEntry, ...prev])
    } catch (error) {
      throw error
    }
  }

  // ✅ update도 file 지원: updateEntry(id, {title, content, date, file})
  const updateEntry = async (id, data) => {
    if (!user || !user.memberNo) return

    try {
      let response

      if (data.file) {
        const fd = new FormData()
        fd.append('title', data.title)
        fd.append('content', data.content)
        fd.append('date', data.date)
        fd.append('upfile', data.file)

        response = await apiCall(`/api/posts/${id}`, {
          method: 'PUT',
          body: fd,
        })
      } else {
        response = await apiCall(`/api/posts/${id}`, {
          method: 'PUT',
          body: JSON.stringify({
            title: data.title,
            content: data.content,
            date: data.date,
          }),
        })
      }

      const updatedEntry = {
        id: response.diaryNo,
        title: response.title,
        content: response.content,
        date: response.date,
        imageUrl: response.imagePath || null,
        createdAt: response.createdAt,
      }

      setEntries((prev) => prev.map((entry) => (entry.id === id ? updatedEntry : entry)))
    } catch (error) {
      throw error
    }
  }

  const deleteEntry = async (id) => {
    if (!user) return

    try {
      await apiCall(`/api/posts/${id}`, { method: 'DELETE' })
      setEntries((prev) => prev.filter((entry) => entry.id !== id))
    } catch (error) {
      throw error
    }
  }

  const getEntryById = async (id) => {
    const localEntry = entries.find((entry) => entry.id === id)
    if (localEntry && localEntry.content) return localEntry

    try {
      const response = await apiCall(`/api/posts/${id}`)
      return {
        id: response.diaryNo,
        title: response.title,
        content: response.content,
        date: response.date,
        imageUrl: response.imagePath || null,
        createdAt: response.createdAt,
      }
    } catch (error) {
      throw error
    }
  }

  const getEntriesByMonth = (year, month) => {
    return entries.filter((entry) => {
      if (!entry.date) return false
      const d = new Date(entry.date)
      return d.getFullYear() === year && d.getMonth() === month
    })
  }

  const getEntriesByDate = (dateStr) => entries.filter((entry) => entry.date === dateStr)
  const getEventsByDate = (dateStr) => events.filter((event) => event.date === dateStr)

  const addEvent = (title, date, type, memo) => {
    if (!user || !user.memberNo) return
    const newEvent = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title,
      date,
      type,
      memo: memo || '',
    }
    setEvents((prev) => [...prev, newEvent])
  }

  const updateEvent = (id, data) => {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, ...data } : event)))
  }

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id))
  }

  const value = {
    entries,
    events,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntryById,
    getEntriesByMonth,
    getEntriesByDate,
    getEventsByDate,
    addEvent,
    updateEvent,
    deleteEvent,
    loadEntries,
  }

  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>
}