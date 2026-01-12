import styled from "styled-components";
import { Logo, LogoName } from "../DeclarativePage/DeclarativePage";
import HeaderContainer from "../HeaderContainer/HeaderContainer";
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const DeclarationComplaints = () => {
  const [complaints, setComplaints] = useState<
    { id: number; description: string; createdAt: string }[]
  >([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newComplaint, setNewComplaint] = useState("");

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const userId = 1;
        const res = await axios.get(`${API_URL}/complaints/user/${userId}`);
        setComplaints(res.data);
      } catch (err) {
        console.error("Помилка при завантаженні скарг:", err);
      }
    };

    fetchComplaints();
  }, []);

  const submitComplaint = async () => {
    if (!newComplaint) return;

    try {
      const userId = 1;
      const res = await axios.post(`${API_URL}}/complaints`, {
        description: newComplaint,
        userId,
      });

      setComplaints((prev) => [...prev, res.data]);

      setNewComplaint("");
      setIsModalOpen(false);
    } catch (err) {
      console.error("Помилка при створенні скарги:", err);
    }
  };

  const makeComplaint = () => {
    submitComplaint();
    closeModal();
  };

  return (
    <Container>
      <HeaderContainer />
      <Content>
        <MainContent>
          <Heading>
            <HeadingText>Ваші скарги</HeadingText>
            <Button onClick={openModal}>Подати скаргу</Button>
          </Heading>

          {complaints.length > 0 ? (
            <ComplaintsList>
              {complaints.map((c) => (
                <ComplaintItem key={c.id}>
                  <p>{c.description}</p>
                  <small>{new Date(c.createdAt).toLocaleString()}</small>
                </ComplaintItem>
              ))}
            </ComplaintsList>
          ) : (
            <Empty>Нема жодних скарг</Empty>
          )}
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
            <CloseButton onClick={closeModal}>&times;</CloseButton>
            <ModalHeading>Подати скаргу</ModalHeading>
            <ModalText>
              Ми хочемо, щоб ваш досвід був комфортним.
              <br />
              Опишіть проблему, i ми розглянемо її найближчим часом
            </ModalText>
            <Inputs>
              <Input
                placeholder="Опишіть вашу проблему"
                value={newComplaint}
                onChange={(e) => setNewComplaint(e.target.value)}
              />
            </Inputs>
            <ModalSmallText>
              Підтверджуючи, ви погоджуєтесь із{" "}
              <Span>умовами користування</Span> та
              <br />
              <Span>політикою конфіденційності</Span>
            </ModalSmallText>
            <DiscardButton onClick={makeComplaint}>Подати скаргу</DiscardButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default DeclarationComplaints;

const ComplaintsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ComplaintItem = styled.div`
  padding: 15px 20px;
  border-radius: 16px;
  background-color: #f4f4f4;
  font-family: Jost;

  p {
    margin: 0;
    font-size: 18px;
  }

  small {
    color: #898989;
  }
`;

const Empty = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-family: Nunito;
`;

const Span = styled.span`
  color: #3d9991;
  text-decoration: underline;
`;

const ModalSmallText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  text-align: center;
  color: #898989;
`;

const Input = styled.input`
  width: 589px;
  height: 84px;
  padding-top: 30px;
  padding-right: 40px;
  padding-bottom: 30px;
  padding-left: 40px;
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  border: none;
  border-bottom: 1px solid #e6e6e6;

  &:focus {
    outline: none;
  }
`;

const Inputs = styled.div`
  display: flex;
  flex-direction: column;
`;

const ModalText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 18px;
  color: #898989;
`;

const ModalHeading = styled.h1`
  font-family: Jost;
  font-weight: 500;
  font-size: 48px;
`;

const DiscardButton = styled.button`
  color: white;
  width: 292px;
  height: 84px;
  border-radius: 61px;
  font-family: Jost;
  font-weight: 500;
  font-size: 20px;
  border: none;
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

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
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

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  border: none;
  background: none;
  font-size: 24px;
  cursor: pointer;
`;

const Button = styled.button`
  width: 217px;
  height: 53px;
  border-radius: 40px;
  border: none;
  background-color: #ff7f7f;
  color: white;
  font-size: 18px;
  font-family: Jost;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const HeadingText = styled.p`
  font-family: Nunito;
  font-weight: 500;
  font-size: 28px;
`;

const Heading = styled.div`
  display: flex;
  width: 100%;
  height: 80px;
  align-items: center;
  justify-content: space-between;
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
  padding-left: 30px;
  padding-right: 30px;
  display: flex;
  flex-direction: column;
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
