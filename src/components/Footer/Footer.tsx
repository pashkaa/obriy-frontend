import styled from "styled-components";

const Footer = () => {
  return (
    <Wrapper>
      <Container>
        <Center>
          <LogoContainer>
            <Circle />
            <LogoName>Обрiй</LogoName>
          </LogoContainer>
          <Text>Obriy. Усі права захищені © 2026</Text>
          <Text>Політика конфіденційності</Text>
        </Center>
      </Container>
    </Wrapper>
  );
};

export default Footer;

const Center = styled.div`
  display: flex;
  width: 1440px;
  align-items: center;
  justify-content: space-between;
`;

const Text = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  color: #fff;
`;

const LogoName = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 20px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  color: #fff;
`;

const Circle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #fff;
`;
const LogoContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const Container = styled.footer`
  width: 100%;
  height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Wrapper = styled.div`
  width: 100%;
  height: 132px;
  display: flex;
  padding: 20px;
  align-items: center;
  justify-content: center;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 80%
  );
`;
