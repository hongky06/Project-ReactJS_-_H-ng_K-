import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ProductApi } from "../../apis/ProductManagement";

// 🟢 Lấy toàn bộ sản phẩm
export const getProducts = createAsyncThunk("product/fetchAll", async () => {
  const res = await ProductApi.getAll();
  return res.data;
});

// 🟡 Thêm sản phẩm
export const addProduct = createAsyncThunk("product/add", async (data: any) => {
  const res = await ProductApi.add(data);
  return res.data;
});

// 🔵 Cập nhật sản phẩm
export const updateProduct = createAsyncThunk(
  "product/update",
  async ({ id, data }: { id: number; data: any }) => {
    const res = await ProductApi.update(id, data);
    return res.data;
  }
);

// 🔴 Xóa sản phẩm
export const deleteProduct = createAsyncThunk("product/delete", async (id: number) => {
  await ProductApi.delete(id);
  return id;
});

interface ProductState {
  data: any[];
  filteredData: any[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  data: [],
  filteredData: [],
  loading: false,
  error: null,
};

// 🧠 Slice quản lý sản phẩm
const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    // 🔍 Tìm kiếm sản phẩm theo tên
    searchProduct: (state, action) => {
      const keyword = action.payload.toLowerCase().trim();
      if (!keyword) {
        state.filteredData = state.data;
      } else {
        state.filteredData = state.data.filter((item) =>
          item.product_name.toLowerCase().includes(keyword)
        );
      }
    },

    // 🧩 Lọc sản phẩm theo điều kiện (VD: trạng thái, danh mục,...)
    filterProduct: (state, action) => {
      const { field, value } = action.payload;
      if (!value || value === "all") {
        state.filteredData = state.data;
      } else {
        state.filteredData = state.data.filter((item) => item[field] === value);
      }
    },
  },

  extraReducers: (builder) => {
    builder
      // --- LẤY TẤT CẢ ---
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.filteredData = action.payload; // ✅ đồng bộ khi load
      })
      .addCase(getProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Không thể tải danh sách sản phẩm";
      })

      // --- THÊM ---
      .addCase(addProduct.fulfilled, (state, action) => {
        state.data.push(action.payload);
        state.filteredData.push(action.payload);
      })

      // --- CẬP NHẬT ---
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.data.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state.data[index] = action.payload;
        state.filteredData = [...state.data];
      })

      // --- XÓA ---
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.data = state.data.filter((p) => p.id !== action.payload);
        state.filteredData = state.data;
      });
  },
});

// ✅ Xuất action & reducer
export const { searchProduct, filterProduct } = productSlice.actions;
export default productSlice.reducer;
