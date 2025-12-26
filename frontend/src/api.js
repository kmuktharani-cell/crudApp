import axios from 'axios';

const API_URL = 'http://127.0.0.1:5000/api/academics';



export const getAcademics = () => axios.get(API_URL);
export const createAcademic = (data) => axios.post(API_URL, data);
export const updateAcademic = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteAcademic = (id) => axios.delete(`${API_URL}/${id}`);
