import styled from "styled-components";
import Login from "../../assets/Login.png";
import Urgent from "../../assets/Urgent.png";
import ProfileImage from "../../assets/ProfileImage.png";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { logout } from "../../store/authSlice";
import { useState } from "react";
import HamburgerImage from "../../assets/Menu.png";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Wrapper>
      <Container>
        <LeftSide>
          <LogoContainer>
            <Circle />
            <LogoName>Обрiй</LogoName>
          </LogoContainer>
          <Name>
            Ласкаво просимо,
            <NameSelected>
              {user ? `${user.firstName} ${user.middleName}` : "Гість"}
            </NameSelected>
          </Name>
        </LeftSide>
        <RightSide>
          <UrgentButton>
            <UrgentIcon src={Urgent} />
            <UrgentText onClick={() => navigate("/declarative")}>
              Термінове звернення
            </UrgentText>
          </UrgentButton>

          <RightContainer>
            <UserInfo>
              <UserImage src={ProfileImage} />
              <UserContainer>
                <UserName>
                  {user ? `${user.firstName} ${user.middleName}` : "Гість"}
                </UserName>
                <Declaration>Не задекларовано</Declaration>
              </UserContainer>
            </UserInfo>
            <Exit onClick={handleLogout}>
              <ExitIcon src={Login} />
            </Exit>
          </RightContainer>

          <MobileProfileButton onClick={() => setIsOpen((p) => !p)}>
            <Menu>
              <Hamburger src={HamburgerImage} />
            </Menu>
          </MobileProfileButton>

          {isOpen && (
            <MobileMenu>
              <UserName>
                {user ? `${user.firstName} ${user.middleName}` : "Гість"}
              </UserName>
              <Declaration>Не задекларовано</Declaration>
              <MobileExit onClick={handleLogout}>Вийти</MobileExit>
            </MobileMenu>
          )}

          {isOpen && (
            <MobileMenu>
              <UserName>
                {user ? `${user.firstName} ${user.middleName}` : "Гість"}
              </UserName>
              <Declaration>Не задекларовано</Declaration>
              <MobileExit onClick={handleLogout}>Вийти</MobileExit>
            </MobileMenu>
          )}
        </RightSide>
      </Container>
    </Wrapper>
  );
};

export default Header;

const Hamburger = styled.img`
  width: 90%;
  height: 90%;
`;

const Menu = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 11px;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MobileExit = styled.button`
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: #f5f5f5;
  color: #333;
  font-size: 16px;
  font-family: Jost;
  cursor: pointer;

  &:active {
    background: #e0e0e0;
  }
`;

const MobileProfileButton = styled.button`
  display: none;
  background: none;
  border: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
  }
`;

const MobileMenu = styled.div`
  position: absolute;
  top: 60px;
  right: 10px;
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 200px;

  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ExitIcon = styled.img``;

const Exit = styled.div`
  width: 63px;
  height: 63px;
  border-radius: 18px;
  background-color: #f8f8f8;
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover {
    cursor: pointer;
  }
`;

const Declaration = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #3d9991;
  text-decoration: underline;

  &:hover {
    cursor: pointer;
  }
`;

const UserName = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  letter-spacing: 0%;
`;

const UserContainer = styled.div`
  display: flex;
  width: 170px;
  flex-direction: column;
`;

const UserImage = styled.img`
  width: 51px;
  height: 51px;

  &:hover {
    cursor: pointer;
  }
`;

const UserInfo = styled.div`
  gap: 20px;
  display: flex;
`;

const RightContainer = styled.div`
  display: flex;
  gap: 30px;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const UrgentText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
  text-align: center;
`;

const UrgentIcon = styled.img`
  width: 21px;
  height: 19px;
`;

const UrgentButton = styled.div`
  width: 231px;
  height: 63px;
  color: white;
  gap: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 40px;
  background-color: #c06d2d;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    width: 144px;
    height: 45px;
    font-size: 12px;
    padding: 20px;
  }
`;

const LogoName = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 20px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  color: #3d9991;
`;

const Circle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #3d9991;
`;

const NameSelected = styled.span`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
  line-height: 100%;
  color: #3d9991;
`;

const Name = styled.p`
  font-family: Jost;dasdd
  font-weight: 500;
  font-size: 28px;
  line-height: 100%;
  color: #898989;

  @media (max-width: 768px) {
    display: none;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const RightSide = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 80px;

  @media (max-width: 768px) {
    gap: 30px;
  }
`;

const LeftSide = styled.div`
  display: flex;
  gap: 40px;
`;

const Wrapper = styled.header`
  width: 100%;
  height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Container = styled.div`
  width: 100%;
  height: 132px;
  max-width: 1440px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
