import axios from "axios";

const API = import.meta.env.VITE_API_URL; 

export const createUser = (data) => axios.post(API, data);
export const verifyOtp = (data) => axios.post(`${API}/verify-otp`, data);
export const listUsers = () => axios.get(API);
export const updateUser = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteUser = (id) => axios.delete(`${API}/${id}`);
