import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FireOutlined,
  HomeOutlined,
  FolderOutlined,
  BellOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import CashIcon from "../icon/Cash.png";
import icondangxuat from "../icon/log-out.png";
import { notification } from "antd";

export default function Statistics() {
  const [trangthaiLogoutConfirm, setTrangthaiLogoutConfirm] = useState(false); 

  // ------------------ 🔹 State & hooks ------------------

  const [trangthaiicon, settrangthaiicon] = useState(false);
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification(); // ✅ Thêm notification API


  // ------------------ 🔹 Dữ liệu demo ------------------
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Lỗi khi lấy products:", err));
  }, []);

  // ------------------ 🔹 Chuyển trang ------------------

  // ------------------ 🔹 Thông báo đăng xuất ------------------
  const openLogoutSuccess = () => {
    api.success({
      message: "Đăng xuất thành công ✅",
      description: "Bạn đã đăng xuất khỏi hệ thống.",
      placement: "topRight",
      duration: 2.5,
    });
  };

  // ------------------ 🔹 Giao diện ------------------
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {contextHolder} 
      <div
        style={{
          width: "220px",
          backgroundColor: "#f9fafb",
          padding: "16px",
          borderRight: "1px solid #e5e7eb",
        }}
      >
        <Link
          to="*"
          style={{
            fontSize: "24px",
            fontWeight: 600,
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "black",
            textDecoration: "none",
          }}
        >
          <FireOutlined style={{ fontSize: 24, color: "red" }} />
          Ecommerce
        </Link>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <a
            href="#"
            style={{
              padding: "6px 10px",
              fontSize: "14px",
              textDecoration: "none",
              color: "#2563eb",
              backgroundColor: "#dbeafe",
              borderRadius: "6px",
            }}
          >
            <HomeOutlined style={{ fontSize: 16, color: "#333" }} /> Thống kê
          </a>

          <Link
            to="/categoryManagement"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#374151",
              textDecoration: "none",
              fontSize: "14px",
              padding: "6px 10px",
              borderRadius: "6px",
            }}
          >
            <img
              src={CashIcon}
              alt="Cash"
              style={{
                width: 24,
                height: 24,
                filter:
                  "invert(88%) sepia(6%) saturate(130%) hue-rotate(7deg) brightness(94%) contrast(7%)",
              }}
            />
            Danh mục
          </Link>

          <Link
            to="/productManagement"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#374151",
              textDecoration: "none",
              fontSize: "14px",
              padding: "6px 10px",
              borderRadius: "6px",
            }}
          >
            <FolderOutlined style={{ fontSize: 16, color: "#333" }} />
            Sản phẩm
          </Link>
        </div>
      </div>
      {/* Content */}
      <div style={{ flex: 1, padding: "24px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            padding: "10px 20px",
            backgroundColor: "#fff",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          {/* Icon chuông */}
          <div style={{ position: "relative", marginRight: "20px" }}>
            <BellOutlined style={{ fontSize: "22px", color: "#9ca3af" }} />
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "12px",
                backgroundColor: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
              }}
            >
              5
            </span>
          </div>

          {/* Avatar user */}
          <img
            onClick={() => settrangthaiicon(!trangthaiicon)}
            src="https://i.pravatar.cc/150?img=3"
            alt="avatar"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              cursor: "pointer",
            }}
          />

          {/* Bảng log out */}
          <div
            style={{
              display: trangthaiicon ? "flex" : "none",
              justifyContent: "flex-end",
              position: "absolute",
              right: "20px",
              top: "70px",
              zIndex: 999,
            }}
          >
            <button
              style={{
                width: 200,
                display: "flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                boxShadow: "0 0 6px rgba(0,0,0,0.04)",
                padding: "10px 20px",
                fontSize: "16px",
                color: "#374151",
                fontWeight: 500,
                fontFamily: "Inter, system-ui, sans-serif",
                cursor: "pointer",
                transition: "all 0.2s ease",
                outline: "none",
                paddingTop: 10,
                marginTop: 15,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f9fafb";
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#ffffff";
                e.currentTarget.style.boxShadow = "0 0 6px rgba(0,0,0,0.04)";
              }}
              onClick={() => setTrangthaiLogoutConfirm(true)}
            >
              <img
                src={icondangxuat}
                alt="Đăng xuất"
                style={{
                  width: "22px",
                  height: "22px",
                  objectFit: "contain",
                  marginLeft: "2px",
                  filter:
                    "brightness(0) saturate(100%) invert(29%) sepia(6%) saturate(634%) hue-rotate(176deg) brightness(95%) contrast(88%)",
                }}
              />
              <span
                style={{
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "#374151",
                  lineHeight: "1",
                }}
              >
                Log out
              </span>
            </button>
          </div>
        </div>

        {/* Nội dung trang thống kê */}
        <h1 style={{ marginTop: "24px", fontWeight: 600 }}> Thống kê</h1>
        <p style={{ color: "#6b7280" }}>
          Tổng số sản phẩm hiện có: {products.length}
        </p>
      </div>
      {/* Modal xác nhận đăng xuất */}
      {trangthaiLogoutConfirm && (
        <div
          style={{
            display: "flex",
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.3)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 3000,
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              width: "420px",
              padding: "28px 24px 20px 24px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <div
              style={{
                backgroundColor: "#fee2e2",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <ExclamationCircleOutlined
                style={{ color: "#ef4444", fontSize: "20px" }}
              />
            </div>

            <h2 style={{ fontSize: "20px", fontWeight: 600, margin: 0 }}>
              Xác nhận đăng xuất
            </h2>
            <p
              style={{
                color: "#4b5563",
                fontSize: "15px",
                margin: "16px 0 24px",
              }}
            >
              Bạn có chắc chắn muốn đăng xuất khỏi hệ thống không?
            </p>

            <hr style={{ border: "1px solid #e5e7eb", marginBottom: "16px" }} />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                onClick={() => setTrangthaiLogoutConfirm(false)}
                style={{
                  padding: "8px 18px",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  backgroundColor: "#fff",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                Hủy
              </button>

              <button
                onClick={() => {
                  setTrangthaiLogoutConfirm(false);
                  settrangthaiicon(false);
                  localStorage.removeItem("token");
                  openLogoutSuccess();
                  setTimeout(() => navigate("/login"), 1500);
                }}
                style={{
                  padding: "8px 20px",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#dc2626",
                  color: "#fff",
                  fontWeight: 500,
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
