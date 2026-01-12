import styled from "styled-components";
import { Logo, LogoName } from "../DeclarativePage/DeclarativePage";
import HeaderContainer from "../HeaderContainer/HeaderContainer";
import Inside from "../../assets/Inside.png";
import Heart from "../../assets/Heart.png";
import { useState } from "react";
import Export from "../../assets/Export.png";
import Paper from "../../assets/Paper.png";

const DeclarationDiagonstics = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isUploaded, setIsUploaded] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setFile(null);
    setIsUploaded(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) setFile(droppedFile);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    // тут пізніше буде fetch на бекенд
    await new Promise((r) => setTimeout(r, 1000)); // імітація

    setIsUploaded(true);
  };

  return (
    <Container>
      <HeaderContainer />
      <Content>
        <MainContent>
          <Text>Діагностика та Спеціальні Послуги</Text>
          <Box>
            <Icon src={Inside} />
            <TextBox>
              <InsideText>Опис медичних зображень (КТ/МРТ)</InsideText>
              <InsideDownText>Платна послуга</InsideDownText>
            </TextBox>
            <Button onClick={openModal}>Завантажити КТ/МРТ</Button>
          </Box>
          <Box>
            <Icon src={Heart} />
            <TextBox>
              <InsideText>Stetophone (Віддалена аускультація)</InsideText>
              <InsideDownText>Платна послуга</InsideDownText>
            </TextBox>
            <Button onClick={openModal}>Завантажити дані аускультації</Button>
          </Box>
        </MainContent>
        <FooterContainer>
          <SideContainer>
            <Logo></Logo>
            <LogoName>Обрій</LogoName>
          </SideContainer>
          <Rules>Obriy. Усі права захищені © 2026</Rules>
          <Policy>Політика конфіденційності</Policy>
        </FooterContainer>
      </Content>

      {isModalOpen && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            {!isUploaded ? (
              <>
                <CloseButton onClick={closeModal}>&times;</CloseButton>

                <ModalHeading>Завантажте результати дослідження</ModalHeading>
                <ModalParagraph>
                  Перетягніть сюди файл або виберіть його з пристрою.
                  <br />
                  Ми збережемо їх у вашій картці пацієнта.
                </ModalParagraph>

                <Choose onDrop={handleDrop} onDragOver={handleDragOver}>
                  {!file ? (
                    <>
                      <ChouseText>Choose file or Drag & Drop Here</ChouseText>
                      <ChouseMiniText>Maximum 10 MB file size</ChouseMiniText>

                      <input
                        type="file"
                        hidden
                        id="fileInput"
                        onChange={handleFileChange}
                      />

                      <label
                        htmlFor="fileInput"
                        style={{ cursor: "pointer", color: "#3d9991" }}
                      >
                        Вибрати файл
                      </label>

                      <ChouseBox>
                        <BoxText>Supported formats:</BoxText>
                        <BoxItem>JPG</BoxItem>
                        <BoxItem>JPEG</BoxItem>
                        <BoxItem>PNG</BoxItem>
                        <BoxItem>PDF</BoxItem>
                      </ChouseBox>
                    </>
                  ) : (
                    <>
                      <ChouseText>Обраний файл:</ChouseText>
                      <strong>{file.name}</strong>
                      <ChouseMiniText>
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </ChouseMiniText>
                    </>
                  )}
                </Choose>

                <ModalButton onClick={handleUpload} disabled={!file}>
                  <ButtonIcon src={Export} />
                  <ButtonText>Завантажити</ButtonText>
                </ModalButton>
              </>
            ) : (
              <>
                <SuccessImage src={Paper} />
                <ModalSuccess>Результати отримано!</ModalSuccess>
                <ModalParagraph>
                  Ваші результати успішно завантажено. Лікар перегляне
                  дослідження та додасть
                  <br /> опис найближчим часом. Ви отримаєте сповіщення, щойно
                  висновок буде готовий.
                </ModalParagraph>

                <ModalButton onClick={closeModal}>
                  <ButtonText>Закрити</ButtonText>
                </ModalButton>
              </>
            )}
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default DeclarationDiagonstics;

const ModalSuccess = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 48px;
`;

const SuccessImage = styled.img`
  width: 186px;
  height: 186px;
`;

const BoxItem = styled.div`
  width: 60px;
  height: 42px;
  border-radius: 9px;
  background-color: #f4f4f4;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BoxText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #898989;
`;

const ChouseBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ChouseMiniText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #898989;
`;

const ChouseText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 18px;
`;

const ButtonText = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  color: #ffffff;
`;

const ButtonIcon = styled.img``;

const ModalButton = styled.button`
  border: none;
  width: 292px;
  height: 84px;
  border-radius: 61px;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 100%
  );
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;

  &:hover {
    cursor: pointer;
    border: 1px solid #574949ff;
  }
`;

const Choose = styled.div`
  width: 808px;
  height: 269px;
  border-radius: 60px;
  background-color: #f9f9f980;
  border: 2px dashed #d7d7d7;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  justify-content: center;
`;

const ModalParagraph = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 18px;
  text-align: center;
  color: #898989;
`;

const ModalHeading = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-size: 28px;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  border: none;
  background: none;
  font-size: 24px;
  cursor: pointer;
`;

const ModalContent = styled.div`
  width: 996px;
  height: 775px;
  border-radius: 36px;
  background: #fff;
  padding: 30px;
  border-radius: 20px;
  position: relative;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-direction: column;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Button = styled.button`
  width: 219px;
  height: 63px;
  border: none;
  font-size: 18px;
  color: #3d9991;
  font-weight: 400;
  font-family: Jost;
  text-align: center;
  border-radius: 40px;
  background-color: #deeeec;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const InsideDownText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #898989;
`;

const InsideText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 18px;
`;

const TextBox = styled.div``;

const Icon = styled.img`
  width: 47px;
  height: 50px;
`;

const Box = styled.div`
  width: 682px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  border-bottom: 1px solid #e6e6e6;
`;

const Text = styled.h1`
  font-family: Nunito;
  font-weight: 500;
  font-size: 28px;
`;

const Policy = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  color: #fff;
`;

const Rules = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #fff;
`;

const SideContainer = styled.div`
  display: flex;
  gap: 30px;
`;

const FooterContainer = styled.div`
  width: 100%;
  height: 87px;
  border-radius: 21px;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 60%
  );
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const MainContent = styled.div`
  flex: 1;
  border-radius: 21px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  padding-left: 30px;
`;

const Content = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1;
  border-radius: 36px;
  background-color: #fff;
`;
