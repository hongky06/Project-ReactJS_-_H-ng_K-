import React from "react";
import Banner_2 from "../icon/Banner 2.png";
import {
  TwitterOutlined,
  FacebookFilled,
  InstagramOutlined,
} from "@ant-design/icons";

export default function SummerSaleSection() {
  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#fff",
      }}
    >
      {/* Phần banner ưu đãi */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "360px",
          backgroundColor: "#111",
          overflow: "hidden",
          borderRadius: "10px",
          marginTop: "40px",
        }}
      >
        <img
          src={Banner_2}
          alt="Ưu đãi mùa hè"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.9,
          }}
        />

      </div>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#0b0b0d",
          color: "#d1d5db",
          padding: "104px 160px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        {/* Cột mô tả */}
        <div style={{ maxWidth: "320px" }}>
          <h2 style={{ color: "#fff", fontWeight: 700, marginBottom: "16px" }}>
            cyber
          </h2>
          <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
            Chúng tôi cung cấp các sản phẩm công nghệ, giúp khách hàng thỏa sức
            trải nghiệm các dịch vụ, tiện ích nhanh chóng và hiệu quả.
          </p>
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginTop: "24px",
  }}
>
  <TwitterOutlined
    style={{
      fontSize: "18px",
      color: "#fff",
      cursor: "pointer",
      transition: "0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "#9ca3af")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
  />
  <FacebookFilled
    style={{
      fontSize: "18px",
      color: "#fff",
      cursor: "pointer",
      transition: "0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "#9ca3af")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
  />
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    style={{
      width: "18px",
      height: "18px",
      color: "#fff",
      cursor: "pointer",
      transition: "0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "#9ca3af")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
  >
    <path d="M12 2h3a5 5 0 0 0 5 5v3a8 8 0 1 1-8-8z" />
  </svg>
  <InstagramOutlined
    style={{
      fontSize: "18px",
      color: "#fff",
      cursor: "pointer",
      transition: "0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "#9ca3af")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
  />
</div>


{/* ------------------------------------------------------------------------------------- */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "16px",
              fontSize: "18px",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            <i className="fa-brands fa-facebook-f"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-tiktok"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>

        {/* Cột Dịch vụ */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "16px", marginBottom: "16px" }}>
            Dịch vụ
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Chương trình khuyến mãi",
              "Gift cards",
              "Tín dụng và thanh toán",
              "Dịch vụ hợp đồng",
              "Ví điện tử",
              "Thanh toán",
            ].map((item, idx) => (
              <li
                key={idx}
                style={{
                  marginBottom: "8px",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Cột Hỗ trợ */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "16px", marginBottom: "16px" }}>
            Hỗ trợ cho người mua
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Tìm kiếm đơn đặt hàng",
              "Điều khoản giao hàng",
              "Trao đổi và trả hàng",
              "Chính sách bảo hành",
              "Câu hỏi thường gặp",
              "Chính sách và điều khoản",
            ].map((item, idx) => (
              <li
                key={idx}
                style={{
                  marginBottom: "8px",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
