import styled from 'styled-components'

export const ItemCard = styled.li`
  width: 100%;
  border-radius: 14px;
  background: #fffaf4;
  border: 1px solid #f2dfcd;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.03);
`

export const Thumb = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  overflow: hidden;
  background: #f0e0cf;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`

export const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const DateText = styled.span`
  font-size: 13px;
  color: #b19172;
  margin-right: 6px;
`

export const TitleText = styled.span`
  font-size: 14px;
  color: #5a3f2d;
`

export const ButtonArea = styled.div`
  display: flex;
  gap: 6px;
`

export const SmallButton = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== 'variant',
})`
  border: none;
  background: ${(p) => (p.variant === 'delete' ? 'transparent' : '#ffe7dd')};
  color: ${(p) => (p.variant === 'delete' ? '#d36b5b' : '#a0613d')};
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`

export const ContentPreview = styled.div`
  margin-top: 2px;
  font-size: 13px;
  color: #8c7463;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

/* ===== 편집 모드 카드 ===== */

export const EditCard = styled.li`
  width: 100%;
  border-radius: 16px;
  background: #fffaf4;
  border: 1px solid #f2dfcd;
  padding: 12px 14px 14px;
  box-sizing: border-box;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.04);
`

export const EditRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 8px;
`

export const EditTitleInput = styled.input`
  flex: 1;
  padding: 8px 10px;
  border-radius: 12px;
  border: 1px solid #e2d3c5;
  font-size: 14px;
  background: #fffbf6;
  color: #5c4333;
  box-sizing: border-box;

  &::placeholder {
    color: #ccb6a3;
  }

  &:focus {
    border-color: #c07b50;
    box-shadow: 0 0 0 2px rgba(192, 123, 80, 0.16);
  }
`

export const EditDateInput = styled.input`
  width: 160px;
  padding: 8px 10px;
  border-radius: 12px;
  border: 1px solid #e2d3c5;
  font-size: 13px;
  background: #fffbf6;
  color: #5c4333;
  box-sizing: border-box;

  &:focus {
    border-color: #c07b50;
    box-shadow: 0 0 0 2px rgba(192, 123, 80, 0.16);
  }
`

export const EditTextarea = styled.textarea`
  width: 100%;
  min-height: 70px;
  padding: 8px 10px;
  border-radius: 12px;
  border: 1px solid #e2d3c5;
  font-size: 13px;
  background: #fffbf6;
  color: #5c4333;
  resize: vertical;
  box-sizing: border-box;
  margin-top: 6px;

  &:focus {
    border-color: #c07b50;
    box-shadow: 0 0 0 2px rgba(192, 123, 80, 0.16);
  }
`

export const EditButtonRow = styled.div`
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
  gap: 6px;
`

export const EditButton = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== 'variant',
})`
  border: none;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  cursor: pointer;
  background: ${(p) => (p.variant === 'cancel' ? '#f5e3d8' : '#c57a43')};
  color: ${(p) => (p.variant === 'cancel' ? '#8a6a55' : '#fffaf4')};

  &:hover {
    opacity: 0.95;
  }
`

export const EditPhotoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  margin-bottom: 6px;
  flex-wrap: wrap;
`

export const EditPhotoLabel = styled.span`
  font-size: 12px;
  color: #8b5a2b;
`

export const EditFileInput = styled.input`
  font-size: 12px;
  color: #7a5a40;

  &::file-selector-button {
    margin-right: 6px;
    padding: 5px 10px;
    border-radius: 999px;
    border: 1px solid #e2d3c5;
    background: #fff5ea;
    cursor: pointer;
    font-size: 12px;
  }
`

export const EditPreviewBox = styled.div`
  width: 100%;
  border-radius: 14px;
  background: #f4e3d3;
  margin-bottom: 6px;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  img {
    max-width: 100%;
    max-height: 260px;
    height: auto;
    object-fit: contain;
    border-radius: 10px;
    display: block;
    box-shadow: 0 3px 8px rgba(120, 84, 60, 0.28);
  }
`