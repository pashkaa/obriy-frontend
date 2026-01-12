import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const registerPatient = async (data: {
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
  password: string;
  confirmPassword?: string;
  city?: string;
  birthDate?: string;
}) => {
  const response = await axios.post(`${API_URL}/auth/register`, data);
  return response.data; // { access_token, user }
};

export const loginPatient = async (data: {
  phone: string;
  password: string;
}) => {
  const response = await axios.post(`${API_URL}/auth/login`, data);
  return response.data; // { access_token, user }
};
