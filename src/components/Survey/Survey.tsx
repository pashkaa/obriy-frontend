import styled from "styled-components";
import noise from "../../assets/noise.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const survey = [
  {
    question: "Як би ви оцiнили своє загальне самопочуття зараз?",
    answers: ["🟢 Добре", "🟡 Посередньо", "🔴 Погано"],
  },
  {
    question: "Скiльки годин сну ви зазвичаймаєте на добу?",
    answers: ["Менше 5 годин", "6–7 годин", "8+ годин"],
  },
  {
    question: "Як часто ви займаєтесь фiзичною активнiстю?",
    answers: ["Щодня", "Кiлька разiв на тиждень", "Рiдко", "Нiколи"],
  },
  {
    question: "Чи маєте ви хронiчнi захворювання,про якi лiкар повинен знати?",
    answers: ["Так", "Нi", "Не впевнений"],
  },
  {
    question: "Чи приймаєте ви регулярноякiсь лiки або добавки?",
    answers: ["Так", "Нi"],
  },
  {
    question: "Як часто ви вiдчуваєте стрес або тривогу?",
    answers: ["Майже нiколи", "Iнколи", "Часто"],
  },
  {
    question: "Чи є у вас алергiї (на лiки, їжу, iнше)?",
    answers: ["Так", "Нi"],
  },
  {
    question: "Чи курите ви або вживаєте алкоголь?",
    answers: ["Нi", "Iнодi", "Регулярно"],
  },
  {
    question:
      "Чи маєте ви сiмейнi захворювання(наприклад, серцевi, дiабет, онкологiя)?",
    answers: ["Так", "Нi", "Не знаю"],
  },
  {
    question: "Яка ваша основна мета щодо здоров’я зараз?",
    answers: [
      "Почуватися",
      "Контролювати хворобу",
      "Знизити вагу",
      "Менше стресу",
      "Iнше",
    ],
  },
];

interface FilledProps {
  $isFilled: boolean;
}

const Survey = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleAnswerClick = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleContinueClick = () => {
    if (step === 9) {
      console.log(answers);

      navigate("/");

      return;
    }

    if (!selectedAnswer) return;

    setAnswers((prev) => [...prev, selectedAnswer]);

    setSelectedAnswer(null);

    setStep((prev) => prev + 1);
  };

  return (
    <PageWrapper>
      <ContentContainer>
        <Steps>
          {survey.map((el, index) => {
            return (
              <Step
                key={el.question}
                $isFilled={index <= step ? true : false}
              ></Step>
            );
          })}
        </Steps>
        <Container>
          <Question>{survey[step].question}</Question>
          <Answers>
            {survey[step].answers.map((el) => (
              <Button
                key={el}
                $isFilled={selectedAnswer === el}
                onClick={() => handleAnswerClick(el)}
              >
                {el}
              </Button>
            ))}
          </Answers>
          <Input type="text" placeholder="Вкажіть коротко" />
          <ButtonContinue onClick={handleContinueClick}>
            Продовжити
          </ButtonContinue>
        </Container>
      </ContentContainer>
      <DownsideText>
        Щоб лiкар мiг надати вам найкращу допомогу, вкажiть основну iнформацiю
        про стан здоров’я.
        <br />
        Цi данi зберiгаються у вашому профiлi — повторно вводити їх не потрiбно.
      </DownsideText>
    </PageWrapper>
  );
};

export default Survey;

const ButtonContinue = styled.button`
  width: 292px;
  height: 84px;
  border-radius: 61px;
  border: none;
  background-color: #fff;
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  margin-top: 40px;
  margin-bottom: 30px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Input = styled.input`
  width: 444px;
  height: 96px;
  outline: none;
  border: none;
  border-bottom-width: 1px;
  background: transparent;
  border-bottom: 1px solid #e6e6e6;
  color: #fff;

  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 24px;

  text-align: center;

  &::placeholder {
    opacity: 0.5;
  }
`;

const DownsideText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  text-align: center;
  opacity: 0.5;
  color: #ffffff;
`;

const Button = styled.button<FilledProps>`
  width: 444px;
  height: 90px;
  border: none;
  border-radius: 32px;

  color: ${({ $isFilled }) => ($isFilled ? "#000" : "#fff")};
  background-color: ${({ $isFilled }) => ($isFilled ? "#fff" : "#F8F8F81A")};

  transition: 0.25s ease;
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;

  &:hover {
    cursor: pointer;
    background-color: #fff;
    color: #000;
  }

  &:disabled {
    cursor: default;
    opacity: 1;
  }
`;

const Answers = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
  margin-bottom: 20px;
  max-height: 100%;
`;

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  max-width: 850px;
`;

const Question = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 48px;
  text-align: center;
  color: #fff;
  margin-top: 30px;
`;

const Step = styled.div<FilledProps>`
  width: 51px;
  height: 5px;
  border-radius: 19px;
  background-color: #ffffff;
  opacity: ${({ $isFilled }) => ($isFilled ? "1" : "0.15")};
`;

const Steps = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;
`;

const ContentContainer = styled.div`
  width: 1249px;
  min-height: 549px;
  margin-top: 40px;
  display: flex;
  align-items: center;
  flex-direction: column;
`;

const PageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;

  position: relative;
  overflow: hidden;

  background:
    radial-gradient(
      ellipse at -40% 10%,
      rgba(0, 210, 200, 0.8) 0%,
      rgba(0, 140, 150, 0.45) 28%,
      rgba(0, 60, 70, 0.18) 45%,
      rgba(0, 60, 70, 0.05) 55%
    ),
    radial-gradient(
      ellipse 650px 1000px at 100% 120%,
      rgba(0, 210, 200, 0.8) 0%,
      rgba(0, 140, 150, 0.4) 40%,
      rgba(0, 60, 70, 0.15) 60%,
      rgba(0, 60, 70, 0.05) 80%
    ),
    linear-gradient(
      50deg,
      rgba(16, 69, 66, 1) 0%,
      rgba(16, 69, 66, 1) 40%,
      rgba(16, 69, 66, 1) 100%
    );
  background-blend-mode: screen, normal;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: url(${noise});
    opacity: 0.03;
    pointer-events: none;
    mix-blend-mode: overlay;
  }
`;
