import styled from "styled-components";
import LoginBox from "./LoginBox/LoginBox";
import noise from "../../assets/noise.png";
import Information from "../Information/Information";

const LoginPage = () => {
  return (
    <PageWrapper>
      <ContentContainer>
        <Information />
        <LoginBox />
      </ContentContainer>
    </PageWrapper>
  );
};

export default LoginPage;

const PageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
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
    opacity: 0.04; /* можно регулировать от 0.02 до 0.06 */
    pointer-events: none;
    mix-blend-mode: overlay;
  }
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: url(${noise});
    opacity: 0.04; /* можно регулировать от 0.02 до 0.06 */
    pointer-events: none;
    mix-blend-mode: overlay;
  }
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 1600px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
`;
