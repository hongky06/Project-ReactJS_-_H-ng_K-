import React from "react";
import {
  LeftOutlined,
  RightOutlined,
  MobileOutlined,
  ClockCircleOutlined,
  CameraOutlined,
  CustomerServiceOutlined,
  LaptopOutlined,
  ControlOutlined,
} from "@ant-design/icons";

export default function CategorySection() {
  const categories = [
    { icon: <MobileOutlined />, label: "Điện thoại" },
    { icon: <ClockCircleOutlined />, label: "Đồng hồ" },
    { icon: <CameraOutlined />, label: "Cameras" },
    { icon: <CustomerServiceOutlined />, label: "Tai nghe" },
    { icon: <LaptopOutlined />, label: "Máy tính" },
    { icon: <ControlOutlined />, label: "Gaming" },
  ];

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        backgroundColor: "#fff",
        padding: "40px 0",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          width: "1120px",
        }}
      >
        {/* Tiêu đề */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "600",
              margin: 0,
              paddingTop: 80,
              color: "#111",
            }}
          >
            Danh mục sản phẩm
          </h2>
          <div>
            <LeftOutlined
              style={{
                fontSize: "14px",
                color: "#555",
                marginRight: "12px",
                cursor: "pointer",
              }}
            />
            <RightOutlined
              style={{ fontSize: "14px", color: "#555", cursor: "pointer" }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#f9fafb",
            borderRadius: "10px",
            padding: "20px 16px",
          }}
        >
          {categories.map((item, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#fff",
                borderRadius: "8px",
                height: "128px",
                margin: "0 8px",
                boxShadow: "0 0 4px rgba(0,0,0,0.05)",
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 0 4px rgba(0,0,0,0.05)";
              }}
            >
              <div
                style={{ fontSize: "24px", color: "#111", marginBottom: "8px" }}
              >
                {item.icon}
              </div>
              <span
                style={{ fontSize: "14px", fontWeight: 500, color: "#111" }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
