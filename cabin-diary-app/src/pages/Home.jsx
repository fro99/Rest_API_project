import React, { useState } from 'react'
import {
  AreaTitle,
  HomeContainer,
  RecentItem,
  RecentList,
  Section,
  Title,
  JarControls,
  HeaderRowInHome,
  RightLabelInHome,
} from './Home.styled'
import { useDiary } from '../context/DiaryContext'
import GlassJar from '../components/Jar/GlassJar'
import { Link } from 'react-router-dom'
// import { ROUTES } from '../routes/routePaths'  ← 이 줄은 이제 필요 없음

const Home = () => {
  const { entries, getEntriesByMonth } = useDiary()
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())

  const monthlyEntries = getEntriesByMonth(year, month)
  const recentEntries = entries.slice(0, 5)

  const moveMonth = (diff) => {
    const d = new Date(year, month + diff, 1)
    setYear(d.getFullYear())
    setMonth(d.getMonth())
  }

  const moveToCurrentMonth = () => {
    setYear(now.getFullYear())
    setMonth(now.getMonth())
  }

  return (
    <HomeContainer>
      <Title>오늘의 오두막 🌲</Title>

      <Section>
        <HeaderRowInHome>
          <AreaTitle>이번 달의 유리병</AreaTitle>
          <RightLabelInHome>
            {year}년 {month + 1}월 · {monthlyEntries.length}개의 순간
          </RightLabelInHome>
        </HeaderRowInHome>

        <GlassJar count={monthlyEntries.length} year={year} month={month} />

        <JarControls>
          <button onClick={() => moveMonth(-1)}>◀ 지난 달</button>
          <button onClick={moveToCurrentMonth}>이번 달</button>
          <button onClick={() => moveMonth(1)}>다음 달 ▶</button>
        </JarControls>
      </Section>

      <Section>
        <AreaTitle>최근에 담은 순간들</AreaTitle>
        {recentEntries.length === 0 ? (
          <p>아직 기록한 순간이 없어요. 첫 번째 유리구슬을 만들어 볼까요?</p>
        ) : (
          <RecentList>
            {recentEntries.map((entry) => (
              <RecentItem key={entry.id}>
                <Link to={`/entries/${entry.id}`}>
                  [{entry.date}] {entry.title}
                </Link>
              </RecentItem>
            ))}
          </RecentList>
        )}
      </Section>
    </HomeContainer>
  )
}

export default Home