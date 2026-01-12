import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import noise from "../../assets/noise.png";
import Left from "../../assets/Left.png";
import { useState } from "react";

interface InputQuestion {
  name: string;
  measure: string;
}

interface InputStep {
  mode: "inputs";
  questions: InputQuestion[];
}

interface BooleanQuestion {
  name: string;
  subText?: string;
  results: string[];
}

interface BooleanStep {
  mode: "boolean";
  questions: BooleanQuestion[];
}

interface ChouseQuestion {
  name: string;
  results: string[];
}

interface ChouseStep {
  mode: "chouse";
  questions: ChouseQuestion[];
}

type Step = InputStep | BooleanStep | ChouseStep;

interface Test {
  id: string;
  name: string;
  steps: Step[];
}

const DeclarationTest = () => {
  const navigate = useNavigate();

  const [inProgress, setInProgress] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [testIndex, setTestIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const tests: Test[] = [
    {
      id: "1",
      name: "5-річний ризик серцево-судинних захворювань при цукровому діабеті типу I",
      steps: [
        {
          mode: "inputs",
          questions: [
            { name: "Вік", measure: "років" },
            { name: "Тривалість ЦД", measure: "років" },
            { name: "Загальний холестерин", measure: "mg/dL" },
            { name: "Холестерин ЛПВЩ", measure: "mg/dL" },
            { name: "HbA1c (DCCT)", measure: "mg/dL" },
            { name: "HbA1c (DCCT)", measure: "mg/dL" },
          ],
        },
        {
          mode: "boolean",
          questions: [
            {
              name: "Чи курите ви?",
              results: ["Так", "Ні"],
            },
            {
              name: "Макроальбумінурія",
              subText:
                "(Високий рівень альбуміну в сечі, що свідчить про ураження нирок)",
              results: ["Так", "Ні"],
            },
            {
              name: "Попередні серцево-судинні захворювання",
              results: ["Наявні", "Відсутні"],
            },
          ],
        },
      ],
    },
    {
      id: "2",
      name: "Індекс маси тіла (індекс Кетле)",
      steps: [
        {
          mode: "inputs",
          questions: [
            { name: "Зріст", measure: "см" },
            { name: "Вага", measure: "кг" },
          ],
        },
      ],
    },
    {
      id: "3",
      name: "Оцінювання глікемії",
      steps: [
        {
          mode: "inputs",
          questions: [
            { name: "Глікований гемоглобін A1C (DCCT)", measure: "%" },
            {
              name: "Глікований гемоглобін A1C (IFCC, SI)",
              measure: "ммоль/моль",
            },
            { name: "Середній розрахунковий рівень глюкози", measure: "мг/дл" },
            {
              name: "Середній розрахунковий рівень глюкози (SI)",
              measure: "ммоль/л",
            },
          ],
        },
        {
          mode: "inputs",
          questions: [
            { name: "Глікований гемоглобін A1C (DCCT)", measure: "%" },
            {
              name: "Глікований гемоглобін A1C (IFCC, SI)",
              measure: "ммоль/моль",
            },
            { name: "Середній розрахунковий рівень глюкози", measure: "мг/дл" },
            {
              name: "Середній розрахунковий рівень глюкози (SI)",
              measure: "ммоль/л",
            },
          ],
        },
      ],
    },

    {
      id: "4",
      name: "Опитувальник AUDIT для скринінгу споживання алкоголю",
      steps: [
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто ви вживаєте алкогольні напої?",
              results: [
                "Ніколи",
                "Раз на місяць або рідше",
                "2–4 рази на місяць",
                "2–3 рази на тиждень",
                "4 або більше разів на тиждень",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Скільки алкогольних напоїв ви вживаєте зазвичай протягом дня?",
              results: [
                "1 або 2",
                "3 або 4",
                "5 або 6",
                "7 до 9",
                "10 або більше",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто ви випиваєте 5 або більше алкогольних напоїв за один раз?",
              results: [
                "Ніколи",
                "Менше ніж раз на місяць",
                "Раз на місяць",
                "Раз на тиждень",
                "Щодня або майже щодня",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто протягом останнього року ви не могли припинити пити, коли вже почали?",
              results: [
                "Ніколи",
                "Менше ніж раз на місяць",
                "Раз на місяць",
                "Раз на тиждень",
                "Щодня або майже щодня",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто протягом останнього року ви не могли виконати те, що зазвичай від вас очікували, через вживання алкоголю?",
              results: [
                "Ніколи",
                "Менше ніж раз на місяць",
                "Раз на місяць",
                "Раз на тиждень",
                "Щодня або майже щодня",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто протягом останнього року вам потрібно було випити вранці, щоб прийти до тями після нічної пиятики?",
              results: [
                "Ніколи",
                "Менше ніж раз на місяць",
                "Раз на місяць",
                "Раз на тиждень",
                "Щодня або майже щодня",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто протягом останнього року ви відчували провину або каяття після вживання алкоголю?",
              results: [
                "Ніколи",
                "Менше ніж раз на місяць",
                "Раз на місяць",
                "Раз на тиждень",
                "Щодня або майже щодня",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Як часто протягом останнього року ви забували, що сталося напередодні ввечері, через вживання алкоголю?",
              results: [
                "Ніколи",
                "Менше ніж раз на місяць",
                "Раз на місяць",
                "Раз на тиждень",
                "Щодня або майже щодня",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Чи отримали ви або хтось інший травми внаслідок вживання алкоголю?",
              results: [
                "Ні",
                "Так, але не протягом останнього року",
                "Так, протягом останнього року",
              ],
            },
          ],
        },
        {
          mode: "chouse",
          questions: [
            {
              name: "Чи був хтось із родичів, друзів або медичних працівників стурбований вашим вживанням алкоголю або пропонував вам зменшити його споживання?",
              results: [
                "Ні",
                "Так, але не протягом останнього року",
                "Так, протягом останнього року",
              ],
            },
          ],
        },
      ],
    },
  ];

  const startTest = (value: number) => {
    setInProgress(true);
    setTestIndex(value);
  };

  const test = testIndex !== null ? tests[testIndex] : null;

  const renderInputStep = (step: InputStep) => (
    <>
      {step.questions.map((q, i) => (
        <InputElement key={q.name + i}>
          <InputName>{q.name}</InputName>
          <Input />
          <InputNameEnd>{q.measure}</InputNameEnd>
        </InputElement>
      ))}
    </>
  );

  const renderBooleanStep = (step: BooleanStep) => (
    <>
      {step.questions.map((q, i) => (
        <SelectBox key={q.name + i}>
          <SelectElement>{q.name}</SelectElement>
          <Chouse>
            {q.results.map((r, j) => (
              <ChouseButton key={r + j}>{r}</ChouseButton>
            ))}
          </Chouse>
        </SelectBox>
      ))}
    </>
  );

  const renderChouseStep = (step: ChouseStep) => (
    <>
      {step.questions.map((q, i) => (
        <ChouseBox key={q.name + i}>
          <ChouseElement>{q.name}</ChouseElement>
          <NewChouse>
            {q.results.map((r, j) => (
              <NewChouseButton key={r + j}>{r}</NewChouseButton>
            ))}
          </NewChouse>
        </ChouseBox>
      ))}
    </>
  );

  const renderCurrentStep = () => {
    if (!test) return null;
    const step = test.steps[currentIndex];

    switch (step.mode) {
      case "inputs":
        return renderInputStep(step);
      case "boolean":
        return renderBooleanStep(step);
      case "chouse":
        return renderChouseStep(step);
      default:
        return null;
    }
  };

  const finishAttempt = () => {
    setIsFinished(true);
    setInProgress(false);
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <PageWrapper>
      <LeftSide>
        <Button onClick={() => navigate("/declarative")}>
          <Icon src={Left} />
          Повернутися
        </Button>
        <Heading>Важлива інформація</Heading>
        <Paragraph>
          Усі тести та калькулятори, доступні на цій сторінці, базуються на
          офіційних медичних інструментах i взяті з авторитетних професійних
          джерел, зокрема MSD Manuals — одного з найнадійніших міжнародних
          медичних довідників для лікарів i медичних працівників.
        </Paragraph>
        <Paragraph>
          Результати проходження тестів автоматично зберігаються у вашому
          кабінеті та доступні для перегляду в будь-який момент. Тестування
          можуть бути пройдені повторно, щоб відстежувати зміни з часом та
          можуть бути використані під час консультації з вашим сімейним лікарем.
        </Paragraph>
        <Text>⚠️ Зверніть увагу:</Text>
        <Paragraph>
          Ці тести призначені для попередньої оцінки стану здоровʼя та не є
          медичним діагнозом. Самолікування на основі результатів тестів не
          рекомендується. Для правильної інтерпретації результатів та прийняття
          медичних рішень радимо обговорити результати з вашим сімейним лікарем
          тв використати їх як доповнення до консультації, а не як її заміну.
        </Paragraph>
      </LeftSide>
      <RightSide>
        {!inProgress && !isFinished && (
          <>
            <MainText>Перевірте своє здоровʼя</MainText>
            <SmallText>
              Онлайн-тести, створені на основі медичних рекомендацій
            </SmallText>
            {tests.map((t, i) => (
              <Bubble key={t.id}>
                <Names>
                  <Name>{t.name}</Name>
                  <Passed>Не пройдено</Passed>
                </Names>
                <BubbleButton onClick={() => startTest(i)}>
                  Пройти тестування
                </BubbleButton>
              </Bubble>
            ))}
          </>
        )}

        {inProgress && !isFinished && (
          <>
            <StepHeading>{test?.name}</StepHeading>

            <Steps>
              {test?.steps.map((_, i) => (
                <StepInside key={i}>
                  {test?.steps.length > 8 ? (
                    <>
                      <SmallStepElement $isActive={i < currentIndex} />
                    </>
                  ) : (
                    <>
                      <Step>Крок {i + 1}</Step>
                      <StepElement $isActive={i < currentIndex} />
                    </>
                  )}
                </StepInside>
              ))}
              <Step>Результат</Step>
            </Steps>

            {renderCurrentStep()}

            <StepButton
              onClick={() =>
                currentIndex + 1 < (test?.steps.length ?? 0)
                  ? setCurrentIndex(currentIndex + 1)
                  : finishAttempt()
              }
            >
              {currentIndex + 1 < (test?.steps.length ?? 0)
                ? "Продовжити"
                : "Завершити"}
            </StepButton>
          </>
        )}

        {isFinished && (
          <>
            <Steps>
              {tests[testIndex!].steps?.map((el, index) => (
                <StepInside key={index}>
                  {el.mode !== "chouse" ? (
                    <>
                      <Step>Крок {index + 1}</Step>
                      <StepElement
                        $isActive={index < currentIndex}
                      ></StepElement>
                    </>
                  ) : (
                    <>
                      <SmallStepElement
                        $isActive={index < currentIndex}
                      ></SmallStepElement>
                    </>
                  )}
                </StepInside>
              ))}
              <Step>Результат</Step>
            </Steps>
            <ResultBox>
              <BoxHeading>{test?.name}</BoxHeading>
              <Percent>2%</Percent>
              <RiskCategory>Категорія ризику</RiskCategory>
              <Risk>низький ризик</Risk>
              <SubText>
                Це ймовірність серцево-судинної події протягом наступних 5
                років. Результат допомагає оцінити ризик i підготуватися до
                консультації з лікарем
              </SubText>
            </ResultBox>
            <Buttons>
              <BackButton onClick={() => navigate("/declarative")}>
                Повернутися до кабінету
              </BackButton>
              <NextButton>Пройти наступне тестування</NextButton>
            </Buttons>
          </>
        )}
      </RightSide>
      {/* <RightSide>
        {!inProgress && !isFinished && (
          <>
            <MainText>Перевірте своє здоровʼя</MainText>
            <SmallText>
              Онлайн-тести, створені на основі медичних рекомендацій
            </SmallText>
            <Bubble>
              <Names>
                <Name>
                  5-річний ризик серцево-судинних захворювань при цукровому
                  діабеті типу I
                </Name>
                <Passed>Не пройдено</Passed>
              </Names>
              <BubbleButton
                onClick={() => {
                  startTest(0);
                }}
              >
                Пройти тестування
              </BubbleButton>
            </Bubble>
            <Bubble>
              <Names>
                <Name>Індекс маси тіла (індекс Кетле)</Name>
                <Passed>Не пройдено</Passed>
              </Names>
              <BubbleButton
                onClick={() => {
                  startTest(1);
                }}
              >
                Пройти тестування
              </BubbleButton>
            </Bubble>
            <Bubble>
              <Names>
                <Name>Оцінювання глікемії</Name>
                <Passed>Не пройдено</Passed>
              </Names>
              <BubbleButton
                onClick={() => {
                  startTest(2);
                }}
              >
                Пройти тестування
              </BubbleButton>
            </Bubble>
            <Bubble>
              <Names>
                <Name>
                  Опитувальник AUDIT для скринінгу споживання алкоголю
                </Name>
                <Passed>Не пройдено</Passed>
              </Names>
              <BubbleButton onClick={() => startTest(3)}>
                Пройти тестування
              </BubbleButton>
            </Bubble>
          </>
        )}
        {inProgress && !isFinished && (
          <>
            {test?.steps?.[currentIndex!].mode === "chouse" ? (
              <>
                <Steps>
                  {tests[testIndex!].steps?.map((_, index) => (
                    <StepInside key={index}>
                      <SmallStepElement
                        $isActive={index < currentIndex}
                      ></SmallStepElement>
                    </StepInside>
                  ))}
                  <Step>Результат</Step>
                </Steps>
                <StepHeading>{tests[testIndex!].name}</StepHeading>
              </>
            ) : (
              <>
                <Steps>
                  {tests[testIndex!].steps?.map((_, index) => (
                    <StepInside key={index}>
                      <Step>Крок {index + 1}</Step>

                      <StepElement
                        $isActive={index < currentIndex}
                      ></StepElement>
                    </StepInside>
                  ))}
                  <Step>Результат</Step>
                </Steps>
                <StepHeading>{tests[testIndex!].name}</StepHeading>
              </>
            )}

            {test?.steps?.[currentIndex!].mode === "inputs" && (
              <>
                <Inputs>
                  {test?.steps?.[currentIndex].questions.map((el, index) => (
                    <InputElement key={el.name + index}>
                      <InputName>{el.name}</InputName>
                      <Input />
                      <InputNameEnd>{el.measure!}</InputNameEnd>
                    </InputElement>
                  ))}
                </Inputs>
                {currentIndex + 1 !== test?.steps?.length ? (
                  <StepButton
                    onClick={() => setCurrentIndex((prev) => prev! + 1)}
                  >
                    Продовжити
                  </StepButton>
                ) : (
                  <StepButton onClick={finishAttempt}>Завершити</StepButton>
                )}
              </>
            )}

            {test?.steps?.[currentIndex!].mode === "boolean" && (
              <>
                <Selects>
                  {test?.steps?.[currentIndex].questions.map((el, index) => (
                    <SelectBox key={el.name + index}>
                      <SelectElement>{el.name}</SelectElement>
                      <Chouse>
                        {el.results!.map((el: any, index: number) => (
                          <ChouseButton key={el + index}>{el}</ChouseButton>
                        ))}
                      </Chouse>
                    </SelectBox>
                  ))}
                </Selects>
                {currentIndex + 1 !== test?.steps?.length ? (
                  <StepButton
                    onClick={() => setCurrentIndex((prev) => prev! + 1)}
                  >
                    Продовжити
                  </StepButton>
                ) : (
                  <StepButton onClick={finishAttempt}>Завершити</StepButton>
                )}
              </>
            )}

            {test?.steps?.[currentIndex!].mode === "chouse" && (
              <>
                <Selects>
                  {test?.steps?.[currentIndex].questions.map((el, index) => (
                    <ChouseBox key={el.name + index}>
                      <ChouseElement>{el.name}</ChouseElement>
                      <NewChouse>
                        {el.results!.map((el: any, index: number) => (
                          <NewChouseButton key={el + index}>
                            {el}
                          </NewChouseButton>
                        ))}
                      </NewChouse>
                    </ChouseBox>
                  ))}
                </Selects>
                {currentIndex + 1 !== test?.steps?.length ? (
                  <StepButton
                    onClick={() => setCurrentIndex((prev) => prev! + 1)}
                  >
                    Продовжити
                  </StepButton>
                ) : (
                  <StepButton onClick={finishAttempt}>Завершити</StepButton>
                )}
              </>
            )}
          </>
        )}

        {isFinished && (
          <>
            <Steps>
              {tests[testIndex!].steps?.map((el, index) => (
                <StepInside key={index}>
                  {el.mode !== "chouse" ? (
                    <>
                      <Step>Крок {index + 1}</Step>
                      <StepElement
                        $isActive={index < currentIndex}
                      ></StepElement>
                    </>
                  ) : (
                    <>
                      <SmallStepElement
                        $isActive={index < currentIndex}
                      ></SmallStepElement>
                    </>
                  )}
                </StepInside>
              ))}
              <Step>Результат</Step>
            </Steps>
            <ResultBox>
              <BoxHeading>{test?.name}</BoxHeading>
              <Percent>2%</Percent>
              <RiskCategory>Категорія ризику</RiskCategory>
              <Risk>низький ризик</Risk>
              <SubText>
                Це ймовірність серцево-судинної події протягом наступних 5
                років. Результат допомагає оцінити ризик i підготуватися до
                консультації з лікарем
              </SubText>
            </ResultBox>
            <Buttons>
              <BackButton onClick={() => navigate("/declarative")}>
                Повернутися до кабінету
              </BackButton>
              <NextButton>Пройти наступне тестування</NextButton>
            </Buttons>
          </>
        )}
      </RightSide> */}
    </PageWrapper>
  );
};

export default DeclarationTest;

const NewChouseButton = styled.button`
  width: 690px;
  height: 75px;
  border: none;
  font-size: 18px;
  font-style: Jost;
  color: #212121;
  border-radius: 18px;
  background-color: #f8f8f8;

  &:hover {
    cursor: pointer;
    color: #3d9991;
    background-color: #deeeec;
  }
`;

const NewChouse = styled.div`
  display: flex;
  gap: 10px;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  margin-top: 30px;
`;

const ChouseElement = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  text-align: center;
`;

const ChouseBox = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
`;

const SmallStepElement = styled.div<{ $isActive: boolean }>`
  width: 57px;
  height: 5px;
  border-radius: 19px;
  background-color: ${({ $isActive }) => ($isActive ? "#3d9991" : "#F8F8F8")};
`;

const SubText = styled.p`
  font-size: 18px;
  color: #898989;
  width: 550px;
`;

const Risk = styled.p`
  font-size: 48px;
  color: #3d9991;
`;

const RiskCategory = styled.p`
  font-size: 28px;
  color: #212121;
`;

const Percent = styled.p`
  font-size: 48px;
  color: #3d9991;
`;

const BoxHeading = styled.p`
  font-size: 28px;
  font-weight: 700;
  color: #212121;
`;

const NextButton = styled.button`
  width: 340px;
  height: 84px;
  border-radius: 40px;
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  border: 1px solid #e6e6e6;
  background-color: #deeeec;
  color: #3d9991;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const BackButton = styled.button`
  width: 340px;
  height: 84px;
  border-radius: 40px;
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  border: 1px solid #e6e6e6;
  color: #212121;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 40px;
`;

const ResultBox = styled.div`
  width: 80%;
  height: 682px;
  border-radius: 28px;
  margin-top: 20px;
  background-color: #f8f8f8;
  font-family: Nunito;
  font-weight: 400;
  font-size: 18px;
  text-align: center;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: space-around;
`;

const SelectBox = styled.div`
  display: flex;
  justify-content: space-between;
  width: 750px;
  height: 166px;
  border-bottom: 1px solid #e6e6e6;
`;

const ChouseButton = styled.button`
  width: 207px;
  height: 65px;
  border-radius: 18px;
  background-color: #f8f8f8;
  border: none;
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;

  &:hover {
    color: #3d9991;
    cursor: pointer;
    text-decoration: underline;
    background-color: #deeeec;
  }
`;

const Chouse = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const SelectElement = styled.div`
  font-family: Nunito;
  font-weight: 400;
  font-size: 18px;
`;

const StepButton = styled.button`
  width: 292px;
  height: 84px;
  border: none;
  color: #fff;
  font-family: Nunito;
  font-weight: 500;
  font-size: 20px;
  border-radius: 61px;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 100%
  );
  margin-top: 20px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Input = styled.input`
  width: 221px;
  height: 53px;
  border-radius: 15px;
  border: none;
  outline: none;
  text-align: center;
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  background-color: #f8f8f8;
`;

const InputNameEnd = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  width: 200px;
  text-align: right;
`;

const InputName = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 16px;
  width: 200px;
`;

const InputElement = styled.div`
  width: 690px;
  height: 84px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StepHeading = styled.h2`
  width: 700px;
  font-family: Nunito;
  font-weight: 500;
  font-size: 28px;
  text-align: center;
  margin-top: 10px;
`;

const StepInside = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
`;

const StepElement = styled.div<{ $isActive: boolean }>`
  width: 107px;
  height: 5px;
  border-radius: 19px;
  background-color: ${({ $isActive }) => ($isActive ? "#3d9991" : "#F8F8F8")};
`;

const Step = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #898989;
`;

const Steps = styled.div`
  display: flex;
  align-items: center;
  heigjt: 100px;
  gap: 30px;
  margin-top: 50px;
`;

const BubbleButton = styled.button`
  width: 219px;
  height: 63px;
  border: none;
  color: #3d9991;
  border-radius: 40px;
  background-color: #deeeec;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Passed = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #898989;
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 18px;
`;

const Names = styled.div`
  gap: 8px;
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 445px;
  height: 82px;
`;

const Bubble = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 80%;
  height: 127px;
  border-bottom: 1px solid #e6e6e6;
`;

const SmallText = styled.p`
  font-family: Nunito;
  font-weight: 400;
  font-size: 18px;
  text-align: center;
  color: #898989;
`;

const MainText = styled.h2`
  font-family: Nunito;
  font-weight: 500;
  font-size: 48px;
  text-align: center;
  margin-top: 120px;
`;

const Text = styled.h2`
  font-family: 28px;
`;

const Paragraph = styled.p`
  font-size: 18px;
`;

const Heading = styled.h1`
  font-size: 48px;
`;

const Icon = styled.img``;

const Button = styled.button`
  width: 190px;
  height: 57px;
  border-radius: 53px;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  border: none;
  gap: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 110px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const RightSide = styled.div`
  width: 100%;
  margin-left: 140px;
  gap: 15px;
  display: flex;
  align-items: center;
  flex-direction: column;
  border-radius: 36px;
  background-color: #ffffff;
  box-shadow: 0px 8px 16px 0px #00000014;
  box-shadow: 0px 0px 4px 0px #0000000a;
`;

const LeftSide = styled.div`
  width: 60%;
  color: #ffffff;
  font-family: Nunito;
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const PageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  padding-top: 40px;
  padding-left: 40px;

  display: flex;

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
    opacity: 0.04;
    pointer-events: none;
    mix-blend-mode: overlay;
  }
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: url(${noise});
    opacity: 0.04;
    pointer-events: none;
    mix-blend-mode: overlay;
  }
`;
