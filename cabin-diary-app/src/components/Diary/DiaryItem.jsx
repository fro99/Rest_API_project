import React, { useState } from 'react'
import {
  ButtonArea,
  ContentPreview,
  DateText,
  EditButton,
  EditButtonRow,
  EditCard,
  EditDateInput,
  EditFileInput,
  EditPhotoLabel,
  EditPhotoRow,
  EditPreviewBox,
  EditRow,
  EditTextarea,
  EditTitleInput,
  Info,
  ItemCard,
  SmallButton,
  Thumb,
  TitleRow,
  TitleText,
} from './DiaryItem.styled'

const DiaryItem = ({ entry, onDelete, onUpdate }) => {
  const { id, title, content, date, imageUrl } = entry
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(title)
  const [editContent, setEditContent] = useState(content)
  const [editDate, setEditDate] = useState(date)
  const [previewImage, setPreviewImage] = useState(imageUrl || '')
  const [editImageFile, setEditImageFile] = useState(null)

  const handleDelete = () => {
    if (window.confirm('정말 이 기록을 삭제할까요?')) {
      onDelete(id)
    }
  }

  const handleStartEdit = () => {
    setEditTitle(title)
    setEditContent(content)
    setEditDate(date)
    setPreviewImage(imageUrl || '')
    setEditImageFile(null)
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    setEditTitle(title)
    setEditContent(content)
    setEditDate(date)
    setPreviewImage(imageUrl || '')
    setEditImageFile(null)
    setIsEditing(false)
  }

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) {
      // 기존 사진 유지
      setPreviewImage(imageUrl || '')
      setEditImageFile(null)
      return
    }

    // File 객체 저장
    setEditImageFile(file)

    // 미리보기용 base64 생성
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreviewImage(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSaveEdit = () => {
    if (!editTitle.trim() || !editContent.trim() || !editDate.trim()) {
      alert('제목, 날짜, 내용을 모두 입력해 주세요.')
      return
    }
    // 이미지 파일이 없고 기존 이미지도 없으면 경고
    if (!editImageFile && !imageUrl) {
      alert('이 기록을 대표할 사진 한 장을 선택해 주세요.')
      return
    }

    onUpdate(id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      date: editDate.trim(),
      file: editImageFile, // File 객체 전달
    })
    setIsEditing(false)
  }

  // ===== 편집 모드 =====
  if (isEditing) {
    return (
      <EditCard>
        <EditRow>
          <EditTitleInput
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="제목을 수정해 주세요."
          />
          <EditDateInput
            type="date"
            value={editDate}
            onChange={(e) => setEditDate(e.target.value)}
          />
        </EditRow>

        <EditPhotoRow>
          <EditPhotoLabel>이 기록을 대표할 사진 (1장)</EditPhotoLabel>
          <EditFileInput
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </EditPhotoRow>

        {previewImage && (
          <EditPreviewBox>
            <img src={previewImage} alt="수정 사진 미리보기" />
          </EditPreviewBox>
        )}

        <EditTextarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          placeholder="내용을 수정해 주세요."
        />

        <EditButtonRow>
          <EditButton variant="cancel" onClick={handleCancelEdit}>
            취소
          </EditButton>
          <EditButton variant="save" onClick={handleSaveEdit}>
            저장
          </EditButton>
        </EditButtonRow>
      </EditCard>
    )
  }

  // ===== 기본 모드 =====
  return (
    <ItemCard>
      <Thumb>
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title}
            onError={(e) => {
              console.error('이미지 로드 실패:', imageUrl, e)
            }}
            onLoad={() => {
              console.log('이미지 로드 성공:', imageUrl)
            }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: '#f0e0cf' }} />
        )}
      </Thumb>
      <Info>
        <TitleRow>
          <div>
            <DateText>[{date}]</DateText>
            <TitleText>{title}</TitleText>
          </div>
          <ButtonArea>
            <SmallButton type="button" onClick={handleStartEdit}>
              수정
            </SmallButton>
            <SmallButton
              type="button"
              variant="delete"
              onClick={handleDelete}
            >
              삭제
            </SmallButton>
          </ButtonArea>
        </TitleRow>
        <ContentPreview>{content}</ContentPreview>
      </Info>
    </ItemCard>
  )
}

export default DiaryItem