import styled from "styled-components";
import { Logo, LogoName } from "../DeclarativePage/DeclarativePage";
import DoctorInfo from "../DoctorInfo/DoctorInfo";
import Doctor1 from "../../assets/Doctor1.png";
import Doctor2 from "../../assets/Doctor3.png";
import VectorLeft from "../../assets/VectorLeft.png";
import VectorRight from "../../assets/VectorRight.png";
import HeaderContainer from "../HeaderContainer/HeaderContainer";

const plannedDoctors = [
  {
    name: "Українець Іванна Іванівна",
    image: Doctor1,
    profession: "Сімейний лікар",
    time: "10 жовтня, 12:20 - 12:40",
  },
  {
    name: "Медик Ольга Іванівна",
    image: Doctor2,
    profession: "Терапевт",
    time: "10 жовтня, 12:20 - 12:40",
  },
];

const HomePage = () => {
  return (
    <Container>
      <HeaderContainer />
      <Content>
        <MainContent>
          <Planned>
            <PlannedText>Запланованi вiзити</PlannedText>
            {plannedDoctors.map((el) => {
              return <DoctorInfo key={el.name} doctor={el}></DoctorInfo>;
            })}
          </Planned>
          <Doctor>
            <InfoContainer>
              <ProfileImage src={Doctor1} />
              <Info>
                <ProfileName>Українець Іванна Іванівна</ProfileName>
                <Profession>Сімейний лікар</Profession>
              </Info>
              <Button>Написати лікарю</Button>
            </InfoContainer>
            <Gap></Gap>
            <TimeContainer>
              <TimeText>Оберіть зручну дату</TimeText>
              <TimeSelector>
                <TimeIcon src={VectorLeft}></TimeIcon>
                <TimeDate>9 Жовтня</TimeDate>
                <TimeIcon src={VectorRight}></TimeIcon>
              </TimeSelector>
              <TimeSlots>
                <Slot>12:00</Slot>
                <Slot>12:30</Slot>
                <Slot>13:00</Slot>
                <Slot>13:30</Slot>
                <Slot>14:00</Slot>
                <Slot>14:30</Slot>
                <Slot>15:00</Slot>
              </TimeSlots>
              <TimeButton>Записатися на консультацію</TimeButton>
            </TimeContainer>
          </Doctor>
        </MainContent>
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

export default HomePage;

const Slot = styled.div`
  width: 74px;
  height: 49px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #3d9991;
  border-radius: 8px;
  background-color: #fff;
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 16px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const TimeDate = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
`;

const TimeIcon = styled.img`
  width: 6px;
  height: 12px;

  &:hover {
    cursor: pointer;
  }
`;

const TimeButton = styled.button`
  width: 329px;
  height: 63px;
  border: none;
  border-radius: 40px;
  background-color: #deeeec;
  color: #3d9991;
  font-family: Nunito;
  font-weight: 400;
  font-size: 20px;
  text-align: center;
  margin-top: 30px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const TimeSlots = styled.div`
  gap: 10px;
  display: flex;
  flex-wrap: wrap;
`;

const TimeSelector = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  align-items: center;
`;

const TimeText = styled.p`
  font-family: Nunito;
  font-weight: 700;
  font-style: Bold;
  font-size: 20px;
`;

const TimeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 20px;
`;

const Gap = styled.div`
  width: 329px;
  height: 1px;
  background-color: #e6e6e6;
  margin-top: 30px;
  margin-bottom: 30px;
`;

const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  padding-top: 20px;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Button = styled.button`
  width: 329px;
  height: 63px;
  border: none;
  color: #fff;
  font-family: Nunito;
  font-weight: 400;
  font-size: 20px;
  border-radius: 61px;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 60%
  );

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Profession = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  opacity: 0.5;
`;

const ProfileName = styled.p`
  font-family: Nunito;
  font-weight: 700;
  font-style: Bold;
  font-size: 20px;
`;

const ProfileImage = styled.img`
  width: 86px;
  height: 86px;
  border-radius: 50%;
`;

const PlannedText = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
`;

const Doctor = styled.div`
  width: 381px;
  min-height: 603px;
  border-radius: 25px;
  background-color: #f8f8f8;
  margin-right: 30px;
  align-items: center;
  display: flex;
  flex-direction: column;
`;

const Planned = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 30px;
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
`;

const Content = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1;
  border-radius: 36px;
  background-color: #fff;
`;
