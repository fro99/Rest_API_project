import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 40px 20px;
`;

export const Card = styled.div`
  width: 480px;
  background: #fffaf5;
  padding: 32px 28px;
  border-radius: 18px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 240, 225, 0.9);

  display: flex;
  flex-direction: column;
  gap: 18px; /* 요소 간 간격 일정하게 */
`;

export const Title = styled.h2`
  font-size: 22px;
  font-weight: 700;
  color: #8d6143;
  margin-bottom: 6px;
`;

export const Label = styled.div`
  font-size: 14px;
  color: #b08968;
  margin-bottom: -6px; 
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #e5d5c4;
  background: #fff;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #d5a57a;
    box-shadow: 0 0 0 2px rgba(213, 165, 122, 0.3);
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  background: #c8875e;
  color: white;
  font-size: 15px;
  border: none;
  cursor: pointer;
  margin-top: 6px;

  &:hover {
    background: #b9754f;
  }
`;

export const DeleteButton = styled.button`
  padding: 12px 18px;
  border-radius: 12px;
  background: #ffdddd;
  color: #c44;
  border: none;
  cursor: pointer;
  font-size: 14px;
  align-self: flex-end;
  margin-top: -4px;

  &:hover {
    background: #ffcccc;
  }
`