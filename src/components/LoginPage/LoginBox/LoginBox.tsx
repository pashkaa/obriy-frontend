import { useState } from "react";
import styled from "styled-components";
import EyeIcon from "../../../assets/EyeIcon.png";
import UkraineFlag from "../../../assets/ukraine-flag.png";
import Google from "../../../assets/google.png";
import Bankid from "../../../assets/bankid.png";
import { useNavigate } from "react-router-dom";
import { loginPatient } from "../../../api/auth";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../../store/authSlice";

const Box = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginPatient({ phone: `+380${phone}`, password });

      dispatch(setCredentials({ token: res.access_token, user: res.user }));

      toast.success("Вхід успішний!");
      navigate("/");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Помилка при логіні");
    }
  };

  return (
    <Container>
      <MainText>Увiйдiть у свiй кабiнет</MainText>
      <LoginForm>
        <PhoneContainer>
          <Flag src={UkraineFlag} alt="UA" />
          <CountryCode>+380</CountryCode>
          <MobilePhone
            type="tel"
            maxLength={9}
            placeholder="Номер телефону"
            value={phone}
            onChange={(e) => {
              const onlyNumbers = e.target.value.replace(/\D/g, "");
              setPhone(onlyNumbers);
            }}
          />
        </PhoneContainer>
        <PasswordContainer>
          <Password
            name="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Icon
            src={EyeIcon}
            alt="toggle password"
            onClick={() => setShowPassword(!showPassword)}
          />
        </PasswordContainer>
        <ForgotPassword>
          <ForgotButton>Забув пароль?</ForgotButton>
        </ForgotPassword>
        <LoginButton type="button" onClick={handleLogin}>
          Увiйти
        </LoginButton>
      </LoginForm>
      <TextCenter>
        <Span onClick={() => navigate("/registration")}>Зареєстуйтесь</Span> або
        авторизайтеся одним із способів
      </TextCenter>
      <ButtonsContainer>
        <Button>
          <GoogleIcon src={Google} />
          <ButtonText>Google</ButtonText>
        </Button>
        <Button>
          <BankidIcon src={Bankid} />
        </Button>
      </ButtonsContainer>
      <TextCenter>Усі дані передаються захищеним з’єднанням</TextCenter>
    </Container>
  );
};

export default Box;

const BankidIcon = styled.img`
  width: 124px;
  height: 44px;
`;

const GoogleIcon = styled.img`
  width: 34px;
  height: 34px;
`;

const ButtonText = styled.p`
  @media (max-width: 768px) {
    width: 24px;
    height: 24px;
    display: none;
  }
`;

const Button = styled.button`
  width: 250px;
  height: 79px;
  border-radius: 24px;
  gap: 5px;
  angle: 0 deg;
  opacity: 1;
  border-width: 1px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  border: 2px solid #e6e6e6;

  @media (max-width: 768px) {
    min-width: 15%;
    font-size: 16px;
  }
`;

const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  margin-top: 50px;
`;

const LoginButton = styled.button`
  width: 368px;
  height: 84px;
  border-radius: 61px;
  padding-top: 30px;
  padding-right: 61px;
  padding-bottom: 30px;
  padding-left: 61px;
  gap: 10px;
  angle: 0 deg;
  opacity: 1;
  color: white;
  font-family: Jost;
  font-weight: 500;
  font-style: Medium;
  font-size: 20px;
  margin-top: 60px;
  border: none;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 50%
  );

  &: hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    width: 80%;
    display: flex;
    margin-top: 25px;
    align-items: center;
    justify-content: center;
  }
`;

const ForgotButton = styled.button`
  border: none;
  background: none;
  color: #3d9991;
  font-family: "Jost", sans-serif;
  font-size: 16px;
  cursor: pointer;
  text-align: center;
  &:hover {
    text-decoration: underline;
  }
`;

const ForgotPassword = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row-reverse;
`;

const Icon = styled.img`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

const Flag = styled.img`
  width: 24px;
  height: 24px;
  margin-right: 8px;

  @media (max-width: 390px) {
    width: 16px;
    height: 16px;
  }
`;

const CountryCode = styled.span`
  font-family: "Jost", sans-serif;
  font-weight: 500;
  margin-right: 8px;
  font-size: 22px;

  @media (max-width: 390px) {
    font-size: 18px;
  }
`;

const MobilePhone = styled.input`
  border: none;
  outline: none;
  width: 100%;
  font-family: "Jost", sans-serif;
  font-size: 18px;

  @media (max-width: 390px) {
    font-size: 16px;
  }
`;

const Password = styled.input`
  width: 100%;
  border: none;
  height: 40px;
  font-family: "Jost", sans-serif;
  font-size: 22px;
  padding: 5px 40px 5px 40px;
  border-bottom: 1px solid #e6e6e6;

  &:focus {
    border-bottom: 2px solid #3d9991;
    outline: none;
  }

  @media (max-width: 768px) {
    padding: 0;
    font-size: 18px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const PasswordContainer = styled.div`
  position: relative;
  margin-top: 30px;
  margin-bottom: 10px;
  width: 100%;
`;

const PhoneContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  border-bottom: 1px solid #e6e6e6;
  padding: 5px 40px;

  @media (max-width: 768px) {
    padding: 0;
  }
`;

const LoginForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;
`;

const Span = styled.span`
  color: #3d9991;

  &: hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const TextCenter = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  color: #898989;
  margin-top: 40px;
  text-align: center;
`;

const MainText = styled.h2`
  font-family: Jost;
  font-weight: 500;
  font-style: Medium;
  font-size: 32px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
`;

const Container = styled.div`
  width: 707px;
  height: 100%;
  background: #ffffff;
  border-radius: 36px;
  box-shadow: 0px 4px 40px rgba(0, 0, 0, 0.08);
  padding: 70px 50px 70px 50px;

  @media (max-width: 768px) {
    width: 90%;
    padding: 45px 35px 45px 35px;
  }
`;
