import styled from 'styled-components'

export const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding-top: 40px;
`

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 6px;
  color: #7a5a40;
  text-align: left;
`

export const Subtitle = styled.p`
  font-size: 14px;
  color: #b19172;
  margin-bottom: 18px;
  text-align: left;
`

export const DiaryListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin: 12px 0 0 0;
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const EmptyMessage = styled.div`
  text-align: center;
  padding: 40px 0 60px;
  color: #c1a89a;
  font-size: 15px;
  line-height: 1.6;
`