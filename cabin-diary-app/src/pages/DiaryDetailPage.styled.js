import styled from 'styled-components'

export const Container = styled.div`
  max-width: 700px;
  margin: 0 auto;
  text-align: left;
`

export const Title = styled.h1`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 8px;
  color: #7a5a40;
`

export const DateText = styled.div`
  font-size: 14px;
  color: #a38363;
  margin-bottom: 16px;
`

export const ImageWrapper = styled.div`
  width: 100%;
  max-height: 360px;
  border-radius: 16px;
  overflow: hidden;
  background: #f0e0cf;
  margin-bottom: 16px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover; 
  }
`

export const ContentText = styled.p`
  white-space: pre-wrap;
  font-size: 15px;
  line-height: 1.6;
  color: #4a3a2a;
  margin-bottom: 16px;
`

export const ButtonRow = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 12px;
`