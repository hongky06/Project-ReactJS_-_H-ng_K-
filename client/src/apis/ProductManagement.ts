import axios from "axios";

const host =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "http://192.168.1.5:3000";

export const ProductApi = {
  // 🟢 Lấy danh sách sản phẩm
  getAll: () => axios.get(`${host}/products`),


  add: (data: any) => axios.post(`${host}/products`, data),

  // 🔵 Cập nhật sản phẩm
  update: (id: number, data: any) => axios.put(`${host}/products/${id}`, data),

  // 🔴 Xóa sản phẩm
  delete: (id: number) => axios.delete(`${host}/products/${id}`),
};
