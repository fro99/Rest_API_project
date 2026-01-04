import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDiary } from '../context/DiaryContext'
import {
  ButtonRow,
  Container,
  ContentText,
  DateText,
  ImageWrapper,
  Title,
} from './DiaryDetailPage.styled'
import { ROUTES } from '../routes/routePaths'

const DiaryDetailPage = () => {
  const { entryId } = useParams()
  const { getEntryById, deleteEntry, updateEntry } = useDiary()
  const navigate = useNavigate()

  const [entry, setEntry] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadEntry = async () => {
      try {
        const loadedEntry = await getEntryById(entryId)
        setEntry(loadedEntry)
        setEditTitle(loadedEntry?.title || '')
        setEditContent(loadedEntry?.content || '')
      } catch (error) {
        console.error('다이어리 로드 실패:', error)
      } finally {
        setLoading(false)
      }
    }
    loadEntry()
  }, [entryId, getEntryById])

  if (loading) {
    return (
      <Container>
        <p>로딩 중...</p>
      </Container>
    )
  }

  if (!entry) {
    return (
      <Container>
        <p>해당 글을 찾을 수 없습니다.</p>
      </Container>
    )
  }

  const handleDelete = async () => {
    try {
      await deleteEntry(entry.id)
      navigate(ROUTES.ENTRIES)
    } catch (error) {
      console.error('삭제 실패:', error)
      alert('삭제에 실패했습니다.')
    }
  }

  const handleSave = async () => {
    try {
      await updateEntry(entry.id, { title: editTitle, content: editContent })
      const updatedEntry = await getEntryById(entryId)
      setEntry(updatedEntry)
      setIsEditing(false)
    } catch (error) {
      console.error('수정 실패:', error)
      alert('수정에 실패했습니다.')
    }
  }

  return (
    <Container>
      {isEditing ? (
        <>
          <input
            style={{
              width: '100%',
              padding: '8px',
              marginBottom: '8px',
              borderRadius: '8px',
              border: '1px solid #e2e2e2',
            }}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid #e2e2e2',
            }}
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
          />
        </>
      ) : (
        <>
          <Title>{entry.title}</Title>
          <DateText>{entry.date}</DateText>
        </>
      )}

      {entry.imageUrl && (
        <ImageWrapper>
          <img 
            src={entry.imageUrl} 
            alt={entry.title}
            onError={(e) => {
              console.error('이미지 로드 실패:', entry.imageUrl, e)
            }}
            onLoad={() => {
              console.log('이미지 로드 성공:', entry.imageUrl)
            }}
          />
        </ImageWrapper>
      )}

      {!isEditing && <ContentText>{entry.content}</ContentText>}

      <ButtonRow>
        {isEditing ? (
          <>
            <button onClick={handleSave}>저장</button>
            <button onClick={() => setIsEditing(false)}>취소</button>
          </>
        ) : (
          <button onClick={() => setIsEditing(true)}>수정</button>
        )}
        <button onClick={handleDelete}>삭제</button>
        <button onClick={() => navigate(-1)}>뒤로</button>
      </ButtonRow>
    </Container>
  )
}

export default DiaryDetailPage