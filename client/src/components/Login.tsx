import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { notification } from "antd";

export default function Login() {
  const navigate = useNavigate();

  const [api, contextHolder] = notification.useNotification();

  const openSuccess = () => {
    api.success({
      message: "Đăng nhập thành công 🎉",
      description: "Đang chuyển đến trang quản lý...",
      placement: "topRight",
    });
  };

  const openError = (msg: string) => {
    api.error({
      message: "Đăng nhập thất bại ❌",
      description: msg,
      placement: "topRight",
    });
  };

  // 🧠 State
  const [danhSachTaiKhoan, setDanhSachTaiKhoan] = useState<any[]>([]);
  const [emailDangNhap, setEmailDangNhap] = useState("");
  const [matKhauDangNhap, setMatKhauDangNhap] = useState("");
  const [thongBaoLoi, setThongBaoLoi] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setDanhSachTaiKhoan(res.data))
      .catch((err) => console.error("Lỗi khi lấy danh sách users:", err));
  }, []);

  // 🔹 Xử lý đăng nhập
  const xuLyDangNhap = (suKien: React.FormEvent) => {
    suKien.preventDefault();

    if (!emailDangNhap.trim()) {
      openError("Thiếu email đăng nhập!");
      return;
    }

    if (!matKhauDangNhap.trim()) {
      openError("Thiếu mật khẩu!");
      return;
    }

    const taiKhoanHopLe = danhSachTaiKhoan.find(
      (nguoiDung) =>
        nguoiDung.email === emailDangNhap &&
        nguoiDung.password === matKhauDangNhap
    );

    if (taiKhoanHopLe) {
      localStorage.setItem("token", "user_logged_in"); // ✅ Lưu token
      openSuccess();
      setTimeout(() => navigate("/statistics"), 1500);
    } else {
      openError("Sai thông tin đăng nhập!");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
      }}
    >
      {contextHolder}

      <div
        style={{
          width: "380px",
          backgroundColor: "#fff",
          padding: "40px 32px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          textAlign: "left",
        }}
      >
        {/* Tiêu đề */}
        <h1
          style={{
            fontSize: "28px",
            fontWeight: 700,
            marginBottom: "8px",
            textAlign: "center",
          }}
        >
          Đăng nhập
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "#6b7280",
            marginBottom: "24px",
            textAlign: "center",
          }}
        >
          Đăng nhập tài khoản để sử dụng hệ thống quản lý.
        </p>

        {/* Form */}
        <form onSubmit={xuLyDangNhap}>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 500,
              marginBottom: "6px",
            }}
          >
            Email
          </label>
          <input
            type="text"
            placeholder="Nhập email"
            value={emailDangNhap}
            onChange={(e) => {
              setEmailDangNhap(e.target.value);
              if (thongBaoLoi && e.target.value.trim() !== "")
                setThongBaoLoi("");
            }}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              marginBottom: "16px",
              fontSize: "14px",
            }}
          />

          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 500,
              marginBottom: "6px",
            }}
          >
            Mật khẩu
          </label>
          <input
            type="password"
            placeholder="Nhập mật khẩu"
            value={matKhauDangNhap}
            onChange={(e) => {
              setMatKhauDangNhap(e.target.value);
              if (thongBaoLoi && e.target.value.trim() !== "")
                setThongBaoLoi("");
            }}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              marginBottom: "12px",
              fontSize: "14px",
            }}
          />

          {thongBaoLoi && (
            <div
              style={{
                color: "#b91c1c",
                fontSize: "13px",
                padding: "8px 12px",
                borderRadius: "6px",
                marginBottom: "12px",
              }}
            >
              {thongBaoLoi}
            </div>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              fontSize: "14px",
            }}
          >
            <label style={{ display: "flex", alignItems: "center" }}>
              <input type="checkbox" style={{ marginRight: "6px" }} />
              Nhớ tài khoản
            </label>
            <a
              href="#"
              style={{
                color: "#2563eb",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Quên mật khẩu?
            </a>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#2563eb",
              color: "#fff",
              padding: "12px 0",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            Đăng nhập
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "14px",
            color: "#6b7280",
          }}
        >
          Bạn chưa có tài khoản?{" "}
          <Link
            to="/signup"
            style={{
              color: "#2563eb",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  );
}
