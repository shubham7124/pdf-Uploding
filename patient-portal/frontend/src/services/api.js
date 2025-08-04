import axios from 'axios';
const API = 'http://localhost:5000/documents';

export const uploadFile = async (file) => {
  const form = new FormData();
  form.append('file', file);
  await axios.post(`${API}/upload`, form);
};

export const getFiles = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const downloadFile = async (id) => {
  const res = await axios.get(`${API}/${id}`, { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'file.pdf');
  document.body.appendChild(link);
  link.click();
};

export const deleteFile = async (id) => {
  await axios.delete(`${API}/${id}`);
};
