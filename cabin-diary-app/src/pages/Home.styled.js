import styled from 'styled-components'

export const HomeContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
`

export const Title = styled.h1`
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 32px;
  color: #7a5a40;
`

export const Section = styled.section`
  max-width: 780px;
  margin: 0 auto 32px;
  padding: 24px 28px;
  border-radius: 24px;
  background: #fffaf4;
  border: 1px solid #f1ddc7;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.03);
`

export const AreaTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #8b5a2b;
  text-align: left;
`

export const RecentList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;
`

export const RecentItem = styled.li`
  padding: 8px 0;
  font-size: 14px;

  a {
    color: #7a4b2a;
  }
`

// 이번 달 / 지난 달 / 다음 달 버튼 줄
export const JarControls = styled.div`
  margin-top: 16px;
  display: flex;
  justify-content: center;
  gap: 10px;
`

export const HeaderRowInHome = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
`

export const RightLabelInHome = styled.div`
  font-size: 14px;
  color: #a07a59;
  white-space: nowrap;
  margin-top: 4px;
`