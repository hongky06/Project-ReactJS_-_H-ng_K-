import axios from "axios";
import { BellOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import icondangxuat from "../icon/log-out.png";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
  FireOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { HomeOutlined } from "@ant-design/icons";
import CashIcon from "../icon/Cash.png";
import { FolderOutlined } from "@ant-design/icons";
import { notification } from "antd";
export default function CategoryManagement() {
  const [trangThaiLoc, setTrangThaiLoc] = useState("all");
  // ---------------------------------------------------------------------------------------------
  // sắp xếp
  const [cotSapXep, setCotSapXep] = useState<"code" | "name">("name");
  const [thuTuSapXep, setThuTuSapXep] = useState<"asc" | "desc">("asc");

  const [trangthaiLogoutConfirm, setTrangthaiLogoutConfirm] = useState(false);
  const [trangthaiicon, settrangthaiicon] = useState(false);
  const navigate = useNavigate();

  const [api, contextHolder] = notification.useNotification();
  const [trangthaibangthem, setTrangthaibangthem] = useState(false);
  const [trangthaibangxoa, settrangthaibangxoa] = useState(false);
  const [trangthaiCapNhat, setTrangthaiCapNhat] = useState(false);
  const [danhMucDangSua, setDanhMucDangSua] = useState<any | null>(null);
  const HOST =
    window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : `http://${window.location.hostname}:3000`;
  // ---------------------------------------------------------------------------------------------
  // thao tác thêm
  const [maDanhMucthem, setMaDanhMucThem] = useState("DM000");
  const [tenDanhMucThem, setTenDanhMucThem] = useState("");
  const [trangThaithem, setTrangThaithem] = useState<"ACTIVE" | "INACTIVE">(
    "ACTIVE"
  );
  const openLogoutSuccess = () => {
    api.success({
      message: "Đăng xuất thành công ✅",
      description: "Bạn đã đăng xuất khỏi hệ thống.",
      placement: "topRight",
      duration: 2.5,
    });
  };
  const handleThemDanhMuc = async () => {
    if (!maDanhMucthem.trim() || !tenDanhMucThem.trim()) {
      api.warning({
        message: "Thiếu thông tin",
        description: "Vui lòng nhập đầy đủ Mã danh mục và Tên danh mục.",
        placement: "topRight",
        duration: 2.5,
      });
      return;
    }

    const newCategory = {
      id: Date.now().toString(),
      category_code: maDanhMucthem.trim(),
      category_name: tenDanhMucThem.trim(),
      image: "https://example.com/image.jpg",
      status: trangThaithem,
      created_at: new Date(
        new Date().getTime() + 7 * 60 * 60 * 1000
      ).toISOString(),
    };

    try {
      const json = await axios.get(`${HOST}/categories`);
      const data = json.data;
      let trungTen = false;
      let trungMa = false;

      for (let i = 0; i < data.length; i++) {
        const item = data[i];
        if (
          item.category_name.toLowerCase().trim() ===
          newCategory.category_name.toLowerCase().trim()
        ) {
          trungTen = true;
        }
        if (
          item.category_code.toLowerCase().trim() ===
          newCategory.category_code.toLowerCase().trim()
        ) {
          trungMa = true;
        }
        if (trungTen || trungMa) break;
      }

      if (trungMa) {
        api.warning({
          message: "Mã danh mục bị trùng ⚠️",
          description: `Mã "${newCategory.category_code}" đã tồn tại trong hệ thống.`,
          placement: "topRight",
          duration: 2.5,
        });
        return;
      }

      if (trungTen) {
        api.warning({
          message: "Tên danh mục bị trùng ⚠️",
          description: `Danh mục "${newCategory.category_name}" đã tồn tại trong hệ thống.`,
          placement: "topRight",
          duration: 2.5,
        });
        return;
      }


      const res = await axios.post(`${HOST}/categories`, newCategory);
      setDanhMuc((prev) => [...prev, res.data]);
      setTrangthaibangthem(false);
      setMaDanhMucThem("");
      setTenDanhMucThem("");
      setTrangThaithem("ACTIVE");

      api.success({
        message: "Thêm danh mục thành công 🎉",
        description: `Danh mục "${newCategory.category_name}" đã được thêm vào hệ thống.`,
        placement: "topRight",
        duration: 2.5,
      });
    } catch (err) {
      console.error("❌ Lỗi khi thêm danh mục:", err);
      api.error({
        message: "Thêm danh mục thất bại ❌",
        description:
          "Không thể thêm danh mục mới. Vui lòng kiểm tra lại kết nối hoặc db.json!",
        placement: "topRight",
        duration: 3,
      });
    }
  };

  // ---------------------------------------------------------------------------------------------
  //thao tác xóa
  const [idcanxoa, setidcanxoa] = useState();
  console.log(idcanxoa);
  const xacnhanxoa = async () => {
    if (!idcanxoa) {
      api.warning({
        message: "Thiếu thông tin ⚠️",
        description: "Vui lòng chọn danh mục cần xóa trước khi xác nhận.",
        placement: "topRight",
      });
      return;
    }

    try {
      const resCate = await axios.get(`${HOST}/categories`);
      const categories = resCate.data;

      // Nếu còn 1 danh mục thì không cho xóa
      if (categories.length <= 1) {
        api.error({
          message: "Không thể xóa danh mục ❌",
          description: "Còn một danh mục duy nhất, không thể xóa!",
          placement: "topRight",
          duration: 3.5,
        });
        return;
      }

      const resProd = await axios.get(`${HOST}/products`);
      const products = resProd.data;

      const sanPhamLienKet = products.filter(
        (sp: { category_id: any }) => sp.category_id === idcanxoa
      );

      if (sanPhamLienKet.length >= 1) {
        api.warning({
          message: "Không thể xóa danh mục ⚠️",
          description: `Danh mục này hiện có ${sanPhamLienKet.length} sản phẩm. Vui lòng xóa hoặc chuyển sản phẩm sang danh mục khác trước.`,
          placement: "topRight",
          duration: 3.5,
        });
        return;
      }

      await axios.delete(`${HOST}/categories/${idcanxoa}`);
      setDanhMuc((prev) => prev.filter((item) => item.id !== idcanxoa));
      settrangthaibangxoa(false);

      api.success({
        message: "Xóa danh mục thành công 🎉",
        description: "Danh mục đã được xóa khỏi hệ thống.",
        placement: "topRight",
        duration: 2.5,
      });
    } catch (err) {
      console.error("❌ Lỗi khi xóa:", err);

      api.error({
        message: "Xóa thất bại ❌",
        description: "Không thể xóa danh mục. Vui lòng kiểm tra lại db.json.",
        placement: "topRight",
        duration: 3,
      });
    }
  };

  // cập nhật danh mục
  const handleCapNhatDanhMuc = async () => {
    if (!danhMucDangSua) return;

    if (
      !danhMucDangSua.category_code?.trim() ||
      !danhMucDangSua.category_name?.trim()
    ) {
      api.warning({
        message: "Thiếu thông tin ⚠️",
        description: "Vui lòng nhập đầy đủ Mã danh mục và Tên danh mục.",
        placement: "topRight",
        duration: 2.5,
      });
      return;
    }

    try {
      const resGet = await axios.get(`${HOST}/categories`);
      const allCategories = resGet.data;

      const trungMa = allCategories.some(
        (item: any) =>
          item.category_code.toLowerCase().trim() ===
            danhMucDangSua.category_code.toLowerCase().trim() &&
          item.id !== danhMucDangSua.id
      );

      const trungTen = allCategories.some(
        (item: any) =>
          item.category_name.toLowerCase().trim() ===
            danhMucDangSua.category_name.toLowerCase().trim() &&
          item.id !== danhMucDangSua.id
      );

      if (trungMa) {
        api.warning({
          message: "Mã danh mục bị trùng ⚠️",
          description: `Mã "${danhMucDangSua.category_code}" đã tồn tại trong hệ thống.`,
          placement: "topRight",
          duration: 2.5,
        });
        return;
      }

      if (trungTen) {
        api.warning({
          message: "Tên danh mục bị trùng ⚠️",
          description: `Danh mục "${danhMucDangSua.category_name}" đã tồn tại trong hệ thống.`,
          placement: "topRight",
          duration: 2.5,
        });
        return;
      }

      const res = await axios.put(
        `${HOST}/categories/${danhMucDangSua.id}`,
        danhMucDangSua
      );

      setDanhMuc((prev) =>
        prev.map((item) => (item.id === danhMucDangSua.id ? res.data : item))
      );

      setTrangthaiCapNhat(false);

      api.success({
        message: "Cập nhật danh mục thành công 🎉",
        description: `Danh mục "${danhMucDangSua.category_name}" đã được cập nhật.`,
        placement: "topRight",
        duration: 2.5,
      });
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật:", err);

      api.error({
        message: "Cập nhật thất bại ❌",
        description:
          "Không thể cập nhật danh mục. Vui lòng kiểm tra lại kết nối hoặc file db.json!",
        placement: "topRight",
        duration: 3,
      });
    }
  };

  // ---------------------------------------------------------------------------------------------
  // tìm kiếm
  const [tuKhoa, setTuKhoa] = useState("");

  // ---------------------------------------------------------------------------------------------
  // phân bảng
  const [danhMuc, setDanhMuc] = useState<any[]>([]);
  const [trangHienTai, setTrangHienTai] = useState(1);
  const soPhanTuMoiTrang = 8;

  // Lấy dữ liệu từ server
  useEffect(() => {
    axios
      .get(`${HOST}/categories`)
      .then((res) => setDanhMuc(res.data))
      .catch((err) => {
        console.error("Lỗi khi lấy danh sách categories:", err);
      });
  }, []);

  const danhMucLoc = danhMuc.filter((item) => {
    const hopTuKhoa = item.category_name
      .toLowerCase()
      .includes(tuKhoa.toLowerCase());
    const hopTrangThai = trangThaiLoc === "all" || item.status === trangThaiLoc;
    return hopTuKhoa && hopTrangThai;
  });

  const danhMucSapXep = [...danhMucLoc].sort((a, b) => {
    let truongA = "";
    let truongB = "";

    if (cotSapXep === "name") {
      truongA = a.category_name;
      truongB = b.category_name;
    } else if (cotSapXep === "code") {
      truongA = a.category_code;
      truongB = b.category_code;
    }

    if (thuTuSapXep === "asc") {
      return truongA.localeCompare(truongB, "vi", { sensitivity: "base" });
    } else {
      return truongB.localeCompare(truongA, "vi", { sensitivity: "base" });
    }
  });

  const viTriBatDau = (trangHienTai - 1) * soPhanTuMoiTrang;
  const viTriKetThuc = viTriBatDau + soPhanTuMoiTrang;
  const duLieuHienThi = danhMucSapXep.slice(viTriBatDau, viTriKetThuc);

  const tongSoTrang = Math.ceil(danhMucSapXep.length / soPhanTuMoiTrang);

  const doiTrang = (soTrang: number) => {
    if (soTrang >= 1 && soTrang <= tongSoTrang) {
      setTrangHienTai(soTrang);
    }
  };

  // ==================================================================================
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {contextHolder}
      {/* Sidebar bên trái */}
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
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#dbeafe",
              color: "#2563eb",
              fontWeight: 500,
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
          </a>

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

      <div style={{ flex: 1 }}>
        <div
          style={{
            padding: "24px",
            fontFamily: "Arial, sans-serif",
            backgroundColor: "#f9fafb",
            minHeight: "100vh",
          }}
        >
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
          {/* Avatar user + menu đăng xuất */}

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
              onClick={() => setTrangthaiLogoutConfirm(true)} // ✅ chỉ mở modal xác nhận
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

          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <h2 style={{ fontSize: "22px", fontWeight: "600" }}>Danh mục</h2>
            <button
              onClick={() => setTrangthaibangthem(true)} 
              style={{
                backgroundColor: "#2563eb",
                color: "#fff",
                padding: "10px 16px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Thêm mới danh mục
            </button>
          </div>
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
              value={trangThaiLoc}
              onChange={(e) => setTrangThaiLoc(e.target.value)} 
              style={{
                padding: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "14px",
              }}
            >
              <option value="all">Tất cả</option>
              <option value="ACTIVE">Đang hoạt động</option>
              <option value="INACTIVE">Ngừng hoạt động</option>
            </select>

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
                placeholder="Tìm kiếm danh mục theo tên"
                value={tuKhoa}
                onChange={(e) => setTuKhoa(e.target.value)}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  padding: "8px",
                  fontSize: "14px",
                }}
              />

              <SearchOutlined
                style={{ color: "#64748b", fontSize: 20, strokeWidth: 1.5 }}
              />
            </div>
          </div>

          {/* Table */}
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
                <th
                  style={{
                    padding: "12px",
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                  onClick={() => {
                    if (cotSapXep === "code") {
                      setThuTuSapXep(thuTuSapXep === "asc" ? "desc" : "asc");
                    } else {
                      setCotSapXep("code");
                      setThuTuSapXep("asc");
                    }
                  }}
                >
                  Mã danh mục{" "}
                  {cotSapXep === "code" && (
                    <span
                      style={{
                        fontSize: "14px",
                        color: "#ffffffff",
                        marginLeft: "4px",
                      }}
                    >
                      {thuTuSapXep === "asc" ? "↑" : "↓"}
                    </span>
                  )}
                </th>

                <th
                  style={{
                    padding: "12px",
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                  onClick={() => {
                    if (cotSapXep === "name") {
                      setThuTuSapXep(thuTuSapXep === "asc" ? "desc" : "asc");
                    } else {
                      setCotSapXep("name");
                      setThuTuSapXep("asc");
                    }
                  }}
                >
                  Tên danh mục{" "}
                  {cotSapXep === "name" && (
                    <span
                      style={{
                        fontSize: "14px",
                        color: "#ffffffff",
                        marginLeft: "4px",
                      }}
                    >
                      {thuTuSapXep === "asc" ? "↑" : "↓"}
                    </span>
                  )}
                </th>

                <th style={{ padding: "12px" }}>Trạng thái</th>
                <th style={{ padding: "12px" }}>Chức năng</th>
              </tr>
            </thead>

            <tbody>
              {duLieuHienThi.map((item, index) => (
                <tr
                  key={index}
                  style={{
                    borderBottom: "1px solid #e5e7eb",
                    height: "26px", // ✅ chiều cao hàng
                  }}
                >
                  <td
                    style={{
                      padding: "18px 12px",
                      verticalAlign: "middle",
                    }}
                  >
                    {item.category_code}
                  </td>
                  <td
                    style={{
                      padding: "18px 12px",
                      verticalAlign: "middle",
                    }}
                  >
                    {item.category_name}
                  </td>
                  <td
                    style={{
                      padding: "18px 12px",
                      verticalAlign: "middle",
                    }}
                  >
                    {item.status === "ACTIVE" ? (
                      <span
                        style={{
                          color: "green",
                          backgroundColor: "#dcfce7",
                          padding: "6px 10px",
                          borderRadius: "12px",
                          fontSize: "13px",
                          fontWeight: "500",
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
                          fontWeight: "500",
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
                  <td
                    style={{
                      padding: "18px 12px",
                      verticalAlign: "middle",
                    }}
                  >
                    <button
                      onClick={() => {
                        setidcanxoa(item.id);
                        settrangthaibangxoa(true);
                      }}
                      style={{
                        backgroundColor: "transparent",
                        border: "none",
                        color: "red",
                        cursor: "pointer",
                        fontSize: "18px",
                      }}
                    >
                      <td
                        style={{
                          padding: "12px",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <DeleteOutlined
                          style={{ color: "#b91c1c", fontSize: "20px" }}
                        />
                      </td>
                    </button>
                    <button
                      onClick={() => {
                        setDanhMucDangSua(item);
                        setTrangthaiCapNhat(true);
                      }}
                      style={{
                        backgroundColor: "transparent",
                        border: "none",
                        color: "orange",
                        cursor: "pointer",
                        marginRight: "8px",
                        fontSize: "18px",
                      }}
                    >
                      <td
                        style={{
                          padding: "12px",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <EditOutlined
                          style={{ color: "#f59e0b", fontSize: "20px" }}
                        />
                      </td>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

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
                color: trangHienTai === 1 ? "#9ca3af" : "#2563eb",
                cursor: trangHienTai === 1 ? "not-allowed" : "pointer",
                fontWeight: 500,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (trangHienTai !== 1)
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#fff";
              }}
            >
              {"<"}
            </button>

            {Array.from({ length: tongSoTrang }, (_, i) => i + 1).map(
              (page) => (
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
                    fontWeight: page === trangHienTai ? 600 : 500,
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (page !== trangHienTai)
                      e.currentTarget.style.backgroundColor = "#f3f4f6";
                  }}
                  onMouseLeave={(e) => {
                    if (page !== trangHienTai)
                      e.currentTarget.style.backgroundColor = "#fff";
                  }}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => doiTrang(trangHienTai + 1)}
              disabled={trangHienTai === tongSoTrang}
              style={{
                padding: "6px 10px",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                backgroundColor: "#fff",
                color: trangHienTai === tongSoTrang ? "#9ca3af" : "#2563eb",
                cursor:
                  trangHienTai === tongSoTrang ? "not-allowed" : "pointer",
                fontWeight: 500,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (trangHienTai !== tongSoTrang)
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#fff";
              }}
            >
              {">"}
            </button>
          </div>

          {/* --------------------------------------------------------------------------------------------------------------------- */}
          {/* Modal Thêm mới danh mục */}
          {trangthaibangthem && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.3)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  backgroundColor: "#fff",
                  width: "500px",
                  borderRadius: "8px",
                  padding: "24px",
                  position: "relative",
                  border: "1px solid #dcdcdf", 
                }}
              >
                <button
                  onClick={() => setTrangthaibangthem(false)}
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    border: "1px solid #dcdcdf",
                    background: "transparent",
                    fontSize: "20px",
                    cursor: "pointer",
                    borderRadius: "5px",
                    width: "32px",
                    height: "32px",
                    lineHeight: "28px",
                  }}
                >
                  ×
                </button>
                <h2>Thêm mới danh mục</h2>
                <label>Mã danh mục</label>
                <input
                  value={maDanhMucthem}
                  onChange={(e) => setMaDanhMucThem(e.target.value)}
                  style={{
                    width: "100%",
                    height: "35px",
                    marginBottom: "12px",
                    border: "1px solid #dcdcdf",
                    borderRadius: "5px",
                    paddingLeft: "8px",
                  }}
                />
                <label>Tên danh mục</label>
                <input
                  value={tenDanhMucThem}
                  onChange={(e) => setTenDanhMucThem(e.target.value)}
                  style={{
                    width: "100%",
                    height: "35px",
                    marginBottom: "12px",
                    border: "1px solid #dcdcdf",
                    borderRadius: "5px",
                    paddingLeft: "8px",
                  }}
                />
                Trạng thái
                <div
                  style={{
                    borderBottom: "1px solid #dcdcdf",

                    borderRadius: "5px",
                    padding: "8px",
                    marginTop: "6px",
                  }}
                >
                  <label>
                    <input
                      type="radio"
                      name="status"
                      defaultChecked
                      checked={trangThaithem === "ACTIVE"}
                      onChange={() => setTrangThaithem("ACTIVE")}
                    />{" "}
                    Đang hoạt động
                  </label>

                  <label style={{ marginLeft: "16px" }}>
                    <input
                      type="radio"
                      name="status"
                      checked={trangThaithem === "INACTIVE"}
                      onChange={() => setTrangThaithem("INACTIVE")}
                    />{" "}
                    Ngừng hoạt động
                  </label>

                  {/* ------------------ */}
                </div>
                <div style={{ textAlign: "right", marginTop: "20px" }}>
                  <button
                    style={{
                      width: 70,
                      height: 40,
                      border: "1px solid #dcdcdf", 
                      borderRadius: "10px",
                      fontSize: 17,
                      cursor: "pointer",
                      marginRight: "10px",
                    }}
                    onClick={() => setTrangthaibangthem(false)}
                  >
                    Hủy
                  </button>

                  <button
                    onClick={handleThemDanhMuc}
                    style={{
                      width: 70,
                      height: 40,
                      border: "1px solid #dcdcdf", 
                      backgroundColor: "#0a6dc2",
                      color: "white",
                      borderRadius: "10px",
                      fontSize: 17,
                      cursor: "pointer",
                    }}
                  >
                    Thêm
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* --------------------------------------------------------------------------------------------------------------------------------------- */}
          {/* Modal Cập nhật danh mục */}
          {trangthaiCapNhat && danhMucDangSua && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.3)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
              }}
            >
              <div
                style={{
                  backgroundColor: "#fff",
                  width: "500px",
                  borderRadius: "8px",
                  padding: "32px 24px",
                  position: "relative",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  fontFamily: "Arial, sans-serif",
                }}
              >
                <button
                  onClick={() => setTrangthaiCapNhat(false)}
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

                <h2
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    marginBottom: "20px",
                  }}
                >
                  Cập nhật danh mục
                </h2>

                <label
                  style={{
                    display: "block",
                    fontWeight: 500,
                    marginBottom: "6px",
                  }}
                >
                  Mã danh mục <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  value={danhMucDangSua.category_code}
                  onChange={(e) =>
                    setDanhMucDangSua({
                      ...danhMucDangSua,
                      category_code: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    height: "38px",
                    border: "1px solid #dcdcdf",
                    borderRadius: "6px",
                    padding: "0 10px",
                    marginBottom: "16px",
                    outline: "none",
                  }}
                />

                <label
                  style={{
                    display: "block",
                    fontWeight: 500,
                    marginBottom: "6px",
                  }}
                >
                  Tên danh mục <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  value={danhMucDangSua.category_name}
                  onChange={(e) =>
                    setDanhMucDangSua({
                      ...danhMucDangSua,
                      category_name: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    height: "38px",
                    border: "1px solid #dcdcdf",
                    borderRadius: "6px",
                    padding: "0 10px",
                    marginBottom: "20px",
                    outline: "none",
                  }}
                />

                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: 500,
                      marginBottom: "8px",
                    }}
                  >
                    Trạng thái
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="status_update"
                      checked={danhMucDangSua.status === "ACTIVE"}
                      onChange={() =>
                        setDanhMucDangSua({
                          ...danhMucDangSua,
                          status: "ACTIVE",
                        })
                      }
                      style={{ accentColor: "#1677ff" }}
                    />{" "}
                    Đang hoạt động
                  </label>
                  <label style={{ marginLeft: "16px" }}>
                    <input
                      type="radio"
                      name="status_update"
                      checked={danhMucDangSua.status === "INACTIVE"}
                      onChange={() =>
                        setDanhMucDangSua({
                          ...danhMucDangSua,
                          status: "INACTIVE",
                        })
                      }
                      style={{ accentColor: "#1677ff" }}
                    />{" "}
                    Ngừng hoạt động
                  </label>
                </div>

                <div
                  style={{
                    borderBottom: "1px solid #dcdcdf",
                    marginBottom: "20px",
                  }}
                ></div>

                <div style={{ textAlign: "right" }}>
                  <button
                    onClick={() => setTrangthaiCapNhat(false)}
                    style={{
                      width: 70,
                      height: 40,
                      border: "1px solid #dcdcdf",
                      borderRadius: "10px",
                      fontSize: 17,
                      cursor: "pointer",
                      marginRight: "10px",
                    }}
                  >
                    Hủy
                  </button>

                  <button
                    onClick={handleCapNhatDanhMuc}
                    style={{
                      width: 70,
                      height: 40,
                      border: "1px solid #dcdcdf",
                      backgroundColor: "#0a6dc2",
                      color: "white",
                      borderRadius: "10px",
                      fontSize: 17,
                      cursor: "pointer",
                    }}
                  >
                    Lưu
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ---------- */}
        </div>
      </div>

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
          {/* Icon cảnh báo */}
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

          {/* Nội dung */}
          <p
            style={{
              color: "#4b5563",
              fontSize: "15px",
              marginBottom: "24px",
            }}
          >
            Bạn có chắc chắn muốn xóa sản phẩm{" "}
            {/* <b style={{ color: "#111827" }}>{sanPham?.name || "này"}</b> khỏi hệ */}
            thống không?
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
              onClick={xacnhanxoa}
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
