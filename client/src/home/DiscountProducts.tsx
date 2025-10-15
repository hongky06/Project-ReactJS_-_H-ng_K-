import React, { useEffect, useState } from "react";
import axios from "axios";
import { HeartOutlined, HeartFilled } from "@ant-design/icons";

export default function DiscountProducts() {
  const [favorite, setFavorite] = useState<string | null>(null);
  const [products, setProducts] = useState<any[]>([]);

  // 🔹 Gọi API lấy sản phẩm giảm giá
  useEffect(() => {
    axios
      .get("http://localhost:3000/products")
      .then((res) => {
        const spGiamGia = res.data.filter(
          (item: any) => item.discount && item.discount > 0
        );
        setProducts(spGiamGia);
      })
      .catch((err) => console.error("❌ Lỗi khi lấy sản phẩm:", err));
  }, []);

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#fff",
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        justifyContent: "center",
        padding: "60px 0",
      }}
    >
      <div style={{ width: "1120px", textAlign: "center" }}>
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 600,
            marginBottom: "32px",
            textAlign: "left",
          }}
        >
          🎯 Sản phẩm giảm giá
        </h3>

        {/* Nếu không có sản phẩm giảm giá */}
        {products.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>
            Hiện chưa có sản phẩm giảm giá nào.
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "28px",
              justifyContent: "center",
            }}
          >
            {products.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "16px",
                  backgroundColor: "#fff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                  position: "relative",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  height: "350px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 12px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 6px rgba(0,0,0,0.05)";
                }}
              >
                {/* ❤️ Icon trái tim */}
                <div
                  onClick={() => setFavorite(favorite === p.id ? null : p.id)}
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    fontSize: "18px",
                    cursor: "pointer",
                    color: favorite === p.id ? "red" : "#ccc",
                  }}
                >
                  {favorite === p.id ? <HeartFilled /> : <HeartOutlined />}
                </div>

                {/* 🖼️ Ảnh sản phẩm */}
                <div
                  style={{
                    width: "100%",
                    height: "160px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: "12px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={
                      p.image && p.image !== ""
                        ? p.image
                        : "https://via.placeholder.com/200x160?text=No+Image"
                    }
                    alt={p.product_name}
                    style={{
                      width: "auto",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                {/* 🏷️ Tên sản phẩm */}
                <p
                  style={{
                    fontSize: "14px",
                    color: "#333",
                    minHeight: "40px",
                    margin: "0 0 6px 0",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {p.product_name}
                </p>

                {/* 💰 Giá + phần trăm giảm */}
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    margin: "0 0 6px 0",
                  }}
                >
                  {Number(p.price).toLocaleString("vi-VN")} ₫
                </h3>
                <span
                  style={{
                    color: "red",
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  Giảm {p.discount}%
                </span>

                {/* 🛒 Nút mua */}
                <button
                  style={{
                    width: "100%",
                    backgroundColor: "#000",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "10px 0",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 500,
                    transition: "all 0.2s ease",
                    marginTop: "8px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#fff";
                    e.currentTarget.style.color = "#000";
                    e.currentTarget.style.border = "1px solid #000";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#000";
                    e.currentTarget.style.color = "#fff";
                    e.currentTarget.style.border = "none";
                  }}
                >
                  Mua ngay
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
