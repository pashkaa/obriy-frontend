import styled from "styled-components";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import BackButton from "../MainPage/BackButton/BackButton";
import Book from "../../assets/book.png";
import Flash from "../../assets/flash.png";
import Award from "../../assets/Award.png";
import Global from "../../assets/global.png";
import Doctor from "../../assets/Doctor1.png";
import StarImage from "../../assets/Star.png";
import { useState } from "react";
import DeclarationModal from "../DeclarationModal/DeclarationModal";

const DoctorPage = () => {
  const [openDeclaration, setOpenDeclaration] = useState<boolean>(false);

  return (
    <>
      <Header />

      <Container>
        <Wrapper>
          <LeftSide>
            <BackButton />
            <Paragraph>Основна iнформацiя</Paragraph>
            <InformationBox>
              <UpperBoxesContainer>
                <Box>
                  <BoxIcon src={Flash} />
                  11 років досвіду
                </Box>
                <Box>
                  <BoxIcon src={Book} />
                  Сімейний лікар
                </Box>
                <Box>
                  <BoxIcon src={Award} />
                  Приймає декларантів
                </Box>
              </UpperBoxesContainer>
              <DownsideBoxes>
                <BigBox>
                  Лікар загальної практики - сімейної медицини, сімейний  лікар
                  1 кваліфікаційної категорії
                </BigBox>
              </DownsideBoxes>
            </InformationBox>
            <ParagraphMargin>Професійне кредо</ParagraphMargin>
            <Text>
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa
              mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
              fringilla, mattis ligula consectetur, ultrices mauris. Maecenas
              vitae mattis tellus.
            </Text>
            <Gap />
            <ParagraphMargin>Послуги</ParagraphMargin>
            <UpperBoxes>
              <Box>
                Профілактика та діагностика захворювань у дітей i доросли
              </Box>
              <Box>Контроль лікування й обстежень</Box>
              <Box>Невідкладна медична допомога</Box>
              <Box>Імунопрофілактика пацієнтів</Box>
              <Box>Профілактика інфекцій</Box>
              <Box>Оцінка ризиків захворюваньs</Box>
              <Box>Індивідуальні програми обстеження та спостереження</Box>
            </UpperBoxes>
            <Gap />
            <ParagraphMargin>Освіта</ParagraphMargin>
            <Education>
              <ListElement>
                2007-2013 - ЛНМУ ім. Д. Галицького ,спеціальність лікувальна
                справа,
              </ListElement>
              <ListElement>
                2013-2015 - інтернатура за спеціальністю загальна практика -
                сімейна медицина
              </ListElement>
            </Education>
            <Gap />
            <ParagraphMargin>
              Стажування за кордоном, конференції та семінари
            </ParagraphMargin>
            <AdditionalInfo>
              <AdditionalElement>
                <AdditionalIcon src={Global} />
                <AdditionalText>
                  2000 - 2007 - Назва конверенція та інформація про неї
                </AdditionalText>
              </AdditionalElement>
              <AdditionalElement>
                <AdditionalIcon src={Global} />
                <AdditionalText>
                  2000 - 2007 - Назва конверенція та інформація про неї
                </AdditionalText>
              </AdditionalElement>
            </AdditionalInfo>
          </LeftSide>
          <RightSide>
            <RightUpperBox>
              <InfoBox>
                <DoctorImage src={Doctor}></DoctorImage>
                <DoctorInfo>
                  <Name>
                    Українець <br /> Iванна Iванiвна
                  </Name>
                  <Stars>
                    <Star src={StarImage} />
                    <Star src={StarImage} />
                    <Star src={StarImage} />
                    <Star src={StarImage} />
                    <Star src={StarImage} />
                  </Stars>
                  <Rating>Рейтинг: 4.9</Rating>
                  <Votes>Голосів: 10</Votes>
                </DoctorInfo>
              </InfoBox>
            </RightUpperBox>
            <RightDownsideBox>
              <Button onClick={() => setOpenDeclaration(true)}>
                Укласти декларацію
              </Button>
            </RightDownsideBox>
          </RightSide>
        </Wrapper>
      </Container>

      <DeclarationModal
        isOpen={openDeclaration}
        onClose={() => setOpenDeclaration(false)}
      />

      <Footer />
    </>
  );
};

export default DoctorPage;

const Votes = styled.p`
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 16px;
`;

const Rating = styled.p`
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 16px;
`;

const DoctorImage = styled.img`
  width: 157px;
  height: 203px;
  border-radius: 14px;
  border-width: 3px;
  border: 3px solid #ffffff;
`;

const Star = styled.img`
  width: 17px;
  height: 17px;
`;

const Stars = styled.div`
  display: flex;
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
`;

const DoctorInfo = styled.div`
  color: #fff;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const InfoBox = styled.div`
  display: flex;
`;

const Button = styled.button`
  width: 368px;
  height: 84px;
  border-radius: 61px;
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  border: none;
  margin-bottom: 15px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const RightDownsideBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const RightUpperBox = styled.div`
  padding-top: 20px;
`;

const Gap = styled.div`
  width: 100%;
  height: 1px;
  background-color: #e6e6e6;
`;

const AdditionalText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
`;

const AdditionalIcon = styled.img`
  width: 24px;
  height: 24px;
`;

const AdditionalElement = styled.div`
  display: flex;
  gap: 50px;
`;

const AdditionalInfo = styled.div`
  gap: 40px;
  display: flex;
  flex-direction: column;
  margin-bottom: 120px;
`;

const ListElement = styled.li`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  opacity: 0.5;
  margin-left: 15px;

  &::marker {
    font-size: 14px;
  }
`;

const Education = styled.ul`
  display: flex;
  gap: 35px;
  flex-direction: column;
  margin-bottom: 50px;
`;

const Text = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  opacity: 0.5;
  margin-top: 30px;
  margin-bottom: 50px;
`;

const BoxIcon = styled.img``;

const BigBox = styled.div`
  height: 65px;
  border-radius: 18px;
  background-color: #f8f8f8;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
`;

const Box = styled.div`
  padding: 20px;
  height: 65px;
  border-radius: 18px;
  background-color: #f8f8f8;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;

const DownsideBoxes = styled.div``;

const UpperBoxesContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  gap: 15px;
`;

const UpperBoxes = styled.div`
  display: flex;
  flex-wrap: wrap;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  gap: 15px;
  margin-bottom: 50px;
`;

const InformationBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 30px;
`;

const ParagraphMargin = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
  margin-top: 40px;
  margin-bottom: 50px;
`;

const Paragraph = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
`;

const RightSide = styled.div`
  width: 459px;
  height: 429px;
  border-radius: 25px;
  background: radial-gradient(
    262.37% 93.49% at 41.39% 68.16%,
    #17b8bb 0%,
    #13524f 100%
  );
  margin-right: 20px;
  margin-top: 20px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 30px;
`;

const LeftSide = styled.div`
  width: 760px;
`;

const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
`;
