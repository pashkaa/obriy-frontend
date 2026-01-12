import styled from "styled-components";
import Flash from "../../../../assets/Flash.png";
import StarImage from "../../../../assets/Star.png";

type DoctorType = {
  name: string;
  rating: number;
  price: number;
  specialization: string;
  description: string;
  image: string;
  avaiableHours: string[];
};

type InfoProps = {
  doctor: DoctorType;
};

const Info: React.FC<InfoProps> = ({ doctor }) => {
  const { name, rating, specialization, description, image, avaiableHours } =
    doctor;

  return (
    <>
      <Container>
        <ProfileImage>
          <Image src={image} />
        </ProfileImage>

        <InformationBlock>
          <InfoWrapper>
            <UpperContainer>
              <Name>{name}</Name>
              <Rating>
                <RatingStars>
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} src={StarImage} />
                  ))}
                </RatingStars>
                <RatingNumber> {rating.toFixed(1)}</RatingNumber>
              </Rating>
            </UpperContainer>

            <Specialization>{specialization}</Specialization>
            <Specialization>
              Досвід 4 роки, <ThunderIcon src={Flash} /> Приймає декларації
            </Specialization>
          </InfoWrapper>

          <Description>{description}</Description>

          <AvaiableHours>
            {avaiableHours.map((hour) => (
              <Hour key={hour}>{hour}</Hour>
            ))}
          </AvaiableHours>
        </InformationBlock>

        <Order>
          <Button>Укласти декларацію</Button>
        </Order>
      </Container>

      <MobileContainer>
        <UpperSide>
          <LeftSide>
            <ProfileImage>
              <Image src={image} />
            </ProfileImage>
          </LeftSide>

          <RightSide>
            <InformationBlock>
              <InfoWrapper>
                <UpperContainer>
                  <Name>{name}</Name>
                  <Rating>
                    <RatingStars>
                      {Array.from({ length: rating }).map((_, i) => (
                        <Star key={i} src={StarImage} />
                      ))}
                    </RatingStars>
                    <RatingNumber> {rating.toFixed(1)}</RatingNumber>
                  </Rating>
                </UpperContainer>

                <Specialization>{specialization}</Specialization>
                <Specialization>
                  Досвід 4 роки, <ThunderIcon src={Flash} /> Приймає декларації
                </Specialization>
              </InfoWrapper>
            </InformationBlock>
          </RightSide>
        </UpperSide>

        <BottomSide>
          <Description>{description}</Description>

          <AvaiableHours>
            Сьогодні:
            {avaiableHours.map((hour) => (
              <Hour key={hour}>{hour}</Hour>
            ))}
          </AvaiableHours>

          <Order>
            <Button>Укласти декларацію</Button>
          </Order>
        </BottomSide>
      </MobileContainer>
    </>
  );
};

export default Info;

const RightSide = styled.div`
  padding-bottom: 10px;
`;

const LeftSide = styled.div``;

const UpperSide = styled.div`
  display: flex;
`;

const BottomSide = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin-bottom: 40px;
`;

const MobileContainer = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    width: 100%;
    flex-direction: column;
  }
`;

const ThunderIcon = styled.img`
  width: 24px;
  height: 24px;
  margin-left: 10px;
  margin-right: 10px;
`;

const Button = styled.button`
  width: 260px;
  height: 63px;
  background-color: #deeeec;
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;
  border-radius: 40px;
  text-align: center;
  border: none;
  color: #3d9991;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    width: 330px;
  }
`;

const Order = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const RatingStars = styled.div`
  display: flex;
  gap: 5px;
`;

const RatingNumber = styled.p`
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 16px;
  line-height: 100%;
  color: #898989;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const Star = styled.img`
  width: 17px;
  height: 17px;

  @media (max-width: 768px) {
    width: 14px;
    height: 14px;
  }
`;

const InfoWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  gap: 10px;
`;

const Hour = styled.div`
  width: 117px;
  height: 63px;
  border-radius: 12px;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Jost;
  font-weight: 300;
  font-style: Light;
  font-size: 16px;

  @media (max-width: 768px) {
    width: 66px;
    height: 41px;
  }
`;

const AvaiableHours = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    margin-top: 20px;
    margin-bottom: 20px;
    font-family: Nunito;
    flex-wrap: wrap;
  }
`;

const Description = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Specialization = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;
  color: #898989;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const Rating = styled.div`
  display: flex;
  gap: 15px;
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 500;
  font-style: Medium;
  font-size: 28px;
  line-height: 100%;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const UpperContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 768px) {
    font-size: 20px;
    flex-direction: column;
    align-items: flex-start;
  }
`;

const InformationBlock = styled.div`
  width: 100%;
  margin-left: 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 768px) {
    width: auto;
  }
`;

const Image = styled.img`
  @media (max-width: 768px) {
    width: 79px;
    height: 98px;
  }
`;

const ProfileImage = styled.div`
  @media (max-width: 768px) {
    width: 79px;
    height: 98px;
  }
`;

const Container = styled.div`
  width: 100%;
  height: 326px;
  border-top: 1px solid #e6e6e6;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  padding: 40px 20px 40px 20px;

  @media (max-width: 768px) {
    display: none;
  }
`;
