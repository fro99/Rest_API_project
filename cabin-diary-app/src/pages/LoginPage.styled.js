import styled, { keyframes } from 'styled-components'

// 카드가 숨쉬듯 부드럽게 반짝이는 효과
const glow = keyframes`
  0% {
    box-shadow: 
      0 0 12px rgba(255, 245, 230, 0.35),
      0 0 25px rgba(255, 210, 170, 0.15);
  }
  50% {
    box-shadow: 
      0 0 25px rgba(255, 245, 230, 0.75),
      0 0 45px rgba(255, 200, 150, 0.35);
  }
  100% {
    box-shadow: 
      0 0 12px rgba(255, 245, 230, 0.35),
      0 0 25px rgba(255, 210, 170, 0.15);
  }
`;

export const PageWrapper = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;
  position: relative;
`

export const BackgroundVideo = styled.video`
  position: fixed;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: translate(-50%, -50%);
  z-index: -1;
`

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.20); 
  z-index: 0;
`

export const LoginCard = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 380px;
  padding: 32px 30px 30px;
  border-radius: 22px;

  background: rgba(255, 250, 245, 0.92);
  backdrop-filter: blur(6px);

  /* 안쪽 요소 정렬 */
  display: flex;
  flex-direction: column;
  align-items: stretch;
  row-gap: 14px;

  text-align: center;

  /* 반짝임 효과 적용 */
  animation: ${glow} 3.4s ease-in-out infinite;

  /* 유리 같은 하이라이트 */
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  box-shadow:
    0 8px 25px rgba(0, 0, 0, 0.25),
    inset 0 0 12px rgba(255, 255, 255, 0.35);

  z-index: 10;
`

export const Title = styled.h1`
  margin: 0;
  font-size: 27px;
  font-weight: 700;
  color: #8a5c3f;
`

export const SubTitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: #b08b6b;
`

export const NicknameInput = styled.input`
  width: 100%;
  padding: 13px 15px;
  border-radius: 14px;

  border: 1px solid #e7d7c5;
  background: rgba(255, 255, 250, 0.8);

  font-size: 14px;
  box-sizing: border-box;

  /* 카드가 가운데라 입력도 가운데 정렬 */
  text-align: center;

  &:focus {
    outline: none;
    border-color: #d6a378;
    box-shadow: 0 0 0 2px rgba(214, 163, 120, 0.35);
  }
`

export const EnterButton = styled.button`
  width: 100%;
  padding: 13px 10px;
  border-radius: 14px;
  background: linear-gradient(180deg, #c67b51, #b16d46);
  color: #fff7ef;
  font-size: 15px;
  border: none;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: linear-gradient(180deg, #b7704b, #9d5f3e);
    transform: translateY(-1.5px);
  }

  &:active {
    transform: translateY(0);
  }
`

export const RegisterLink = styled.p`
  margin-top: 14px;
  font-size: 13px;
  color: #b08b6b;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`