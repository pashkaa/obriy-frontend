import styled from "styled-components";
import { Logo, LogoName } from "../DeclarativePage/DeclarativePage";
import HeaderContainer from "../HeaderContainer/HeaderContainer";
import ProfileCircle from "../../assets/Profile_Circle.png";
import TimeCircle from "../../assets/Time_Circle.png";
import LockCircle from "../../assets/Lock_Circle.png";
import { NavLink, Route, Routes } from "react-router-dom";
import ChangeProfile from "../ChangeProfile/ChangeProfile";
import HealthHistory from "../HealthHistory/HealthHistory";
import Access from "../Access/Access";

const DeclarativeProfile = () => {
  return (
    <Container>
      <HeaderContainer />
      <Content>
        <MainContent>
          <SelectorWrapper>
            <Selector to="/declarative/profile/change" end>
              <Icon src={ProfileCircle} />
              <Text>Особиста інформація</Text>
            </Selector>

            <Selector to="/declarative/profile/health_history">
              <Icon src={TimeCircle} />
              <Text>Історія Здоров'я</Text>
            </Selector>

            <Selector to="/declarative/profile/access">
              <Icon src={LockCircle} />
              <Text>Доступ до кабінету</Text>
            </Selector>
          </SelectorWrapper>
        </MainContent>

        <Routes>
          <Route path="change" element={<ChangeProfile />} />
          <Route path="health_history" element={<HealthHistory />} />
          <Route path="access" element={<Access />} />
        </Routes>

        <FooterContainer>
          <SideContainer>
            <Logo></Logo>
            <LogoName>Обрій</LogoName>
          </SideContainer>
          <Rules>Obriy. Усі права захищені © 2026</Rules>
          <Policy>Політика конфіденційності</Policy>
        </FooterContainer>
      </Content>
    </Container>
  );
};

export default DeclarativeProfile;

const SelectorWrapper = styled.div`
  display: flex;
  width: 100%;
  height: 65px;
`;

const Selector = styled(NavLink)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 65px;
  width: 33%;
  text-decoration: none;
  color: #212121;

  &.active {
    border-bottom: 4px solid #3d9991;
  }

  &:hover {
    cursor: pointer;
  }
`;

const Text = styled.div`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
`;

const Icon = styled.img`
  width: 17px;
  height: 17px;
`;

const Policy = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  color: #fff;
`;

const Rules = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #fff;
`;

const SideContainer = styled.div`
  display: flex;
  gap: 30px;
`;

const FooterContainer = styled.div`
  width: 100%;
  height: 87px;
  border-radius: 21px;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 60%
  );
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const MainContent = styled.div`
  flex: 1;
  border-radius: 21px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  max-height: 65px;
`;

const Content = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 65px;
`;

const Container = styled.div`
  width: 100%;
  height: 65px;
  display: flex;
  flex-direction: column;
  flex: 1;
  border-radius: 36px;
  background-color: #fff;
`;
