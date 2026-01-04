import React, { useState } from 'react'
import {
  AddButton,
  FileInput,
  FormCard,
  FormTitle,
  Input,
  PhotoLabel,
  PhotoRow,
  PreviewBox,
  Row,
  TextArea,
} from './DiaryForm.styled'

const DiaryForm = ({ onAdd }) => {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [content, setContent] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) {
      setImageFile(null)
      setImagePreview('')
      return
    }

    // File 객체 저장
    setImageFile(file)

    // 미리보기용 base64 생성
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = () => {
    if (!title.trim() || !date.trim() || !content.trim()) {
      alert('제목, 날짜, 내용을 모두 입력해 주세요.')
      return
    }
    if (!imageFile) {
      alert('오늘을 담을 사진 한 장을 선택해 주세요.')
      return
    }

    onAdd(title.trim(), content.trim(), date.trim(), imageFile)

    setTitle('')
    setDate('')
    setContent('')
    setImageFile(null)
    setImagePreview('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.metaKey) {
      handleSubmit()
    }
  }

  return (
    <FormCard>
      <FormTitle>오늘 하루를 대표하는 사진 한 장과 함께 기록해 보세요.</FormTitle>

      <Row>
        <Input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="오늘의 순간에 어울리는 제목을 지어볼까요?"
        />
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </Row>

      <PhotoRow>
        <PhotoLabel>오늘을 담은 사진 (1장 필수)</PhotoLabel>
        <FileInput
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />
      </PhotoRow>

      {imagePreview && (
        <PreviewBox>
          <img src={imagePreview} alt="미리보기" />
        </PreviewBox>
      )}

      <TextArea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="오늘 마음에 남은 장면, 감정, 생각들을 조용히 적어 보세요."
        onKeyDown={handleKeyDown}
      />

      <AddButton onClick={handleSubmit}>이 순간 담기</AddButton>
    </FormCard>
  )
}

export default DiaryForm