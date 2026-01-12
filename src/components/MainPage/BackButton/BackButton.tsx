import styled from "styled-components";
import Left from "../../../assets/Left.png";

const BackButton = () => {
  return (
    <Container>
      <BackIcon src={Left} />
      <BackText>Повернутися</BackText>
    </Container>
  );
};

export default BackButton;

const BackText = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
`;

const BackIcon = styled.img`
  width: 24px;
  height: 24px;
`;

const Container = styled.button`
  display: flex;
  width: 190px;
  height: 57px;
  border-radius: 53px;
  align-items: center;
  gap: 15px;
  justify-content: center;
  border: none;
  margin-top: 20px;
  margin-bottom: 40px;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;
