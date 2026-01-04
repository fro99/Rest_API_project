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

export const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`

export const MonthText = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #8b5a2b;
`

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  margin-bottom: 16px;
`

export const DayHeader = styled.div`
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #a38363;
`

export const DayCell = styled.button`
  padding: 6px;
  border-radius: 10px;
  border: none;
  background: ${(props) => (props.selected ? '#c07b50' : '#fffaf4')};
  color: ${(props) => (props.selected ? '#ffffff' : '#7a5a40')};
  min-height: 46px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;

  &:hover {
    scale: 0.98;
  }

  span {
    font-size: 12px;
  }
`

export const EntryList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

export const EntryItem = styled.li`
  padding: 6px 0;
  font-size: 14px;

  a {
    color: #7a4b2a;
  }
`