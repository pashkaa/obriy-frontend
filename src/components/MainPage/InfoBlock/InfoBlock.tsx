import styled from "styled-components";
import Doctor1 from "../../../assets/Doctor1.png";
import Doctor2 from "../../../assets/Doctor2.png";
import Doctor3 from "../../../assets/Doctor3.png";
import Doctor4 from "../../../assets/Doctor4.png";
import Info from "./Info/Info";

const doctors = [
  {
    name: "Iванова Iванна Iванiвна",
    rating: 5.0,
    price: 600,
    specialization: "Лiкар загальної сiмейної практики",
    description:
      "Сертифiкований сiмейний лiкар iз досвiдом понад [X] рокiв у первиннiй медичнiй допомозi. Спецiалiзується на профiлактицi захворювань, веденнi хронiчних станi.",
    image: Doctor1,
    avaiableHours: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"],
  },
  {
    name: "Семенюк Юрiй Юрiйович",
    rating: 5.0,
    price: 600,
    specialization: "Кардiолог",
    description:
      "Сертифiкований сiмейний лiкар iз досвiдом понад [X] рокiв у первиннiй медичнiй допомозi. Спецiалiзується на профiлактицi захворювань, веденнi хронiчних станi.",
    image: Doctor2,
    avaiableHours: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"],
  },
  {
    name: "Українець Iванна Iванiвна",
    rating: 5.0,
    price: 600,
    specialization: "Ендокринолог",
    description:
      "Сертифiкований сiмейний лiкар iз досвiдом понад [X] рокiв у первиннiй медичнiй допомозi. Спецiалiзується на профiлактицi захворювань, веденнi хронiчних станi.",
    image: Doctor3,
    avaiableHours: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"],
  },
  {
    name: "Медик Ольга Iванiвна",
    rating: 5.0,
    price: 600,
    specialization: "Терапевт",
    description:
      "Сертифiкований сiмейний лiкар iз досвiдом понад [X] рокiв у первиннiй медичнiй допомозi. Спецiалiзується на профiлактицi захворювань, веденнi хронiчних станi.",
    image: Doctor4,
    avaiableHours: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"],
  },
];

const InfoBlock = () => {
  return (
    <Container>
      {doctors.map((el, index) => {
        return <Info key={index} doctor={el} />;
      })}
      <Pagination>
        <Square>1</Square>
        <Square>2</Square>
        ...
        <Square>3</Square>
      </Pagination>
    </Container>
  );
};

export default InfoBlock;

const Square = styled.div`
  width: 63px;
  height: 63px;
  border-radius: 15px;
  background-color: #f8f8f8;
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Pagination = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 40px;
  margin-bottom: 120px;
`;

const Container = styled.div``;
