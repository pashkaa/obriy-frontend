import styled from "styled-components";

const Access = () => {
  return (
    <Container>
      <Content>В розробці</Content>
    </Container>
  );
};

export default Access;

const Content = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Jost;
  font-size: 24px;
`;

const Container = styled.div`
  height: 100%;
  margin: 30px 30px 30px 30px;
`;
