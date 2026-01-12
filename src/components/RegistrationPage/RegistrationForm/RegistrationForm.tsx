import { useState } from "react";
import styled from "styled-components";
import EyeIcon from "../../../assets/EyeIcon.png";
import UkraineFlag from "../../../assets/ukraine-flag.png";
import { toast } from "react-toastify";
import { setCredentials } from "../../../store/authSlice";
import { registerPatient } from "../../../api/auth";
import { useDispatch } from "react-redux";
import type { RegistrationData } from "../RegistrationBox/RegistrationBox";
import { useNavigate } from "react-router-dom";

type Props = {
  step: number;
  setStep: (step: number) => void;
  formData: RegistrationData;
  setFormData: (data: RegistrationData) => void;
};

const RegistrationForm = ({ step, setStep, formData, setFormData }: Props) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (step === 1) {
      if (!formData.phone || !formData.password || !formData.confirmPassword) {
        toast.error("Заповніть всі поля");
        return;
      }
      setStep(2);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Паролі не співпадають");
      return;
    }

    try {
      const res = await registerPatient({
        ...formData,
        phone: `+380${formData.phone}`,
      });

      dispatch(
        setCredentials({
          token: res.access_token,
          user: res.user,
        })
      );

      navigate("/");

      toast.success("Реєстрація успішна 🎉");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Помилка реєстрації");
    }
  };

  return (
    <Container onSubmit={handleSubmit}>
      {step === 1 && (
        <>
          <InputContainer>
            <Flag src={UkraineFlag} />
            <CountryCode>+380</CountryCode>
            <MobilePhone
              type="tel"
              inputMode="numeric"
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");

                if (value.length <= 9) {
                  setFormData({ ...formData, phone: value });
                }
              }}
            />
          </InputContainer>

          <PasswordContainer>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Придумайте пароль"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <Icon
              src={EyeIcon}
              onClick={() => setShowPassword(!showPassword)}
            />
          </PasswordContainer>

          <PasswordContainer>
            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Підтвердження пароля"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  confirmPassword: e.target.value,
                })
              }
            />
            <Icon
              src={EyeIcon}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          </PasswordContainer>
        </>
      )}

      {step === 2 && (
        <>
          <Input
            placeholder="Прізвище"
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
          />
          <Input
            placeholder="Імʼя"
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
          />
          <Input
            placeholder="По-батькові"
            onChange={(e) =>
              setFormData({ ...formData, middleName: e.target.value })
            }
          />
          <Label htmlFor="">Дата народження:</Label>
          <Input
            type="date"
            value={formData.birthDate}
            onChange={(e) =>
              setFormData({ ...formData, birthDate: e.target.value })
            }
            required
          />
          <Input
            placeholder="Місто проживання"
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />
        </>
      )}

      <LoginButton type="submit">
        {step === 1 ? "Далі" : "Зареєструватися"}
      </LoginButton>
    </Container>
  );
};

export default RegistrationForm;

const Label = styled.label`
  font-family: "Jost", sans-serif;
  font-size: 22px;
  color: #898989;
`;

const Container = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;

  @media (max-width: 768px) {
    margin-top: 25px;
  }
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
  margin-top: 40px;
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
  }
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
`;

const CountryCode = styled.span`
  font-family: "Jost", sans-serif;
  font-weight: 500;
  margin-right: 8px;
  font-size: 22px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const MobilePhone = styled.input`
  border: none;
  outline: none;
  width: 100%;
  font-family: "Jost", sans-serif;
  font-size: 22px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const Input = styled.input`
  width: 100%;
  border: none;
  height: 40px;
  font-family: "Jost", sans-serif;
  font-size: 22px;
  padding: 5px 40px 5px 40px;
  border-bottom: 1px solid #e6e6e6;
  margin-top: 10px;
  margin-bottom: 10px;
  text-align: center;

  &:focus {
    border-bottom: 2px solid #3d9991;
    outline: none;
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

  @media (max-width: 768px) {
    margin-top: 0px;
  }
`;

const InputContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  border-bottom: 1px solid #e6e6e6;
  padding: 5px 40px;
  margin-top: 30px;
  margin-bottom: 10px;
`;
