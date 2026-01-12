import { Link } from "react-router-dom";
import styled from "styled-components";

const NotFoundPage = () => {
  return (
    <Content>
      <UpperContainer>
        <Circle />
        <Name>Обрiй</Name>
      </UpperContainer>
      <Container>
        <Heading>404 - Сторінку не знайдено</Heading>
        <Parapgraph>Сторінка, яку ви шукаєте, не існує.</Parapgraph>
        <Back to="/">Повернутися на головну</Back>
      </Container>
    </Content>
  );
};

export default NotFoundPage;

const Back = styled(Link)`
  color: #fff;
  text-decoration: underline;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 120px;
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 32px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Circle = styled.div`
  width: 39px;
  height: 39px;
  background: #38b7ac;
  border-radius: 50%;

  @media (max-width: 768px) {
    width: 14px;
    height: 14px;
  }
`;

const UpperContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 45px;
  width: 229px;
  height: 84px;
  background: #38b7ac1a;
  border-radius: 24px;

  @media (max-width: 768px) {
    gap: 22px;
    width: 113px;
    height: 48px;
  }
`;

const Parapgraph = styled.p`
  font-family: Nunito;
`;

const Heading = styled.h1`
  text-align: center;
`;

const Content = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  flex-direction: column;
  color: #fff;
  font-weight: 500;
  font-family: Jost;
  padding-top: 200px;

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
      rgba(0, 210, 200, 0.83) 0%,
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
`;
