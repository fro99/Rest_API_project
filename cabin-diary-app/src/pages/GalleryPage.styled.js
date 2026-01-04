import styled from 'styled-components'

export const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  text-align: left;
`

export const Title = styled.h1`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 24px;
  color: #7a5a40;
`

export const Rope = styled.div`
  position: relative;
  width: 100%;
  height: 4px;
  background: #c3a27b;
  margin-bottom: 40px;
  border-radius: 999px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
`

export const GalleryGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
`

export const PhotoCard = styled.div`
  position: relative;
  width: 180px;
  height: 220px;
  border-radius: 16px;
  background: #fffaf4;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  padding: 12px;
  cursor: pointer;
`

export const Clothespin = styled.div`
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 24px;
  background: #d5b08a;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`

export const Photo = styled.div`
  width: 100%;
  height: 140px;
  border-radius: 12px;
  overflow: hidden;
  background: #f0e0cf;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Caption = styled.div`
  margin-top: 8px;
  font-size: 13px;
  color: #7a4b2a;
`