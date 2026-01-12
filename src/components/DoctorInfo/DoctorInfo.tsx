import type { FC } from "react";
import styled from "styled-components";
type DoctorInfoProps = {
  doctor: Doctor;
};

type Doctor = {
  name: string;
  image: string;
  profession: string;
  time: string;
};

const DoctorInfo: FC<DoctorInfoProps> = (props) => {
  const { name, image, profession, time } = props.doctor;

  return (
    <Container>
      <LeftSide>
        <Info>
          <Image src={image} />
          <InfoContainer>
            <Name>{name}</Name>
            <Profession>{profession}</Profession>
          </InfoContainer>
        </Info>
        <Time>
          <TimeText>Дата i час</TimeText>
          <TimeData>{time}</TimeData>
        </Time>
      </LeftSide>
      <RightSide>
        <Button>Скасувати</Button>
        <Text>
          Змінити або скасувати запис можна не пізніше ніж за годину до початку
          візит
        </Text>
      </RightSide>
    </Container>
  );
};

export default DoctorInfo;

const Text = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 12px;
  opacity: 0.5;
  text-align: center;
  width: 230px;
`;

const Button = styled.button`
  width: 219px;
  height: 63px;
  border-radius: 40px;
  border: none;
  background-color: #eb57570f;
  font-family: Nunito;
  font-weight: 400;
  font-size: 20px;
  color: #eb5757;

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

const Name = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 20px;
`;

const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 70%;
  gap: 5px;
`;

const Image = styled.img`
  width: 58px;
  height: 58px;
  border-radius: 76px;
`;

const TimeData = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 20px;
`;

const TimeText = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  colro: #898989;
  opacity: 0.5;
`;

const Time = styled.div`
  width: 271px;
  height: 75px;
  padding: 10px;
  border-radius: 12px;
  background-color: #f8f8f8;
`;

const Info = styled.div`
  display: flex;
  gap: 20px;
`;

const RightSide = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
`;

const LeftSide = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  width: 100%;
  gap: 20px;
`;

const Container = styled.div`
  width: 652px;
  height: 202px;
  margin-top: 30px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  padding-top: 30px;
  padding-bottom: 30px;
`;
