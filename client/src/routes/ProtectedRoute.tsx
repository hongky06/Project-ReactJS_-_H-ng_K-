// 📦 Import các thư viện cần thiết
import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";

/*
  🧠 Giải thích:
  - Đây là một "Route bảo vệ" (Protected Route).
  - Nó kiểm tra xem người dùng đã đăng nhập hay chưa (thông qua token).
  - Nếu CHƯA đăng nhập → chuyển hướng về trang /login.
  - Nếu ĐÃ đăng nhập → cho phép hiển thị component con (children).
*/

// 🧩 Định nghĩa kiểu props mà component này nhận vào
// `children` là thành phần con (ví dụ: <CategoryManagement />)
interface ProtectedRouteProps {
  children: JSX.Element;
}


export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  // 🔍 Lấy token từ localStorage (token được lưu sau khi đăng nhập thành công)
  const token = localStorage.getItem("token");

  /*
    🧩 Logic hoạt động:
    - Nếu có token → trả về `children` (tức là hiển thị trang con)
    - Nếu KHÔNG có token → chuyển hướng (redirect) về trang /login
    - Thuộc tính `replace` giúp xóa lịch sử điều hướng cũ, tránh việc
      người dùng bấm "Back" để quay lại trang quản lý sau khi bị đá ra.
  */
  return token ? children : <Navigate to="/login" replace />;
}

/*
  ✅ Tóm tắt:
  ProtectedRoute đóng vai trò như một "cửa bảo vệ" cho các trang quản lý.
  Nếu người dùng chưa đăng nhập (chưa có token trong localStorage),
  họ sẽ không thể truy cập vào các trang này mà sẽ bị tự động chuyển về /login.

  💡 Cách dùng ví dụ trong file route.tsx:

  import ProtectedRoute from "../components/ProtectedRoute";
  import CategoryManagement from "../pages/CategoryManagement";

  const routes = [
    { path: "/login", element: <Login /> },
    {
      path: "/categoryManagement",
      element: (
        <ProtectedRoute>
          <CategoryManagement />
        </ProtectedRoute>
      ),
    },
  ];

  Khi đó:
  - Nếu có token → vào được CategoryManagement.
  - Nếu không có token → tự động chuyển hướng về /login.
*/
