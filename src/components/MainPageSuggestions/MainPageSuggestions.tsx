import styled from "styled-components";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Up from "../../assets/Up.png";
import Down from "../../assets/Down.png";
import { useState } from "react";
import Parther1 from "../../assets/Partner1.png";
import Parther2 from "../../assets/Partner2.png";
import Parther3 from "../../assets/Partner3.png";
import Parther4 from "../../assets/Partner4.png";
import InfoBlock from "../MainPage/InfoBlock/InfoBlock";
import Suggestions from "../Suggestions/Suggestions";
import RightArrow from "../../assets/RightArrow.png";

const questions = [
  {
    question: "Як укласти декларацію онлайн?",
    answer:
      "Щоб укласти декларацію онлайн, потрібно: вибрати свого сімейного лікаря на платформі, заповнити електронну форму з особистими даними, підтвердити особу (наприклад, через BankID або електронний підпис) і підписати декларацію — після цього вона автоматично зберігається в системі eHealth.",
  },
  {
    question: "Як проходить консультація?",
    answer:
      "Щоб укласти декларацію онлайн, потрібно: вибрати свого сімейного лікаря на платформі, заповнити електронну форму з особистими даними, підтвердити особу (наприклад, через BankID або електронний підпис) і підписати декларацію — після цього вона автоматично зберігається в системі eHealth.",
  },
  {
    question: "Якi тарифи?",
    answer:
      "Щоб укласти декларацію онлайн, потрібно: вибрати свого сімейного лікаря на платформі, заповнити електронну форму з особистими даними, підтвердити особу (наприклад, через BankID або електронний підпис) і підписати декларацію — після цього вона автоматично зберігається в системі eHealth.",
  },
  {
    question: "Як працює підписка?",
    answer:
      "Щоб укласти декларацію онлайн, потрібно: вибрати свого сімейного лікаря на платформі, заповнити електронну форму з особистими даними, підтвердити особу (наприклад, через BankID або електронний підпис) і підписати декларацію — після цього вона автоматично зберігається в системі eHealth.",
  },
  {
    question: "Що потрібно мати та знати для укладення декларації з лікарем?",
    answer:
      "Щоб укласти декларацію онлайн, потрібно: вибрати свого сімейного лікаря на платформі, заповнити електронну форму з особистими даними, підтвердити особу (наприклад, через BankID або електронний підпис) і підписати декларацію — після цього вона автоматично зберігається в системі eHealth.",
  },
];

const MainPageSuggestion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <>
      <Header />

      <Suggestions />

      <Container>
        <HeadingContainer>
          <Heading>
            Знайдiть <span>вашого</span> лiкаря
          </Heading>
          <ThirdPerson>
            <ThirdPersonText>Декларація третьої особи</ThirdPersonText>
            <ThirdPersonIcon src={RightArrow} />
          </ThirdPerson>
        </HeadingContainer>
        <Paragraph>(123 спецiалiста )</Paragraph>
        <InfoBlock />
        <MiddleBlock>
          <Block>
            <span>Швидкий</span> доступ до лiкаря
          </Block>
          <Block>
            Консультацiї
            <span>без черг</span>
          </Block>
          <Block>
            Безпечно навiть у<span>кризових умовах</span>
          </Block>
        </MiddleBlock>
        <Text>Як працює платформа?</Text>
        <Questions>
          {questions.map((el, i) => {
            const isOpen = openIndex === i;

            return (
              <Question key={i}>
                <QuestionContainer onClick={() => toggle(i)}>
                  <QuestionText>{el.question}</QuestionText>

                  <QuestionIcon $isOpen={isOpen} src={isOpen ? Up : Down} />
                </QuestionContainer>

                {isOpen && <QuestionOpen key={i}>{el.answer}</QuestionOpen>}
              </Question>
            );
          })}
        </Questions>
        <Partners>Партнери</Partners>
        <PartnersLogo>
          <PartnerLogo src={Parther1} />
          <PartnerLogo src={Parther2} />
          <PartnerLogo src={Parther3} />
          <PartnerLogo src={Parther4} />
          <PartnerLogo src={Parther3} />
          <PartnerLogo src={Parther1} />
          <PartnerLogo src={Parther2} />
          <PartnerLogo src={Parther3} />
        </PartnersLogo>
      </Container>

      <Footer />
    </>
  );
};

export default MainPageSuggestion;

const ThirdPersonIcon = styled.img`
  &:hover {
    cursor: pointer;
    border-radius: 50%;
    border: 1px solid grey;
  }
`;

const ThirdPersonText = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  color: #3d9991;
  text-decoration: underline;

  &:hover {
    cursor: pointer;
  }
`;

const ThirdPerson = styled.div`
  display: flex;
  width: 300px;
  justify-content: space-between;
  align-items: center;
`;

const HeadingContainer = styled.div`
  display: flex;
  margin-top: 80px;
  justify-content: space-between;

  @media (max-width: 768px) {
    margin-top: 30px;
    display: flex;
    flex-direction: column;
  }
`;

const PartnerLogo = styled.img`
  width: 278px;
  height: 134px;
  box-shadow: 0px 2px 8px #00000014;
  flex-shrink: 0;
`;

const PartnersLogo = styled.div`
  margin-top: 40px;
  margin-bottom: 60px;
  display: flex;
  gap: 40px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 20px;

  &::-webkit-scrollbar {
    display: none;
  }

  scrollbar-width: none;

  -ms-overflow-style: none;
`;

const Partners = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 48px;
`;

const Block = styled.div`
  width: 30%;
  border-top: 2px solid #3d9991;
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
  padding-top: 60px;

  > span {
    color: #898989;
  }

  @media (max-width: 768px) {
    gap: 20px;
    width: 100%;
    display: flex;
    font-size: 20px;
    padding-top: 10px;
    height: 100px;
  }
`;

const MiddleBlock = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 220px;

  @media (max-width: 768px) {
    margin-bottom: 40px;
    flex-direction: column;
  }
`;

const QuestionContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
`;

const QuestionOpen = styled.p`
  color: #898989;
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
`;

const QuestionIcon = styled.img<{ $isOpen: boolean }>`
  width: ${({ $isOpen }) => ($isOpen ? "13.5px" : "24px")};
  height: ${({ $isOpen }) => ($isOpen ? "6.5px" : "24px")};
`;

const QuestionText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
`;

const Question = styled.div`
  width: 773px;
  min-height: 98px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 30px 50px 30px 50px;
  gap: 20px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Questions = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  margin-bottom: 80px;

  @media (max-width: 768px) {
    width: 100%;
    display: flex;
  }
`;

const Text = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 48px;
  text-align: center;
`;

const Paragraph = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;
  color: #898989;
  margin-top: 20px;
  margin-bottom: 80px;

  @media (max-width: 768px) {
    margin-top: 10px;
    margin-bottom: 10px;
  }
`;

const Heading = styled.h1`
  font-family: Jost;
  font-weight: 400;
  font-size: 48px;
  line-height: 100%;

  > span {
    color: #3d9991;
  }
`;

const Container = styled.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;
