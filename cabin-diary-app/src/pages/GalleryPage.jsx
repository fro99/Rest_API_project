import React from 'react'
import {
  Caption,
  Clothespin,
  Container,
  GalleryGrid,
  Photo,
  PhotoCard,
  Rope,
  Title,
} from './GalleryPage.styled'
import { useDiary } from '../context/DiaryContext'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../routes/routePaths'

const GalleryPage = () => {
  const { entries } = useDiary()
  const navigate = useNavigate()

  const photoEntries = entries.filter((e) => e.imageUrl)

  const handleClick = (id) => {
    navigate(ROUTES.ENTRY_DETAIL(id))
  }

  return (
    <Container>
      <Title>사진 갤러리</Title>
      <Rope />
      {photoEntries.length === 0 ? (
        <p>아직 사진이 있는 기록이 없어요. 사진과 함께 순간을 남겨보세요 📷</p>
      ) : (
        <GalleryGrid>
          {photoEntries.map((entry) => (
            <PhotoCard key={entry.id} onClick={() => handleClick(entry.id)}>
              <Clothespin />
              <Photo>
                <img src={entry.imageUrl} alt={entry.title} />
              </Photo>
              <Caption>
                [{entry.date}] {entry.title}
              </Caption>
            </PhotoCard>
          ))}
        </GalleryGrid>
      )}
    </Container>
  )
}

export default GalleryPage