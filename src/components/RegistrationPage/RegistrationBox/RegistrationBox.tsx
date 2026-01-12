import { useState } from "react";
import styled from "styled-components";
import Bankid from "../../../assets/bankid.png";
import RegistrationForm from "../RegistrationForm/RegistrationForm";
import { useNavigate } from "react-router-dom";

interface StepProps {
  step: number;
}

export interface RegistrationData {
  phone: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate?: string;
  city?: string;
}

interface StepProps {
  step: number;
}

const RegistrationBox = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegistrationData>({
    phone: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    middleName: "",
    birthDate: "",
    city: "",
  });

  return (
    <Container>
      <StepSelector>
        <Select>Крок 1</Select>
        <Row step={step} />
        <Select>Крок 2</Select>
        <Row step={step - 1} />
      </StepSelector>

      <MainText>Створiть свiй облiковий запис пацiєнта</MainText>

      <RegistrationForm
        step={step}
        setStep={setStep}
        formData={formData}
        setFormData={setFormData}
      />

      <TextCenter>
        <Span onClick={() => navigate("/login")}>Авторизуйтеся</Span> тут або
        авторизуйтеся альтернативно
      </TextCenter>

      <ButtonsContainer>
        <Button>
          <BankidIcon src={Bankid} />
        </Button>
      </ButtonsContainer>
    </Container>
  );
};

export default RegistrationBox;

const Row = styled.div<StepProps>`
  width: 159px;
  height: 5px;
  border-radius: 19px;
  background-color: #f8f8f8;
  background-color: ${(props) => (props.step >= 1 ? "#3d9991" : "#f8f8f8")};

  @media (max-width: 768px) {
    width: 50%;
  }
`;

const StepSelector = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 50px;

  @media (max-width: 768px) {
    margin-top: 20px;
    margin-bottom: 20px;
  }
`;

const Select = styled.button`
  background: none;
  border: none;
  font-family: "Jost", sans-serif;
  font-weight: 500;
  font-size: 20px;
  width: 100px;
  cursor: pointer;

  @media (max-width: 768px) {
    width: 120px;
    font-size: 16px;
  }
`;

const BankidIcon = styled.img`
  width: 124px;
  height: 44px;
`;

const Button = styled.button`
  width: 250px;
  height: 79px;
  border-radius: 24px;
  gap: 5px;
  angle: 0 deg;
  opacity: 1;
  border-width: 1px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  border: 2px solid #e6e6e6;
`;

const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  margin-top: 50px;
`;

const Span = styled.span`
  color: #3d9991;

  &: hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const TextCenter = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  color: #898989;
  margin-top: 40px;
  text-align: center;
`;

const MainText = styled.h2`
  font-family: Jost;
  font-weight: 500;
  font-size: 32px;

  @media (max-width: 768px) {
    font-size: 20px;
    text-align: center;
  }
`;

const Container = styled.div`
  width: 707px;
  height: 100%;
  background: #ffffff;
  border-radius: 36px;
  box-shadow: 0px 4px 40px rgba(0, 0, 0, 0.08);
  padding: 40px 50px 20px 50px;

  @media (max-width: 768px) {
    width: 90%;
    padding: 20px;
  }
`;
