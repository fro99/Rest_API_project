import styled, { keyframes } from 'styled-components'

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
  100% { transform: translateY(0px); }
`

export const JarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

// (JarLabel은 이제 사용 안 하지만, 나중에 쓸 수도 있으니 놔둬도 OK)
export const JarLabel = styled.div`
  margin-bottom: 10px;
  font-size: 15px;
  font-weight: 600;
  color: #7a5a40;
`

export const JarContainer = styled.div`
  position: relative;
  width: 200px;
  height: 290px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const JarBody = styled.div`
  position: relative;
  width: 170px;
  height: 240px;
  border-radius: 80px;
  background: radial-gradient(circle at 30% 0%, #ffffffcc, #f5f5ff55);
  border: 2px solid #f4e0cf;
  box-shadow:
    0 12px 25px rgba(120, 84, 60, 0.12),
    inset 0 10px 20px rgba(255, 255, 255, 0.7);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 12px;
    border-radius: 70px;
    border: 1px solid rgba(255, 255, 255, 0.6);
  }
`

export const JarCork = styled.div`
  position: absolute;
  top: -26px;
  width: 110px;
  height: 32px;
  border-radius: 12px 12px 6px 6px;
  background: linear-gradient(180deg, #d9a566, #9b6735);
  box-shadow: 0 4px 10px rgba(60, 40, 20, 0.35);
`

export const Marble = styled.div.withConfig({
  shouldForwardProp: (prop) => !['size', 'color', 'glow', 'delay', 'bottom', 'left'].includes(prop),
})`
  position: absolute;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border-radius: 999px;
  background: radial-gradient(circle at 30% 20%, #ffffff, ${(p) => p.color});
  box-shadow: 0 0 8px ${(p) => p.glow};
  animation: ${float} 3s ease-in-out infinite;
  animation-delay: ${(p) => p.delay}s;
  bottom: ${(p) => p.bottom}%;
  left: ${(p) => p.left}%;
`

export const HeaderRow = styled.div`
  width: 100%;
  max-width: 360px;
  display: flex;
  justify-content: space-between;
  padding: 0 4px;
  margin-bottom: 14px;
`

export const LeftLabel = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #7a5a40;
  text-align: left;
`

export const RightLabel = styled.div`
  font-size: 14px;
  color: #a07a59;
  text-align: right;
  white-space: nowrap;
`