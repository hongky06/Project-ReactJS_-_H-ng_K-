import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BellOutlined } from "@ant-design/icons";
import { notification } from "antd";
import { ExclamationCircleOutlined, SearchOutlined } from "@ant-design/icons";
import {
  FireOutlined,
  HomeOutlined,
  FolderOutlined,
  DeleteOutlined,
  EditOutlined,
} from "@ant-design/icons";
import CashIcon from "../icon/Cash.png";
import icondangxuat from "../icon/log-out.png";

export default function ProductManagement() {
  const [categories, setCategories] = useState<any[]>([]);

  const [trangthaiLogoutConfirm, setTrangthaiLogoutConfirm] = useState(false);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);
  const [sortField, setSortField] = useState<"price" | "name" | null>(null);

  const [api, contextHolder] = notification.useNotification();
  const [trangthaiicon, settrangthaiicon] = useState(false);
  const navigate = useNavigate();
  const [trangthaibangthem, settrangthaibangthem] = useState(false);
  const [trangthaibangxoa, settrangthaibangxoa] = useState(false);
  const [sanPhamDangSua, setSanPhamDangSua] = useState<any | null>(null);
  const openLogoutSuccess = () => {
    api.success({
      message: "Đăng xuất thành công ✅",
      description: "Bạn đã đăng xuất khỏi hệ thống.",
      placement: "topRight",
      duration: 2.5,
    });
  };
  console.log(trangthaibangthem);
  // -----------------------------------------------------------------------------------
  // Hiển thị bảng
  const [trangHienTai, setTrangHienTai] = useState(1);
  const [products, setProducts] = useState<any[]>([]);
  const [keyword, setKeyword] = useState(""); // 🔍 từ khóa tìm kiếm
  const [filterStatus, setFilterStatus] = useState("all"); // 🟢 lọc theo trạng thái
  const [filterCategory, setFilterCategory] = useState("all"); // 🟢 lọc theo danh mục

  const soSanPhamMoiTrang = 8; // số lượng sản phẩm hiển thị mỗi trang
  //   // Demo dữ liệu
  //   const [products, setproducts] = useState([]);
  //   // useEffect(() => {
  //   //   axios
  //   //     .get("http://localhost:3000/products")
  //   //     .then((res) => setproducts(res.data));
  //   // }, []);
  //   // const doiTrang = (page: number) => {
  //   //   if (page >= 1 && page <= tongSoTrang) setTrangHienTai(page);
  //   // };
  useEffect(() => {
    const host =
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : `http://${window.location.hostname}:3000`;

    axios
      .get(`${host}/categories`)
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Lỗi khi lấy danh mục:", err));
  }, []);

  useEffect(() => {
    // Kiểm tra máy hiện tại đang truy cập bằng "localhost" hay IP LAN
    const host =
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : "http://192.168.1.5:3000"; // 👈 thay bằng IP của máy chính

    axios
      .get(`${host}/products`)
      .then((res) => setProducts(res.data))
      .catch((err) => {
        console.error("Lỗi khi lấy danh sách products:", err);
      });
  }, []);

  // 🔎 Lọc và tìm kiếm
  const sanPhamLoc = products.filter((sp) => {
    const hopTuKhoa = sp.product_name
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const hopTrangThai = filterStatus === "all" || sp.status === filterStatus;

    const hopDanhMuc =
      filterCategory === "all" || sp.category_id === filterCategory;

    return hopTuKhoa && hopTrangThai && hopDanhMuc;
  });

  const sanPhamSapXep = [...sanPhamLoc];

  if (sortField === "price") {
    if (sortOrder === "asc") sanPhamSapXep.sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") sanPhamSapXep.sort((a, b) => b.price - a.price);
  }
  if (sortField === "name") {
    if (sortOrder === "asc")
      sanPhamSapXep.sort((a, b) =>
        a.product_name.localeCompare(b.product_name, "vi", {
          sensitivity: "base",
        })
      );
    if (sortOrder === "desc")
      sanPhamSapXep.sort((a, b) =>
        b.product_name.localeCompare(a.product_name, "vi", {
          sensitivity: "base",
        })
      );
  }

  const soSanPhamNgung = products.filter(
    (sp) => sp.status === "INACTIVE"
  ).length;

  const tongSoTrang = Math.ceil(sanPhamSapXep.length / soSanPhamMoiTrang);

  const doiTrang = (page: number) => {
    if (page >= 1 && page <= tongSoTrang) {
      setTrangHienTai(page);
    }
  };

  const batDau = (trangHienTai - 1) * soSanPhamMoiTrang;
  const ketThuc = batDau + soSanPhamMoiTrang;
  const sanPhamHienThi = sanPhamSapXep.slice(batDau, ketThuc);

  // ----------------------------- STATE FORM THÊM -----------------------------
  const [formSanPham, setFormSanPham] = useState({
    product_code: "",
    product_name: "",
    category_id: "",
    stock: 1,
    price: 10000000,
    discount: 0,
    image: "",
    status: "ACTIVE",
    description: "",
  });

const handleAddProduct = async () => {

  if (
    !formSanPham.product_code.trim() ||
    !formSanPham.product_name.trim() ||
    !formSanPham.image.trim()
  ) {
    api.warning({
      message: "Thiếu thông tin ❗",
      description: "Vui lòng nhập đầy đủ Mã, Tên và Hình ảnh sản phẩm.",
      placement: "topRight",
      duration: 2.5,
    });
    return;
  }
  if (!formSanPham.category_id) {
    api.warning({
      message: "Thiếu danh mục ⚠️",
      description: "Vui lòng chọn danh mục cho sản phẩm.",
      placement: "topRight",
      duration: 2.5,
    });
    return;
  }

  if (formSanPham.price <=  0) {
    api.warning({
      message: "Giá không hợp lệ ⚠️",
      description: "Giá sản phẩm phải lớn hơn hoặc bằng 0.",
      placement: "topRight",
      duration: 2.5,
    });
    return;
  }

  if (formSanPham.stock < 0 || formSanPham.discount < 0) {
    api.warning({
      message: "Giá trị không hợp lệ ⚠️",
      description: "Số lượng và Giảm giá phải ≥ 0.",
      placement: "topRight",
      duration: 2.5,
    });
    return;
  }

  const trungMa = products.some(
    (p) =>
      p.product_code.trim().toLowerCase() ===
      formSanPham.product_code.trim().toLowerCase()
  );
  const trungTen = products.some(
    (p) =>
      p.product_name.trim().toLowerCase() ===
      formSanPham.product_name.trim().toLowerCase()
  );

  if (trungMa || trungTen) {
    api.error({
      message: "Sản phẩm bị trùng ❌",
      description: `${
        trungMa && trungTen
          ? "Mã và Tên sản phẩm đều bị trùng."
          : trungMa
          ? "Mã sản phẩm đã tồn tại."
          : "Tên sản phẩm đã tồn tại."
      }`,
      placement: "topRight",
      duration: 3,
    });
    return;
  }

  const host =
    window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : `http://${window.location.hostname}:3000`;

  try {
    await axios.post(`${host}/products`, formSanPham);
    api.success({
      message: "Thêm sản phẩm thành công ✅",
      placement: "topRight",
    });


    const res = await axios.get(`${host}/products`);
    setProducts(res.data);

    // 🧹 Reset form
    settrangthaibangthem(false);
    setFormSanPham({
      product_code: "SP000",
      product_name: "",
      category_id: "",
      stock: 1,
      price: 10000000,
      discount: 0,
      image: "",
      status: "ACTIVE",
      description: "",
    });
  } catch (error) {
    console.error("❌ Lỗi khi thêm sản phẩm:", error);
    api.error({
      message: "Lỗi khi thêm sản phẩm ❌",
      description: "Vui lòng thử lại sau.",
      placement: "topRight",
      duration: 3,
    });
  }
};


  // xóa
  const [sanPhamCanXoa, setSanPhamCanXoa] = useState<any | null>(null);
  const handleDeleteProduct = async () => {
    if (!sanPhamCanXoa) return;

    const host =
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : `http://${window.location.hostname}:3000`;

    try {
      const res = await axios.get(`${host}/products`);
      const allProducts = res.data;
      if (allProducts.length <= 1) {
        api.error({
          message: "Không thể xóa sản phẩm ❌",
          description: "Còn một sản phẩm <Không thể xóa>",
          placement: "topRight",
          duration: 3.5,
        });
        return;
      }
      // ✅ Cho phép xóa
      await axios.delete(`${host}/products/${sanPhamCanXoa.id}`);

      // Cập nhật lại danh sách trong state
      setProducts((prev) => prev.filter((p) => p.id !== sanPhamCanXoa.id));

      settrangthaibangxoa(false);

      api.success({
        message: "Xóa sản phẩm thành công 🎉",
        description: `Sản phẩm "${sanPhamCanXoa.product_name}" đã được xóa.`,
        placement: "topRight",
        duration: 2.5,
      });

      setSanPhamCanXoa(null);
    } catch (error) {
      console.error("❌ Lỗi khi xóa sản phẩm:", error);
      api.error({
        message: "Xóa thất bại ❌",
        description: "Không thể xóa sản phẩm. Vui lòng thử lại sau!",
        placement: "topRight",
        duration: 2.5,
      });
    }
  };

  // --------------------------------------------------------------------------
  // sửa
  const handleUpdateProduct = async () => {
    if (!sanPhamDangSua) return;

    if (
      !formSanPham.product_code ||
      !formSanPham.product_name ||
      !formSanPham.image
    ) {
      api.error({
        message: "Thiếu thông tin ",
        description: "Vui lòng nhập đủ mã, tên và hình ảnh sản phẩm.",
      });
      return;
    }
    // 🧩 Kiểm tra trùng mã hoặc tên (ngoại trừ chính sản phẩm đang sửa)
    const trungMa = products.some(
      (p) =>
        p.id !== sanPhamDangSua.id &&
        p.product_code.trim().toLowerCase() ===
          formSanPham.product_code.trim().toLowerCase()
    );
    const trungTen = products.some(
      (p) =>
        p.id !== sanPhamDangSua.id &&
        p.product_name.trim().toLowerCase() ===
          formSanPham.product_name.trim().toLowerCase()
    );

    if (trungMa || trungTen) {
      api.error({
        message: "Trùng dữ liệu ❌",
        description: `${
          trungMa && trungTen
            ? "Mã và tên sản phẩm đều bị trùng với sản phẩm khác."
            : trungMa
            ? "Mã sản phẩm đã tồn tại."
            : "Tên sản phẩm đã tồn tại."
        }`,
        placement: "topRight",
        duration: 3,
      });
      return;
    }

    const host =
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : "http://192.168.1.5:3000";

    try {
      const res = await axios.put(
        `${host}/products/${sanPhamDangSua.id}`,
        formSanPham
      );

      setProducts((prev) =>
        prev.map((item) => (item.id === sanPhamDangSua.id ? res.data : item))
      );
      api.success({
        message: "Cập nhật sản phẩm thành công 🎉",
        description: `Sản phẩm "${formSanPham.product_name}" đã được cập nhật.`,
        placement: "topRight",
        duration: 2.5,
      });
      settrangthaibangthem(false);
      setSanPhamDangSua(null);
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật:", error);
      api.error({
        message: "Cập nhật thất bại ❌",
        description: "Không thể cập nhật sản phẩm. Vui lòng thử lại sau.",
      });
    }
  };

  // --------------------------------------------------------------------------

  // --------------------------------------------------------------------------

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {contextHolder}
      {/* Sidebar */}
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
          <Link
            to={"/statistics"}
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
            <HomeOutlined style={{ fontSize: 16, color: "#333" }} />
            Thống kê
          </Link>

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

          <a
            href="#"
            style={{
              padding: "6px 10px",
              fontSize: "14px",
              textDecoration: "none",
              backgroundColor: "#dbeafe",
              color: "#2563eb",
              borderRadius: "6px",
              fontWeight: 500,
            }}
          >
            <FolderOutlined
              style={{ fontSize: 16, color: "#333", paddingRight: "10px" }}
            />
            Sản phẩm
          </a>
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
              {soSanPhamNgung}
            </span>
          </div>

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
        </div>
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
        {/* Nút thêm sản phẩm */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "16px",
          }}
        >
          <button
            onClick={() => {
              setSanPhamDangSua(null);
              setFormSanPham({
                product_code: "SP000",
                product_name: "",
                category_id: "",
                stock: 1,
                price: 10000000,
                discount: 0,
                image: "",
                status: "ACTIVE",
                description: "",
              });
              settrangthaibangthem(true);
            }}
            style={{
              backgroundColor: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "8px 16px",
              fontSize: "15px",
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "18px" }}>＋</span>
            Thêm sản phẩm
          </button>
        </div>

        {/* Bộ lọc */}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{
              padding: "8px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          >
            <option value="all">Tất cả danh mục</option>
            {categories.map((cate) => (
              <option key={cate.id} value={cate.id}>
                {cate.category_name}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              padding: "8px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="ACTIVE">Đang hoạt động</option>
            <option value="INACTIVE">Ngừng hoạt động</option>
          </select>

          {/* Ô tìm kiếm */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "0 8px",
              width: "250px",
            }}
          >
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm theo tên"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                padding: "8px",
                fontSize: "14px",
              }}
            />
            <SearchOutlined style={{ color: "#64748b", fontSize: 20 }} />
          </div>
        </div>

        {/* Bảng sản phẩm */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f3f4f6", textAlign: "left" }}>
              <th style={{ padding: "12px" }}>Mã sản phẩm</th>
              <th
                onClick={() => {
                  setSortField("name");
                  setSortOrder((prev) =>
                    prev === "desc" ? "asc" : prev === "asc" ? null : "desc"
                  );
                }}
                style={{
                  padding: "12px",
                }}
              >
                Tên sản phẩm{" "}
                {sortField === "name" ? (
                  sortOrder === "desc" ? (
                    <span style={{ color: "#64748b" }}>↓</span>
                  ) : sortOrder === "asc" ? (
                    <span style={{ color: "#64748b" }}>↑</span>
                  ) : (
                    <span style={{ color: "#cbd5e1" }}>↕</span>
                  )
                ) : (
                  <span style={{ color: "#cbd5e1" }}>↕</span>
                )}
              </th>

              <th
                onClick={() => {
                  setSortField("price");
                  setSortOrder((prev) =>
                    prev === "desc" ? "asc" : prev === "asc" ? null : "desc"
                  );
                }}
                style={{
                  padding: "12px",
                }}
              >
                Giá{" "}
                {sortField === "price" ? (
                  sortOrder === "desc" ? (
                    <span style={{ color: "#64748b" }}>↓</span>
                  ) : sortOrder === "asc" ? (
                    <span style={{ color: "#64748b" }}>↑</span>
                  ) : (
                    <span style={{ color: "#cbd5e1" }}>↕</span>
                  )
                ) : (
                  <span style={{ color: "#cbd5e1" }}>↕</span>
                )}
              </th>

              <th style={{ padding: "12px" }}>Số lượng</th>
              <th style={{ padding: "12px" }}>Giảm giá</th>
              <th style={{ padding: "12px" }}>Trạng thái</th>
              <th style={{ padding: "12px" }}>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {sanPhamHienThi.map((sp, idx) => (
              <tr
                key={idx}
                style={{
                  borderBottom: "1px solid #e5e7eb",
                  height: "26px",
                }}
              >
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                  }}
                >
                  {sp.product_code}
                </td>
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                  }}
                >
                  {sp.product_name}
                </td>
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                  }}
                >
                  {sp.price.toLocaleString("vi-VN")} ₫
                </td>
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                  }}
                >
                  {sp.stock}
                </td>
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                  }}
                >
                  {sp.discount}%
                </td>

                {/* Cột trạng thái */}
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                  }}
                >
                  {sp.status === "ACTIVE" ? (
                    <span
                      style={{
                        color: "green",
                        backgroundColor: "#dcfce7",
                        padding: "6px 10px",
                        borderRadius: "12px",
                        fontSize: "13px",
                        fontWeight: 500,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <span style={{ fontSize: "10px" }}>🟢</span> Đang hoạt
                      động
                    </span>
                  ) : (
                    <span
                      style={{
                        color: "red",
                        backgroundColor: "#fee2e2",
                        padding: "6px 10px",
                        borderRadius: "12px",
                        fontSize: "13px",
                        fontWeight: 500,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <span style={{ fontSize: "10px" }}>🔴</span> Ngừng hoạt
                      động
                    </span>
                  )}
                </td>

                {/* Cột chức năng */}
                <td
                  style={{
                    padding: "18px 12px",
                    verticalAlign: "middle",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <DeleteOutlined
                    onClick={() => {
                      setSanPhamCanXoa(sp); 
                      settrangthaibangxoa(true);
                    }}
                    style={{
                      color: "red",
                      fontSize: "20px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#b91c1c")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.color = "red")}
                  />

                  <EditOutlined
                    onClick={() => {
                      setSanPhamDangSua(sp); 
                      setFormSanPham({
                        product_code: sp.product_code,
                        product_name: sp.product_name,
                        category_id: sp.category_id,
                        stock: sp.stock,
                        price: sp.price,
                        discount: sp.discount,
                        image: sp.image,
                        status: sp.status,
                        description: sp.description,
                      });

                      settrangthaibangthem(true);
                    }}
                    style={{
                      color: "orange",
                      fontSize: "20px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#ea580c")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "orange")
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Phân trang */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
            gap: "6px",
          }}
        >
          <button
            onClick={() => doiTrang(trangHienTai - 1)}
            disabled={trangHienTai === 1}
            style={{
              padding: "6px 10px",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              backgroundColor: "#fff",
              cursor: "pointer",
            }}
          >
            {"<"}
          </button>
          {Array.from({ length: tongSoTrang }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => doiTrang(page)}
              style={{
                backgroundColor: page === trangHienTai ? "#2563eb" : "#fff",
                color: page === trangHienTai ? "#fff" : "#000",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                padding: "6px 10px",
                cursor: "pointer",
              }}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => doiTrang(trangHienTai + 1)}
            disabled={trangHienTai === tongSoTrang}
            style={{
              padding: "6px 10px",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              backgroundColor: "#fff",
              cursor: "pointer",
            }}
          >
            {">"}
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* Them  */}
      <div
        style={{
          display: trangthaibangthem ? "flex" : "none",
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.3)",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            width: "700px",
            borderRadius: "8px",
            padding: "32px 24px",
            position: "relative",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            fontFamily: "Arial, sans-serif",
          }}
        >
          {/* Nút đóng */}
          <button
            onClick={() => settrangthaibangthem(false)}
            style={{
              position: "absolute",
              top: "12px",
              right: "16px",
              border: "none",
              background: "transparent",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ×
          </button>

          {/* Dòng 1 */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Mã sản phẩm <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                value={formSanPham.product_code}
                onChange={(e) =>
                  setFormSanPham({
                    ...formSanPham,
                    product_code: e.target.value,
                  })
                }
                style={{
                  width: "90%",
                  height: "38px",
                  border: "1px solid #dcdcdf",
                  borderRadius: "6px",
                  padding: "0 10px",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Tên sản phẩm <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                value={formSanPham.product_name}
                onChange={(e) =>
                  setFormSanPham({
                    ...formSanPham,
                    product_name: e.target.value,
                  })
                }
                style={{
                  width: "90%",
                  height: "38px",
                  border: "1px solid #dcdcdf",
                  borderRadius: "6px",
                  padding: "0 10px",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Dòng 2 */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Danh mục <span style={{ color: "red" }}>*</span>
              </label>
              <select
                value={formSanPham.category_id}
                onChange={(e) =>
                  setFormSanPham({
                    ...formSanPham,
                    category_id: e.target.value,
                  })
                }
                style={{
                  width: "93%",
                  height: "38px",
                  border: "1px solid #dcdcdf",
                  borderRadius: "6px",
                  padding: "0 10px",
                  backgroundColor: "#fff",
                  outline: "none",
                }}
              >
                <option value="">-- Chọn danh mục --</option>
                {categories.map((cate) => (
                  <option key={cate.id} value={cate.id}>
                    {cate.category_name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Trạng thái
              </label>
              <div style={{ width: "100%" }}>
                <label>
                  <input
                    type="radio"
                    name="status"
                    checked={formSanPham.status === "ACTIVE"}
                    onChange={() =>
                      setFormSanPham({ ...formSanPham, status: "ACTIVE" })
                    }
                    style={{ accentColor: "#1677ff" }}
                  />{" "}
                  Đang hoạt động
                </label>
                <label style={{ marginLeft: "16px" }}>
                  <input
                    type="radio"
                    name="status"
                    checked={formSanPham.status === "INACTIVE"}
                    onChange={() =>
                      setFormSanPham({ ...formSanPham, status: "INACTIVE" })
                    }
                    style={{ accentColor: "#1677ff" }}
                  />{" "}
                  Ngừng hoạt động
                </label>
              </div>
            </div>
          </div>

          {/* Dòng 3 */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Số lượng
              </label>
              <input
                type="number"
                value={formSanPham.stock}
                onChange={(e) =>
                  setFormSanPham({
                    ...formSanPham,
                    stock: Number(e.target.value),
                  })
                }
                style={{
                  width: "85%",
                  height: "38px",
                  border: "1px solid #dcdcdf",
                  borderRadius: "6px",
                  padding: "0 10px",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Giá
              </label>
              <input
                type="number"
                value={formSanPham.price}
                onChange={(e) =>
                  setFormSanPham({
                    ...formSanPham,
                    price: Number(e.target.value),
                  })
                }
                style={{
                  width: "87%",
                  height: "38px",
                  border: "1px solid #dcdcdf",
                  borderRadius: "6px",
                  padding: "0 10px",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
              >
                Giảm giá
              </label>
              <input
                type="number"
                value={formSanPham.discount}
                onChange={(e) =>
                  setFormSanPham({
                    ...formSanPham,
                    discount: Number(e.target.value),
                  })
                }
                style={{
                  width: "87%",
                  height: "38px",
                  border: "1px solid #dcdcdf",
                  borderRadius: "6px",
                  padding: "0 10px",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Hình ảnh */}
          <div style={{ marginBottom: "16px" }}>
            <label
              style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
            >
              Hình ảnh <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              value={formSanPham.image}
              onChange={(e) =>
                setFormSanPham({ ...formSanPham, image: e.target.value })
              }
              placeholder="Nhập đường dẫn ảnh sản phẩm"
              style={{
                width: "96%",
                height: "38px",
                border: "1px solid #dcdcdf",
                borderRadius: "6px",
                padding: "0 10px",
                outline: "none",
              }}
            />
          </div>

          {/* Chi tiết */}
          <div style={{ marginBottom: "24px" }}>
            <label
              style={{ display: "block", fontWeight: 500, marginBottom: 6 }}
            >
              Chi tiết sản phẩm
            </label>
            <textarea
              rows={3}
              value={formSanPham.description}
              onChange={(e) =>
                setFormSanPham({ ...formSanPham, description: e.target.value })
              }
              placeholder="Nhập mô tả chi tiết sản phẩm..."
              style={{
                width: "96%",
                border: "1px solid #dcdcdf",
                borderRadius: "6px",
                padding: "10px",
                outline: "none",
                resize: "none",
              }}
            ></textarea>
          </div>

          <div
            style={{
              borderBottom: "1px solid #dcdcdf",
              marginBottom: "20px",
            }}
          ></div>

          {/* Nút */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <button
              onClick={() => settrangthaibangthem(false)}
              style={{
                width: 80,
                height: 38,
                border: "1px solid #dcdcdf",
                borderRadius: "6px",
                fontSize: 16,
                cursor: "pointer",
                backgroundColor: "#fff",
                color: "#000",
                marginRight: "8px",
              }}
            >
              Hủy
            </button>

            <div style={{ textAlign: "right" }}>
              <button
                onClick={
                  sanPhamDangSua ? handleUpdateProduct : handleAddProduct
                }
                style={{
                  width: 80,
                  height: 38,
                  border: "none",
                  borderRadius: "6px",
                  fontSize: 16,
                  cursor: "pointer",
                  backgroundColor: "#1677ff",
                  color: "#fff",
                }}
              >
                {sanPhamDangSua ? "Lưu" : "Thêm"}{" "}
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ================================================================== */}

      {/* ================================================================== */}
      {/* // xóa  */}
      <div
        style={{
          display: trangthaibangxoa ? "flex" : "none",
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.3)",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2000,
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "10px",
            width: "450px",
            padding: "28px 24px 20px 24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            fontFamily: "Inter, sans-serif",
            animation: "fadeIn 0.2s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "12px",
              flexDirection: "column",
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
              }}
            >
              <ExclamationCircleOutlined
                style={{ color: "#ef4444", fontSize: "20px" }}
              />
            </div>

            <h2
              style={{
                fontSize: "20px",
                fontWeight: 600,
                margin: 0,
                color: "#111827",
              }}
            >
              Xác nhận
            </h2>
          </div>

          <p
            style={{
              color: "#4b5563",
              fontSize: "15px",
              marginBottom: "24px",
            }}
          >
            Bạn có chắc chắn muốn xóa sản phẩm{" "}
            <b style={{ color: "#111827" }}>{sanPhamCanXoa?.name || "này"}</b>{" "}
            khỏi hệ thống không?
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
              onClick={() => settrangthaibangxoa(false)}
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
              onClick={handleDeleteProduct}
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
              Xóa
            </button>
          </div>
        </div>
      </div>
      {/* ================================================================== */}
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
