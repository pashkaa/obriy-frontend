import styled from "styled-components";
import Modal from "../Modal/Modal";
import Close from "../../assets/Close.svg";
import { useState } from "react";

interface DeclarationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const stepsData = [
  { title: "Декларація", contentType: "declaration" },
  { title: "Форма пацієнта", contentType: "input" },
  { title: "Підтвердження", contentType: "input" },
];

const DeclarationModal = ({ isOpen, onClose }: DeclarationModalProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < stepsData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
      setCurrentStep(0);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Steps>
        {stepsData.map((_, i) => (
          <Step key={i}>
            <StepText>{`Крок ${i + 1}`}</StepText>
            <StepBlock active={i <= currentStep} />
          </Step>
        ))}
      </Steps>
      <Wrapper $CurrentStep={currentStep}>
        <TextBlock>
          <Heading>Декларація</Heading>
          <Paragraph>
            Опис про декларацію i обробку персональних даних
          </Paragraph>
        </TextBlock>
        {currentStep === 0 && (
          <Declaration>
            <DeclarationBlock>
              <Text>Задекларувати себе</Text>
            </DeclarationBlock>
            <DeclarationBlock>
              <Text>Задекларувати дитину</Text>
            </DeclarationBlock>
            <DeclarationBlock>
              <Text>Допомогти задекларуватися близькій людині</Text>
            </DeclarationBlock>
          </Declaration>
        )}
        {currentStep === 1 && (
          <CodeBlock>
            <CodeLabel htmlFor="IPN">
              Введіть повністю РНОКПП (IПН), зазначений в медичній картці
            </CodeLabel>
            <CodeInput
              type="number"
              placeholder="РНОКПП (IПН)"
              id="IPN"
            ></CodeInput>
          </CodeBlock>
        )}
        {currentStep === 2 && (
          <CodeBlock>
            <CodeLabel htmlFor="SMSCODE">
              На ваш номер 380 00 10 00 777 надіслано код для підтвердження
              декларації з лікарем Прізвище Імʼя По-батькові
            </CodeLabel>
            <CodeInput
              type="number"
              placeholder="Введіть код"
              id="SMSCODE"
            ></CodeInput>
          </CodeBlock>
        )}
      </Wrapper>
      <NextButton onClick={nextStep}>
        {currentStep < stepsData.length - 1
          ? "Продовжити"
          : "Укласти декларацiю"}
      </NextButton>
      <CloseButton src={Close} onClick={onClose}></CloseButton>
    </Modal>
  );
};

export default DeclarationModal;

const CodeInput = styled.input`
  border: none;
  border-bottom: 1px solid #e6e6e6;
  width: 647px;
  height: 84px;
  font-family: Jost;
  font-weight: 400;
  font-size: 24px;
  padding-left: 20px;
  padding-top: 20px;
  margin-top: 40px;

  &:focus {
    outline: none;
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  -moz-appearance: textfield;
`;

const CodeLabel = styled.label`
  font-family: Jost;
  font-weight: 400;
  font-size: 22px;
  text-align: center;
  max-width: 700px;
`;

const CodeBlock = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  justift-content: center;
`;

interface StepBlockProps {
  active?: boolean;
}

const CloseButton = styled.img`
  width: 47px;
  height: 47px;
  position: absolute;
  top: 35px;
  right: 35px;

  transition: transform 0.5s ease;

  &:hover {
    cursor: pointer;
    transform: rotate(180deg);
  }
`;

interface CurrentStepProps {
  $CurrentStep: number;
}

const Wrapper = styled.div<CurrentStepProps>`
  display: flex;
  flex-direction: column;
  gap: ${({ $CurrentStep }) => ($CurrentStep === 0 ? "30px" : "120px")};
  margin-bottom: 50px;
`;

const Text = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
`;

const DeclarationBlock = styled.div`
  width: 651px;
  height: 98px;
  border-bottom: 1px solid #e6e6e6;
  border-bottom-width: 1px;
  display: flex;
  align-items: center;
  transition:
    padding-left 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    color: #3d9991;
    cursor: pointer;
    padding-left: 40px;
    background-color: #f3f9f8;
  }
`;

const Declaration = styled.div``;

const TextBlock = styled.div`
  text-align: center;
`;

const Paragraph = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  color: #898989;
`;

const Heading = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 48px;
`;

const StepBlock = styled.div<StepBlockProps>`
  width: 129px;
  height: 5px;
  border-radius: 19px;
  background-color: ${({ active }) => (active ? "#3d9991" : "#ccc")};
`;

const StepText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #898989;
`;

const Step = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const Steps = styled.div`
  display: flex;
  gap: 30px;
  margin-top: 40px;
`;

const NextButton = styled.button`
  width: 292px;
  height: 84px;
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  border-radius: 61px;
  color: #fff;
  border: none;
  margin-bottom: 20px;

  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 100%
  );

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;
