import styled from 'styled-components'

export const FormCard = styled.div`
  width: 100%;
  max-width: 760px;
  margin: 0 0 24px;
  padding: 22px 24px;
  border-radius: 22px;
  background: linear-gradient(180deg, #fffaf4, #fff4ea);
  border: 1px solid #f1ddc7;
  box-shadow: 0 6px 18px rgba(175, 140, 108, 0.12);
  box-sizing: border-box;
`

export const FormTitle = styled.div`
  font-size: 13px;
  color: #b08b6a;
  margin-bottom: 12px;
`

export const Row = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
  width: 100%;
`

export const Input = styled.input`
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #e2d3c5;
  outline: none;
  border-radius: 14px;
  font-size: 14px;
  background: #fffbf6;
  color: #5c4333;
  box-sizing: border-box;

  &::placeholder {
    color: #ccb6a3;
  }

  &:focus {
    border-color: #c07b50;
    box-shadow: 0 0 0 2px rgba(192, 123, 80, 0.18);
  }
`

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 110px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid #e2d3c5;
  outline: none;
  resize: vertical;
  font-size: 14px;
  background: #fffbf6;
  color: #5c4333;
  box-sizing: border-box;

  &::placeholder {
    color: #ccb6a3;
  }

  &:focus {
    border-color: #c07b50;
    box-shadow: 0 0 0 2px rgba(192, 123, 80, 0.18);
  }
`

export const AddButton = styled.button`
  width: 100%;
  margin-top: 16px;
  padding: 12px 18px;
  border: none;
  color: #fffdf7;
  background: linear-gradient(135deg, #c57a43, #b26332);
  border-radius: 16px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.03em;
  transition: transform 0.1s ease, box-shadow 0.1s ease, opacity 0.1s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(167, 96, 55, 0.55);
    opacity: 0.98;
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 3px 8px rgba(167, 96, 55, 0.38);
  }
`

export const PhotoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
`

export const PhotoLabel = styled.label`
  font-size: 13px;
  color: #8b5a2b;
`

export const FileInput = styled.input`
  font-size: 13px;
  color: #7a5a40;

  &::file-selector-button {
    margin-right: 8px;
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid #e2d3c5;
    background: #fff5ea;
    cursor: pointer;
    font-size: 12px;
  }
`

// 사진 전체가 보이게, 따뜻한 프레임 느낌
export const PreviewBox = styled.div`
  width: 100%;
  border-radius: 16px;
  background: #f4e3d3;
  margin-bottom: 12px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  img {
    max-width: 100%;
    max-height: 360px;
    height: auto;
    object-fit: contain;
    border-radius: 12px;
    display: block;
    box-shadow: 0 4px 10px rgba(120, 84, 60, 0.35);
  }
`