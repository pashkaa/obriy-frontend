import styled from "styled-components";

const Information = () => {
  return (
    <InformationContainer>
      <InformationBox>
        <UpperContainer>
          <Circle />
          <Name>Обрiй</Name>
        </UpperContainer>
        <Heading>
          Ми поруч, навiть <Italic>коли ви далеко</Italic>
        </Heading>
        <DownsideText>
          Короткий опис по платформi у 2-3 стрічки для розуміння де користувач
          знаходиться
        </DownsideText>
      </InformationBox>
    </InformationContainer>
  );
};

export default Information;

const Italic = styled.span`
  font-family: "Playfair Display", serif;
  font-weight: 400;
  font-style: Italic;
  font-size: 55px;

  @media (max-width: 768px) {
    font-size: 28px;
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

const DownsideText = styled.p`
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 24px;
  opacity: 50%;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Heading = styled.h1`
  width: 500px;
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 64px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  white-space: pre-line;

  @media (max-width: 768px) {
    font-size: 28px;
    text-align: center;
    max-width: 350px;
  }
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 32px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;

  @media (max-width: 768px) {
    font-size: 14px;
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

const InformationBox = styled.div`
  gap: 40px;
  width: 650px;
  display: flex;
  align-items: left;
  flex-direction: column;

  @media (max-width: 768px) {
    gap: 22px;
    align-items: center;
  }
`;

const InformationContainer = styled.section`
  width: 50%;
  color: white;
  display: flex;
  align-items: center;
  padding-left: 30px;

  @media (max-width: 768px) {
    width: 90%;
    padding-left: 0px;
    text-align: center;
  }
`;
