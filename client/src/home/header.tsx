import React from "react";
import {
  MobileOutlined,
  LaptopOutlined,
  ClockCircleOutlined,
  CameraOutlined,
  CustomerServiceOutlined,
  ControlOutlined,
  HeartOutlined,
  ShoppingCartOutlined,
  SearchOutlined,
  UserOutlined,
} from "@ant-design/icons";
import LogoFull from "../icon/Logo.png";

import Banner from "../icon/Banner.png";

export default function Header() {
  const categories = [
    { icon: <MobileOutlined />, label: "Điện thoại" },
    { icon: <LaptopOutlined />, label: "Laptop" },
    { icon: <ClockCircleOutlined />, label: "Đồng hồ thông minh" },
    { icon: <CameraOutlined />, label: "Cameras" },
    { icon: <CustomerServiceOutlined />, label: "Tai nghe" },
    { icon: <ControlOutlined />, label: "Gaming" },
  ];

  return (
    <div>
      {/* -------------------- HEADER TOP -------------------- */}
      <div
        style={{
          width: "100%",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          padding: "0 40px",
          backgroundColor: "#fff",
          borderBottom: "1px solid #eee",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        {/* Logo */}
        <img
          src={LogoFull}
          alt="logo"
          style={{
            height: "28px",
            width: "auto",
            objectFit: "contain",
          }}
        />

        {/* Ô tìm kiếm */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "#f7f7f7",
            borderRadius: "8px",
            padding: "8px 12px",
            width: "350px",
          }}
        >
          <SearchOutlined
            style={{ color: "#bfbfbf", fontSize: "16px", marginRight: "8px" }}
          />
          <input
            type="text"
            placeholder="Tìm kiếm"
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              width: "100%",
              fontSize: "14px",
              color: "#333",
            }}
          />
        </div>

        {/* Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <a
            href="#"
            style={{
              color: "#000",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            Trang chủ
          </a>
          <a
            href="#"
            style={{
              color: "#b3b3b3",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Giới thiệu
          </a>
          <a
            href="#"
            style={{
              color: "#b3b3b3",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Liên hệ
          </a>
        </div>

        {/* Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <HeartOutlined
            style={{ fontSize: "20px", color: "#000", cursor: "pointer" }}
          />
          <ShoppingCartOutlined
            style={{ fontSize: "20px", color: "#000", cursor: "pointer" }}
          />
          <UserOutlined
            style={{ fontSize: "20px", color: "#000", cursor: "pointer" }}
          />
        </div>
      </div>

      {/* -------------------- HEADER CATEGORIES -------------------- */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#1e1e1e",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "8px 0",
          borderBottom: "1px solid #333",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {categories.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                color: "#d1d5db",
                fontSize: "14px",
                gap: "6px",
                padding: "0 45px",
                borderRight:
                  index !== categories.length - 1 ? "1px solid #333" : "none",
                cursor: "pointer",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#d1d5db")}
            >
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          width: "100%",
          paddingTop: 10,
          height: "500px",
          overflow: "hidden",
        }}
      >
        <img
          src={Banner}
          alt="iPhone 14 Pro"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>
    </div>
  );
}
