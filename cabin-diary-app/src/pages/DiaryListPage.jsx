import React from 'react'
import {
  Container,
  DiaryListContainer,
  EmptyMessage,
  Subtitle,
  Title,
} from './DiaryListPage.styled'
import { useDiary } from '../context/DiaryContext'
import DiaryForm from '../components/Diary/DiaryForm'
import DiaryItem from '../components/Diary/DiaryItem'

const DiaryListPage = () => {
  const { entries, addEntry, deleteEntry, updateEntry } = useDiary()

  return (
    <Container>
      <Title>다이어리</Title>
      <Subtitle>하루에 한 번, 오늘을 담은 사진과 이야기를 남겨 보세요.</Subtitle>

      <DiaryForm onAdd={addEntry} />

      <DiaryListContainer>
        {entries.length === 0 ? (
          <EmptyMessage>
            아직 작성된 글이 없어요.
            <br />
            오늘의 첫 번째 오두막 이야기를 들려줄래요?
          </EmptyMessage>
        ) : (
          entries.map((entry) => (
            <DiaryItem key={entry.id} entry={entry} onDelete={deleteEntry} onUpdate={updateEntry}  />
          ))
        )}
      </DiaryListContainer>
    </Container>
  )
}

export default DiaryListPage