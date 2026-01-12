import styled from "styled-components";
import Ring from "../../assets/Ring.png";
import Login from "../../assets/Login.png";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../store/store";
import ProfileImage2 from "../../assets/ProfileImage.png";
import { logout } from "../../store/authSlice";

export interface ChatUser {
  id: number;
  firstName: string;
  lastName: string;
  middleName: string;
}

export interface ChatMessage {
  id: number;
  content: string;
  read: boolean;
  createdAt: string;
  sender: ChatUser;
  receiver: ChatUser;
}

const HeaderContainer = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Container>
      <Text>
        Ласкаво просимо, <span>{user?.firstName + " " + user?.lastName}</span>
      </Text>
      <RightSide>
        <UserData>
          <AvatarWrapper>
            <Avatar src={ProfileImage2} />
          </AvatarWrapper>
          <NameContainer>
            <Name>{user?.firstName + " " + user?.lastName}</Name>
            <Declaration>Задекларовано</Declaration>
          </NameContainer>
        </UserData>
        <IconsContainer>
          <Icon>
            <IconImage src={Ring} />
          </Icon>
          <Icon>
            <IconImage src={Login} onClick={handleLogout} />
          </Icon>
        </IconsContainer>
      </RightSide>
    </Container>
  );
};

export default HeaderContainer;

const UserData = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;
`;

const Avatar = styled.img`
  width: 51px;
  height: 51px;
`;

const AvatarWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const RightSide = styled.div`
  display: flex;
  gap: 90px;
`;

const IconImage = styled.img``;

const Icon = styled.div`
  width: 63px;
  height: 63px;
  border-radius: 18px;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    cursor: pointer;
  }
`;

const IconsContainer = styled.div`
  display: flex;
  gap: 15px;
`;

const Declaration = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #3d9991;
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
`;

const NameContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Text = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
  color: #898989;

  & > span {
    color: #3d9991;
  }
`;

const Container = styled.div`
  width: 100%;
  height: 105px;
  padding-left: 50px;
  padding-right: 50px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
