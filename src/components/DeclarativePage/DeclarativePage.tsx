import styled from "styled-components";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import noise from "../../assets/noise.png";
import Main from "../../assets/main.png";
import Chat from "../../assets/chat.png";
import Profile from "../../assets/profile.png";
import Urgent from "../../assets/Urgent.png";
import AllDoctors from "../../assets/all_doctors.png";
import Diagnostics from "../../assets/diagnostics.png";
import Complaints from "../../assets/Complaints.png";
import TestCorrect from "../../assets/TestCorrect.png";
import HomePage from "../HomePage/HomePage";
import DelcarativeChat from "../DeclarativeChat/DeclarativeChat";
import DeclarativeProfile from "../DeclarationProfile/DeclarationProfile";
import DeclarationHospitals from "../DeclarationHospitals/DeclarationHospitals";
import DeclarationDiagonstics from "../DeclarationDiagonstics/DeclarationDiagonstics";
import { useState } from "react";
import UrgentHelp from "../../assets/UrgentHelp.png";
import DeclarationComplaints from "../DeclarationComplaints/DeclarationComplaints";

const DeclarativePage = () => {
  const location = useLocation();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <PageWrapper>
      <ContentContainer>
        <Sidebar>
          <SideContainer>
            <Logo></Logo>
            <LogoName>Обрій</LogoName>
          </SideContainer>
          <Buttons>
            <NavItem to="/declarative" end>
              <Icon src={Main} /> Головна
            </NavItem>
            <NavItem to="/declarative/chat">
              <Icon src={Chat} /> Чат
            </NavItem>
            <NavItem
              to="/declarative/profile/change"
              className={
                location.pathname.startsWith("/declarative/profile")
                  ? "active"
                  : ""
              }
            >
              <Icon src={Profile} /> Профіль
            </NavItem>
            <NavItem to="/declarative/hospitals">
              <Icon src={AllDoctors} /> Всі лікарі
            </NavItem>
            <NavItem to="/declarative/diagnostics">
              <Icon src={Diagnostics} /> Діагностика та спец. послуги
            </NavItem>
            <NavItem to="/declarative/tests">
              <Icon src={TestCorrect} /> Тести та калькулятори
            </NavItem>
            <NavItem to="/declarative/complaints">
              <Icon src={Complaints} /> Скарги
            </NavItem>
          </Buttons>
          <UrgentContainer>
            <UrgentButton onClick={openModal}>
              <Icon src={Urgent} />
              Термiнове звернення
            </UrgentButton>
          </UrgentContainer>
        </Sidebar>

        <MainContent>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chat" element={<DelcarativeChat />} />
            <Route path="/profile/*" element={<DeclarativeProfile />} />
            <Route path="/hospitals" element={<DeclarationHospitals />} />
            <Route path="/diagnostics" element={<DeclarationDiagonstics />} />
            <Route path="/complaints" element={<DeclarationComplaints />} />
          </Routes>
        </MainContent>
      </ContentContainer>

      {isModalOpen && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={closeModal}>&times;</CloseButton>
            <Image src={UrgentHelp} />
            <Text>Оцініть свій стан</Text>
            <Box>
              <BoxText>
                Якщо Ви відчуваєте загрозу життю
                <br />
                <Selected>
                  (наприклад, біль у грудях чи втрата свідомості) ,
                </Selected>
                <br />
                негайно телефонуйте <Bold>103</Bold>!
              </BoxText>
            </Box>
            <DiscardButton onClick={closeModal}>
              Я не перебуваю у стані загрози життю
            </DiscardButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </PageWrapper>
  );
};

export default DeclarativePage;

const Selected = styled.span`
  color: #3d9991;
`;

const Bold = styled.span`
  font-weight: bold;
`;

const DiscardButton = styled.button`
  color: white;
  width: 502px;
  height: 84px;
  border-radius: 61px;
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  border: none;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 100%
  );

  &:hover {
    cursor: pointer;
  }
`;

const BoxText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 22px;
  text-align: center;
`;

const Box = styled.div`
  width: 662px;
  height: 169px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f3f9f8;
`;

const Text = styled.h1`
  font-family: Nunito;
  font-weight: 500;
  font-style: Medium;
  font-size: 48px;
`;

const Image = styled.img`
  width: 236px;
  height: 133px;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  width: 996px;
  height: 775px;
  border-radius: 36px;
  background: #fff;
  padding: 30px;
  border-radius: 20px;
  position: relative;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-direction: column;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  border: none;
  background: none;
  font-size: 24px;
  cursor: pointer;
`;

const UrgentContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 80px;
`;

const UrgentButton = styled.button`
  border: none;
  width: 231px;
  height: 107px;
  border-radius: 35px;
  background-color: #cfa81b;
  color: #fff;
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  width: 223px;
  height: 70px;
  border-radius: 51px;
  color: white;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  padding-left: 30px;
  margin-right: 30px;

  &.active {
    margin-left: 30px;
    background-color: #ffffff12;
  }

  &:hover {
    margin-left: 30px;
    background-color: #ffffff12;
  }
`;

const Icon = styled.img`
  width: 24px;
  height: 24px;
`;

const Buttons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 60px;
`;

export const LogoName = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  color: #fff;
`;

export const Logo = styled.div`
  width: 28px;
  height: 28px;
  background-color: #fff;
  border-radius: 50%;
`;

const SideContainer = styled.div`
  display: flex;
  gap: 30px;
  margin-left: 60px;
`;

const ContentContainer = styled.div`
  width: 100%;
  margin-left: 10px;
  display: flex;
  flex-direction: row;
  min-height: 95vh;
  max-height: 100%;
`;

const Sidebar = styled.div`
  width: 310px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 40px;
  margin-left: -30px;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

const PageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;

  padding: 20px;
  background:
    radial-gradient(
      ellipse at 40% -10%,
      rgba(0, 210, 200, 0.83) 0%,
      rgba(0, 140, 150, 0.35) 30%,
      rgba(0, 60, 70, 0.1) 45%,
      rgba(17, 62, 58, 0) 50%
    ),
    radial-gradient(
      ellipse 800px 1200px at 50% 150%,
      rgba(6, 245, 233, 0.83) 0%,
      rgba(0, 140, 150, 0.35) 40%,
      rgba(0, 60, 70, 0.1) 60%,
      rgba(17, 62, 58, 0) 80%
    ),
    linear-gradient(
      50deg,
      rgba(16, 69, 66) 0%,
      rgba(16, 69, 66) 40%,
      rgba(16, 69, 66) 100%
    );
  background-blend-mode: screen, normal;
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: url(${noise});
    opacity: 0.04;
    pointer-events: none;
    mix-blend-mode: overlay;
  }
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: url(${noise});
    opacity: 0.04;
    pointer-events: none;
    mix-blend-mode: overlay;
  }
`;
