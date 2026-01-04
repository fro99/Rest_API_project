import styled, { keyframes } from 'styled-components'

const glow = keyframes`
  0% { box-shadow: 0 0 8px rgba(255, 230, 200, 0.3); }
  50% { box-shadow: 0 0 22px rgba(255, 220, 180, 0.6); }
  100% { box-shadow: 0 0 8px rgba(255, 230, 200, 0.3); }
`

export const PageWrapper = styled.div`
  width: 100%;
  height: 100vh;
  background: url('/images/wood-bg.jpg') center/cover;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const Card = styled.div`
  width: 380px;
  padding: 38px 30px;
  border-radius: 22px;
  background: rgba(255, 250, 245, 0.92);
  backdrop-filter: blur(8px);
  animation: ${glow} 3s ease-in-out infinite;

  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);

  display: flex;
  flex-direction: column;
  box-sizing: border-box;
`

export const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #8d6143;
  margin-bottom: 6px;
`

export const SubTitle = styled.p`
  font-size: 14px;
  color: #b08968;
  margin-bottom: 20px;
`

export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  margin-bottom: 10px;
  border-radius: 12px;
  border: 1px solid #e5d5c4;
  background: rgba(255, 255, 255, 0.78);
  font-size: 14px;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #d5a57a;
    box-shadow: 0 0 0 2px rgba(213, 165, 122, 0.3);
  }
`

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 14px;
  border: none;
  margin-top: 8px;

  font-size: 15px;
  color: #fffaf4;
  cursor: pointer;
  transition: 0.2s;

  background: ${(props) =>
    props.disabled
      ? '#e3cbb8'
      : 'linear-gradient(180deg, #c8875e, #b9754f)'};

  cursor: ${(props) => (props.disabled ? 'default' : 'pointer')};

  &:hover {
    transform: ${(props) => (props.disabled ? 'none' : 'translateY(-1px)')};
  }

  &:active {
    transform: translateY(0);
  }
`

export const LinkText = styled.div`
  margin-top: 16px;
  font-size: 13px;
  color: #815a3b;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`