import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import type { RootState } from "../../store/store";
import ProfileImage from "../../assets/ProfileImage.png";
import Edit_Profile from "../../assets/Edit_Profile.png";
import { useEffect, useState } from "react";
import { setCredentials } from "../../store/authSlice";

const API_URL = import.meta.env.VITE_API_URL;

const HealthHistory = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  type HealthField = "chronicDiseases" | "allergies" | "medications";

  const [formData, setFormData] = useState<Record<HealthField, string[]>>({
    chronicDiseases: [],
    allergies: [],
    medications: [],
  });

  const [newItem, setNewItem] = useState({
    chronic: "",
    allergy: "",
    medication: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        chronicDiseases: user.chronicDiseases || [],
        allergies: user.allergies || [],
        medications: user.medications || [],
      });
    }
  }, [user]);

  const handleAdd = (field: HealthField) => {
    const key =
      field === "chronicDiseases"
        ? "chronic"
        : field === "allergies"
          ? "allergy"
          : "medication";
    if (newItem[key]) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...prev[field], newItem[key]],
      }));
      setNewItem((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const handleRemove = (field: HealthField, index: number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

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

  return (
    <Container>
      <Heading>
        <Avatar src={ProfileImage} />
        <ChangeButton
          onClick={async () => {
            if (isEditing) await saveChanges();
            setIsEditing(!isEditing);
          }}
          $isEditing={isEditing}
        >
          {!isEditing && <Icon src={Edit_Profile} />}
          {isEditing ? "Зберегти зміни" : "Редагувати дані"}
        </ChangeButton>
      </Heading>

      <Content>
        {(["chronicDiseases", "allergies", "medications"] as HealthField[]).map(
          (field) => (
            <Area key={field}>
              <Text>
                {field === "chronicDiseases"
                  ? "Хронічні захворювання"
                  : field === "allergies"
                    ? "Алергії"
                    : "Прийом важливих ліків"}
              </Text>
              <Bubbles>
                {formData[field].length ? (
                  formData[field].map((item: string, idx: number) => (
                    <Buble key={idx}>
                      {item}
                      {isEditing && (
                        <RemoveButton onClick={() => handleRemove(field, idx)}>
                          ×
                        </RemoveButton>
                      )}
                    </Buble>
                  ))
                ) : (
                  <EmptyBuble>Немає</EmptyBuble>
                )}
                {isEditing && (
                  <AddRow>
                    <AddInput
                      value={
                        field === "chronicDiseases"
                          ? newItem.chronic
                          : field === "allergies"
                            ? newItem.allergy
                            : newItem.medication
                      }
                      onChange={(e) => {
                        const key =
                          field === "chronicDiseases"
                            ? "chronic"
                            : field === "allergies"
                              ? "allergy"
                              : "medication";
                        setNewItem((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }));
                      }}
                    />
                    <AddButton onClick={() => handleAdd(field)}>
                      Додати
                    </AddButton>
                  </AddRow>
                )}
              </Bubbles>
            </Area>
          )
        )}
      </Content>
    </Container>
  );
};

export default HealthHistory;

/* Styled Components */
const AddRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
`;

const AddInput = styled.input`
  width: 150px;
  padding: 5px 10px;
`;

const AddButton = styled.button`
  padding: 5px 10px;
  border-radius: 6px;
  border: none;
  background-color: #3d9991;
  color: white;
  cursor: pointer;
`;

const RemoveButton = styled.button`
  margin-left: 10px;
  background: none;
  border: none;
  font-weight: bold;
  cursor: pointer;
  color: red;
`;

const EmptyBuble = styled.div`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  text-align: center;
  color: #898989;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Bubbles = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Buble = styled.div`
  width: fit-content;
  padding: 0 15px;
  height: 40px;
  border-radius: 18px;
  background-color: #f8f8f8;
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  display: flex;
  align-items: center;
`;

const Text = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  margin-bottom: 10px;
`;

const Area = styled.div`
  width: 33%;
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
  margin: 30px;
`;
