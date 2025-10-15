import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  // MobileOutlined,
  // ClockCircleOutlined,
  // CameraOutlined,
  // CustomerServiceOutlined,
  // LaptopOutlined,
  // ControlOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";
interface Category {
  id: string;
  category_code: string;
  category_name: string;
  image: string;
  status: string;
}
export default function ProductShowcase() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  // 🔹 Danh mục
  const [categories, setCategories] = useState<Category>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:3000/categories");
        const activeCategories = res.data.filter(
          (c: any) => c.status === "ACTIVE"
        );
        setCategories(activeCategories);
      } catch (err) {
        console.error("❌ Lỗi khi lấy danh mục:", err);
      }
    };
    fetchCategories();
  }, []);
  console.log(categories);
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/products");
        setProducts(res.data);
      } catch (err) {
        console.error("❌ Lỗi khi lấy sản phẩm:", err);
      }
    };
    fetchProducts();
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#fff",
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "60px 0",
      }}
    >
      <div
        style={{
          width: "1120px",
          maxWidth: "100%",
          textAlign: "center",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "28px",
            flexWrap: "wrap",
            marginBottom: "36px",
          }}
        >
          {categories.map((c, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                color: "#374151",
                fontSize: "14px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#111";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#374151";
              }}
            >
              {/* {c.icon} */}
              <span>{c.category_name}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "28px",
          }}
        >
          {products.length === 0 ? (
            <p style={{ color: "#6b7280" }}>Không có sản phẩm nào.</p>
          ) : (
            products.map((p) => (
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
                <div
                  onClick={() => toggleFavorite(p.id)}
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    fontSize: "18px",
                    cursor: "pointer",
                    color: favorites.includes(p.id) ? "red" : "#ccc",
                    transition: "color 0.2s ease",
                  }}
                >
                  {favorites.includes(p.id) ? (
                    <HeartFilled />
                  ) : (
                    <HeartOutlined />
                  )}
                </div>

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
                      p.image && p.image !== "yghi"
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

                {/* 💰 Giá */}
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    margin: "0 0 12px 0",
                  }}
                >
                  {p.price
                    ? Number(p.price).toLocaleString("vi-VN") + " ₫"
                    : "Liên hệ"}
                </h3>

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
            ))
          )}
        </div>
      </div>
    </div>
  );
}
