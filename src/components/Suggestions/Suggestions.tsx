import styled from "styled-components";
import Next from "../../assets/Vector.png";

const Suggestions = () => {
  return (
    <Wrapper>
      <Container>
        <Center>
          <LeftSide>
            <TextContainer>
              <Heading>Замовити онлайн-консультацію</Heading>
              <Paragraph>Зверніть увагу, послуга є платоною</Paragraph>
            </TextContainer>

            <DesktopButton>Замовити консультацію</DesktopButton>
            <MobileIconButton>
              <NextIcon src={Next} />
            </MobileIconButton>
          </LeftSide>

          <RightSide>
            <TextContainer>
              <Heading>Опис медичних зображень (КТ/МРТ)</Heading>
              <Paragraph>Зверніть увагу, послуга є платною</Paragraph>
            </TextContainer>

            <DesktopButton>Замовити опис</DesktopButton>
            <MobileIconButton>
              <NextIcon src={Next} />
            </MobileIconButton>
          </RightSide>
        </Center>
      </Container>
    </Wrapper>
  );
};

export default Suggestions;

const NextIcon = styled.img``;

const MobileIconButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: none;
    background: #f8f8f81a;
    color: #fff

    font-size: 24px;
    font-weight: bold;
    cursor: pointer;
  }
`;

const DesktopButton = styled.button`
  width: 249px;
  height: 76px;
  border: none;
  border-radius: 35px;
  background-color: #f3f9f8;
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const Paragraph = styled.p`
  font-family: Jost;
  font-weight: 300;
  font-size: 20px;
  color: #dfdcdcff;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const Heading = styled.h2`
  color: #ffffff;
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
  width: 280px;
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const TextContainer = styled.div``;

const RightSide = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 45%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const LeftSide = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 45%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Center = styled.div`
  display: flex;
  width: 1440px;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    gap: 20px;
    flex-direction: column;
  }
`;

const Container = styled.section`
  width: 100%;
  height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 30px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  height: 161px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 50%
  );
`;
