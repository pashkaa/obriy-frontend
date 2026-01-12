import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import type { RootState } from "../../store/store";
import ProfileImage from "../../assets/ProfileImage.png";
import Edit_Profile from "../../assets/Edit_Profile.png";
import { useEffect, useState } from "react";
import { setCredentials } from "../../store/authSlice";

const API_URL = import.meta.env.VITE_API_URL;

const ChangeProfile = () => {
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    middleName: "",
    birthDate: "",
    phone: "",
    city: "",
    email: "",
    avatar: "",
    gender: "",
  });

  const saveChanges = async () => {
    if (!user) return;

    const res = await fetch(`${API_URL}/users/${user.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(formData),
    });

    const updatedUser = await res.json();

    dispatch(
      setCredentials({
        token: localStorage.getItem("token")!,
        user: updatedUser,
      })
    );
  };

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        middleName: user.middleName || "",
        birthDate: String(user.birthDate) || "",
        phone: user.phone || "",
        city: user.city || "",
        email: user.email || "",
        avatar: user.avatar || "",
        gender: user.gender || "",
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Container>
      <Heading>
        <Avatar src={ProfileImage} />
        <ChangeButton
          onClick={async () => {
            if (isEditing) {
              await saveChanges();
            }
            setIsEditing(!isEditing);
          }}
          $isEditing={isEditing}
        >
          {!isEditing && <Icon src={Edit_Profile} />}
          {isEditing ? "Зберегти зміни" : "Редагувати дані"}
        </ChangeButton>
      </Heading>
      <Content>
        <LeftSide>
          <Text>Особисті дані</Text>
          <Data>
            <Stable>Прізвище</Stable>

            {isEditing ? (
              <Input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            ) : (
              <Unstable>{user?.lastName}</Unstable>
            )}
          </Data>
          <Data>
            <Stable>Імʼя</Stable>

            {isEditing ? (
              <Input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
            ) : (
              <Unstable>{user?.firstName}</Unstable>
            )}
          </Data>
          <Data>
            <Stable>По-батькові</Stable>
            {isEditing ? (
              <Input
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
              />
            ) : (
              <Unstable>{user?.middleName}</Unstable>
            )}
          </Data>
          <Data>
            <Stable>Дата народження</Stable>
            <Unstable>
              {isEditing ? (
                <Input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate.slice(0, 10)}
                  onChange={handleChange}
                />
              ) : (
                <Unstable>
                  {user?.birthDate
                    ? new Date(user.birthDate).toLocaleDateString("uk-UA", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })
                    : "-"}
                </Unstable>
              )}
            </Unstable>
          </Data>
          <Gender>
            <GenderStable>Стать</GenderStable>
            {isEditing ? (
              <Select
                name="gender"
                value={formData.gender}
                onChange={handleSelectChange}
              >
                <option value="">Виберіть стать</option>
                <option value="Чоловік">Чоловік</option>
                <option value="Жінка">Жінка</option>
                <option value="Інше">Інше</option>
              </Select>
            ) : (
              <GenderUnstable>{user?.gender}</GenderUnstable>
            )}
          </Gender>
        </LeftSide>
        <RightSide>
          <Text>Контактні дані</Text>
          <Data>
            <Stable>Телефон</Stable>
            {isEditing ? (
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            ) : (
              <Unstable>{user?.phone}</Unstable>
            )}{" "}
          </Data>
          <Data>
            <Stable>Email</Stable>
            {isEditing ? (
              <Input
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            ) : (
              <Unstable>{user?.email}</Unstable>
            )}
          </Data>
          <Data>
            <Stable>Місто</Stable>
            {isEditing ? (
              <Input
                name="city"
                value={formData.city}
                onChange={handleChange}
              />
            ) : (
              <Unstable>{user?.city}</Unstable>
            )}
          </Data>
        </RightSide>
      </Content>
    </Container>
  );
};

export default ChangeProfile;

const Select = styled.select`
  width: 250px;
  height: 40px;
  font-family: Jost;
  font-size: 16px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  padding: 0 10px;
  margin-right: 30px;
  background-color: #fff;
  color: #212121;
`;

const Input = styled.input`
  width: 250px;
  height: 40px;
  font-family: Jost;
  font-size: 16px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  padding: 0 10px;
`;

const GenderUnstable = styled.span``;

const GenderStable = styled.span``;

const Gender = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  display: flex;
  width: 430px;
  height: 50px;
  margin-top: 30px;
`;

const Unstable = styled.span`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  color: #212121;
`;

const Stable = styled.span`
  width: 120px;
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  margin-left: 30px;
  color: #898989;
`;

const Data = styled.div`
  width: 430px;
  height: 84px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
`;

const Text = styled.h2`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
`;

const RightSide = styled.div`
  width: 50%;
  margin-left: 30px;
`;

const LeftSide = styled.div`
  width: 50%;
  height: 100%;
  border-right: 1px solid #e6e6e6;
`;

const Content = styled.div`
  margin-top: 40px;
  display: flex;
`;

const Icon = styled.img`
  width: 15px;
  height: 17px;
`;

const ChangeButton = styled.button<{ $isEditing: boolean }>`
  width: 217px;
  height: 53px;
  border-radius: 40px;
  background: ${({ $isEditing }) =>
    $isEditing
      ? `radial-gradient(
          100% 719.73% at 50% 100%,
          #17b8bb 0%,
          #113d39 100%
        )`
      : "#deeeec"};

  color: ${({ $isEditing }) => ($isEditing ? "#ffffff" : "#3d9991")};

  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border: none;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const Avatar = styled.img`
  width: 85px;
  height: 85px;
`;

const Heading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Container = styled.div`
  height: 100%;
  margin: 30px 30px 30px 30px;
`;
