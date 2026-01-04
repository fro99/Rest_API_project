import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Wrapper,
  Card,
  Title,
  Label,
  Input,
  Button,
  DeleteButton,
} from "./MyPage.styled";

const MyPage = () => {
  const { user, updateUser, deleteUser } = useAuth();

  const [nickname, setNickname] = useState(user.nickname);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSave = () => {
    if (password && password !== confirm) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    updateUser({
      nickname,
      ...(password ? { password } : {}),
    });

    alert("저장되었습니다!");
  };

  return (
    <Wrapper>
      <Card>
        <Title>마이페이지</Title>

        <Label>아이디 (로그인용)</Label>
        <Input
        value={user?.loginId || ''}
        readOnly
        />
        <Label>닉네임</Label>
        <Input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />

        <Label>비밀번호 변경</Label>
        <Input
          type="password"
          placeholder="변경할 비밀번호 (비워두면 유지)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Input
          type="password"
          placeholder="비밀번호 확인"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <Button onClick={handleSave}>저장하기</Button>

        <DeleteButton onClick={deleteUser}>계정 삭제</DeleteButton>
      </Card>
    </Wrapper>
  );
};

export default MyPage;