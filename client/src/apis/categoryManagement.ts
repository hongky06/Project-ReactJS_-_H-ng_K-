import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const categoryApi = {
  // Lấy toàn bộ danh mục
  getAll: () => axios.get(`${API_URL}/categories`),                   

  // Thêm mới
  add: (data: any) => axios.post(`${API_URL}/categories`, data),

  // Cập nhật
  update: (id: number, data: any) => axios.put(`${API_URL}/categories/${id}`, data),

  // Xóa
  delete: (id: number) => axios.delete(`${API_URL}/categories/${id}`),
};
export default categoryApi;

