import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { categoryApi } from "../../apis/categoryManagement";

// 🟢 Lấy tất cả danh mục
export const fetchCategories = createAsyncThunk("category/fetchAll", async () => {
  const res = await categoryApi.getAll();
  return res.data;
});

// 🟡 Thêm mới danh mục
export const addCategory = createAsyncThunk("category/add", async (data: any) => {
  const res = await categoryApi.add(data);
  return res.data;
});

// 🔵 Cập nhật danh mục
export const updateCategory = createAsyncThunk(
  "category/update",
  async ({ id, data }: { id: number; data: any }) => {
    const res = await categoryApi.update(id, data);
    return res.data;
  }
);

// 🔴 Xóa danh mục
export const deleteCategory = createAsyncThunk("category/delete", async (id: number) => {
  await categoryApi.delete(id);
  return id;
});

interface CategoryState {
  data: any[];
  filteredData: any[]; // 👉 dữ liệu sau khi lọc/tìm kiếm
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  data: [],
  filteredData: [],
  loading: false,
  error: null,
};

// 🧠 Slice quản lý danh mục
const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    // 🔍 Tìm kiếm theo tên danh mục
    searchCategory: (state, action) => {
      const keyword = action.payload.toLowerCase().trim();
      if (!keyword) {
        state.filteredData = state.data;
      } else {
        state.filteredData = state.data.filter((item) =>
          item.tenDanhMuc.toLowerCase().includes(keyword)
        );
      }
    },

    // 🧩 Lọc danh mục theo điều kiện (ví dụ: trạng thái, loại,...)
    filterCategory: (state, action) => {
      const { field, value } = action.payload;
      if (!value) {
        state.filteredData = state.data;
      } else {
        state.filteredData = state.data.filter((item) => item[field] === value);
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.filteredData = action.payload; // ✅ đồng bộ ban đầu
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
        state.error = "Không thể tải danh mục";
      })

      // --- THÊM ---
      .addCase(addCategory.fulfilled, (state, action) => {
        state.data.push(action.payload);
        state.filteredData.push(action.payload);
      })

      // --- CẬP NHẬT ---
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.data.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) state.data[index] = action.payload;
        state.filteredData = [...state.data];
      })

      // --- XÓA ---
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.data = state.data.filter((c) => c.id !== action.payload);
        state.filteredData = state.data;
      });
  },
});

// ✅ Xuất reducer & actions
export const { searchCategory, filterCategory } = categorySlice.actions;
export default categorySlice.reducer;
