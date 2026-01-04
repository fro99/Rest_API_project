import React, { useMemo, useState, useEffect } from 'react'
import {
  CalendarGrid,
  CalendarHeader,
  Container,
  DayCell,
  DayHeader,
  EntryItem,
  EntryList,
  MonthText,
  Title,
} from './CalendarPage.styled'
import { useDiary } from '../context/DiaryContext'
import { Link } from 'react-router-dom'
import { ROUTES } from '../routes/routePaths'

const dayNames = ['일', '월', '화', '수', '목', '금', '토']

const CalendarPage = () => {
  const { entries, getEntriesByDate } = useDiary()

  // -----------------------------
  //  로컬스토리지에서 초기 값 읽기
  // -----------------------------
  const load = (key, fallback) => {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  }

  const [year, setYear] = useState(() => load('calendar_year', new Date().getFullYear()))
  const [month, setMonth] = useState(() => load('calendar_month', new Date().getMonth()))
  const [selectedDate, setSelectedDate] = useState(() => load('calendar_selected', null))

  // -----------------------------
  // 상태가 변경될 때 저장
  // -----------------------------
  useEffect(() => {
    localStorage.setItem('calendar_year', year)
  }, [year])

  useEffect(() => {
    localStorage.setItem('calendar_month', month)
  }, [month])

  useEffect(() => {
    localStorage.setItem('calendar_selected', JSON.stringify(selectedDate))
  }, [selectedDate])

  // -----------------------------
  // 달력 계산
  // -----------------------------
  const daysInMonth = useMemo(
    () => new Date(year, month + 1, 0).getDate(),
    [year, month]
  )

  const firstDay = useMemo(
    () => new Date(year, month, 1).getDay(),
    [year, month]
  )

  const datesWithEntry = useMemo(() => {
    const set = new Set()
    entries.forEach((entry) => {
      if (entry.date) set.add(entry.date)
    })
    return set
  }, [entries])

  const handleMonthMove = (diff) => {
    const d = new Date(year, month + diff, 1)
    setYear(d.getFullYear())
    setMonth(d.getMonth())
    setSelectedDate(null)
  }

  const getDateString = (day) => {
    const mm = String(month + 1).padStart(2, '0')
    const dd = String(day).padStart(2, '0')
    return `${year}-${mm}-${dd}`
  }

  const selectedEntries = selectedDate ? getEntriesByDate(selectedDate) : []

  return (
    <Container>
      <Title>캘린더</Title>

      <CalendarHeader>
        <button onClick={() => handleMonthMove(-1)}>◀</button>
        <MonthText>
          {year}년 {month + 1}월
        </MonthText>
        <button onClick={() => handleMonthMove(1)}>▶</button>
      </CalendarHeader>

      <CalendarGrid>
        {dayNames.map((d) => (
          <DayHeader key={d}>{d}</DayHeader>
        ))}

        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const dateStr = getDateString(day)
          const hasEntry = datesWithEntry.has(dateStr)
          const isSelected = selectedDate === dateStr

          return (
            <DayCell
              key={day}
              selected={isSelected}
              onClick={() => setSelectedDate(dateStr)}
            >
              <span>{day}</span>
              {hasEntry && <span>📩</span>}
            </DayCell>
          )
        })}
      </CalendarGrid>

      {selectedDate && (
        <>
          <h3>{selectedDate}의 기록</h3>
          {selectedEntries.length === 0 ? (
            <p>이 날에는 기록이 없어요.</p>
          ) : (
            <EntryList>
              {selectedEntries.map((entry) => (
                <EntryItem key={entry.id}>
                  <Link to={ROUTES.ENTRY_DETAIL(entry.id)}>
                    {entry.title}
                  </Link>
                </EntryItem>
              ))}
            </EntryList>
          )}
        </>
      )}
    </Container>
  )
}

export default CalendarPage