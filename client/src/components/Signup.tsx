// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { notification } from "antd";

// export default function Signup() {
//   const navigate = useNavigate();

//   // 🟢 Notification setup
//   const [api, contextHolder] = notification.useNotification();

//   const openSuccess = () => {
//     api.success({
//       message: "Đăng ký thành công 🎉",
//       description: "Đang chuyển đến trang đăng nhập...",
//       placement: "topRight",
//     });
//   };

//   const openError = (m: string) => {
//     api.error({
//       message: "Đăng ký thất bại ❌",
//       description: m,
//       placement: "topRight",
//     });
//   };

//   // State lưu giá trị input
//   const [hoVaTenDem, setHoVaTenDem] = useState("");
//   const [ten, setTen] = useState("");
//   const [email, setEmail] = useState("");
//   const [matKhau, setMatKhau] = useState("");
//   const [xacNhanMatKhau, setXacNhanMatKhau] = useState("");
//   const [dongYDieuKhoan, setDongYDieuKhoan] = useState(false);

//   // State lưu thông báo lỗi
//   const [loi, setLoi] = useState<{
//     hoVaTenDem?: string;
//     ten?: string;
//     email?: string;
//     matKhau?: string;
//     xacNhanMatKhau?: string;
//     dongYDieuKhoan?: string;
//   }>({});

//   // State danh sách user
//   const [danhSachTaiKhoan, setDanhSachTaiKhoan] = useState<any[]>([]);

//   // Lấy danh sách user từ db.json
//   useEffect(() => {
//     axios
//       .get("http://localhost:3000/users")
//       .then((res) => setDanhSachTaiKhoan(res.data))
//       .catch((err) => console.error("Lỗi khi lấy users:", err));
//   }, []);

//   // 🟢 Hàm xử lý đăng ký
//   const xuLyDangKy = (suKien: React.FormEvent) => {
//     suKien.preventDefault();

//     const danhSachLoi: {
//       hoVaTenDem?: string;
//       ten?: string;
//       email?: string;
//       matKhau?: string;
//       xacNhanMatKhau?: string;
//       dongYDieuKhoan?: string;
//     } = {};

//     // Kiểm tra họ và tên đệm
//     if (!hoVaTenDem.trim()) danhSachLoi.hoVaTenDem = "Vui lòng nhập họ và tên đệm";

//     // Kiểm tra tên
//     if (!ten.trim()) danhSachLoi.ten = "Vui lòng nhập tên";

//     // Kiểm tra email hợp lệ
//     if (!email.includes("@")) danhSachLoi.email = "Email không hợp lệ";

//     // Kiểm tra email đã tồn tại
//     const tonTai = danhSachTaiKhoan.some((user) => user.email === email);
//     if (tonTai) danhSachLoi.email = "Email này đã tồn tại";

//     if (matKhau.length < 8) danhSachLoi.matKhau = "Mật khẩu phải từ 8 ký tự trở lên";

//     // Kiểm tra xác nhận mật khẩu
//     if (matKhau !== xacNhanMatKhau)
//       danhSachLoi.xacNhanMatKhau = "Mật khẩu nhập lại không khớp";

//     // Kiểm tra đồng ý điều khoản
//     if (!dongYDieuKhoan)
//       danhSachLoi.dongYDieuKhoan = "Bạn phải đồng ý với điều khoản";

//     // Cập nhật danh sách lỗi
//     setLoi(danhSachLoi);

//     // Nếu không có lỗi thì gửi POST
//     if (Object.keys(danhSachLoi).length === 0) {
//       axios
//         .post("http://localhost:3000/users", {
//           id: Date.now(),
//           "full name": hoVaTenDem + " " + ten,
//           email: email,
//           password: matKhau,
//           status: "ACTIVE",
//           created_at: new Date().toISOString(),
//         })
//         .then(() => {
//           openSuccess();
//           setTimeout(() => navigate("/login"), 1500);

//           // Reset form
//           setHoVaTenDem("");
//           setTen("");
//           setEmail("");
//           setMatKhau("");
//           setXacNhanMatKhau("");
//           setDongYDieuKhoan(false);

//           // Lấy lại user mới
//           return axios.get("http://localhost:3000/users");
//         })
//         .then((res) => setDanhSachTaiKhoan(res.data))
//         .catch((err) => {
//           console.error("Lỗi khi đăng ký:", err);
//           openError("Vui lòng thử lại sau!");
//         });
//     } else {
//       openError("Vui lòng kiểm tra lại thông tin!");
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "100vh",
//         backgroundColor: "#fff",
//         padding: "16px",
//       }}
//     >
//       {contextHolder}
//       <div style={{ width: "100%", maxWidth: "360px", textAlign: "center" }}>
//         <h1 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "8px" }}>
//           Đăng ký tài khoản
//         </h1>
//         <p style={{ color: "#6b7280", marginBottom: "24px" }}>
//           Đăng ký tài khoản để sử dụng dịch vụ
//         </p>

//         <form
//           onSubmit={xuLyDangKy}
//           style={{ display: "flex", flexDirection: "column", gap: "16px" }}
//         >
//           {/* Họ và tên đệm + Tên */}
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "1fr 1fr",
//               gap: "32px",
//               width: "100%",
//             }}
//           >
//             {/* Họ và tên đệm */}
//             <div>
//               <input
//                 type="text"
//                 placeholder="Họ và tên đệm"
//                 value={hoVaTenDem}
//                 onChange={(e) => {
//                   setHoVaTenDem(e.target.value);
//                   if (loi.hoVaTenDem && e.target.value.trim() !== "")
//                     setLoi({ ...loi, hoVaTenDem: undefined });
//                 }}
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   border: "1px solid #d1d5db",
//                   borderRadius: "6px",
//                 }}
//               />
//               {loi.hoVaTenDem && (
//                 <span style={{ color: "red", fontSize: "12px", display: "block", marginTop: "5px", textAlign: "left" }}>
//                   {loi.hoVaTenDem}
//                 </span>
//               )}
//             </div>

//             {/* Tên */}
//             <div>
//               <input
//                 type="text"
//                 placeholder="Tên"
//                 value={ten}
//                 onChange={(e) => {
//                   setTen(e.target.value);
//                   if (loi.ten && e.target.value.trim() !== "")
//                     setLoi({ ...loi, ten: undefined });
//                 }}
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   border: "1px solid #d1d5db",
//                   borderRadius: "6px",
//                 }}
//               />
//               {loi.ten && (
//                 <span style={{ color: "red", fontSize: "12px", display: "block", marginTop: "5px", textAlign: "left" }}>
//                   {loi.ten}
//                 </span>
//               )}
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <input
//               type="text"
//               placeholder="you@company.com"
//               value={email}
//               onChange={(e) => {
//                 setEmail(e.target.value);
//                 if (loi.email && e.target.value.includes("@"))
//                   setLoi({ ...loi, email: undefined });
//               }}
//               style={{
//                 width: "100%",
//                 padding: "10px",
//                 border: "1px solid #d1d5db",
//                 borderRadius: "6px",
//               }}
//             />
//             {loi.email && (
//               <span style={{ color: "red", fontSize: "12px", display: "block", marginTop: "5px", textAlign: "left" }}>
//                 {loi.email}
//               </span>
//             )}
//           </div>

//           {/* Mật khẩu */}
//           <div>
//             <input
//               type="password"
//               placeholder="Mật khẩu"
//               value={matKhau}
//               onChange={(e) => {
//                 setMatKhau(e.target.value);
//                 if (loi.matKhau && e.target.value.length >= 6)
//                   setLoi({ ...loi, matKhau: undefined });
//               }}
//               style={{
//                 width: "100%",
//                 padding: "10px",
//                 border: "1px solid #d1d5db",
//                 borderRadius: "6px",
//               }}
//             />
//             {loi.matKhau && (
//               <span style={{ color: "red", fontSize: "12px", display: "block", marginTop: "5px", textAlign: "left" }}>
//                 {loi.matKhau}
//               </span>
//             )}
//           </div>

//           {/* Xác nhận mật khẩu */}
//           <div>
//             <input
//               type="password"
//               placeholder="Xác nhận mật khẩu"
//               value={xacNhanMatKhau}
//               onChange={(e) => {
//                 setXacNhanMatKhau(e.target.value);
//                 if (loi.xacNhanMatKhau && e.target.value === matKhau)
//                   setLoi({ ...loi, xacNhanMatKhau: undefined });
//               }}
//               style={{
//                 width: "100%",
//                 padding: "10px",
//                 border: "1px solid #d1d5db",
//                 borderRadius: "6px",
//               }}
//             />
//             {loi.xacNhanMatKhau && (
//               <span style={{ color: "red", fontSize: "12px", display: "block", marginTop: "5px", textAlign: "left" }}>
//                 {loi.xacNhanMatKhau}
//               </span>
//             )}
//           </div>

//           {/* Checkbox */}
//           <label
//             style={{
//               fontSize: "14px",
//               display: "flex",
//               alignItems: "center",
//               gap: "8px",
//               cursor: "pointer",
//               flexWrap: "wrap",
//               textAlign: "left",
//             }}
//           >
//             <input
//               type="checkbox"
//               checked={dongYDieuKhoan}
//               onChange={(e) => {
//                 setDongYDieuKhoan(e.target.checked);
//                 if (e.target.checked && loi.dongYDieuKhoan)
//                   setLoi({ ...loi, dongYDieuKhoan: undefined });
//               }}
//             />
//             <span>
//               Bạn đồng ý với{" "}
//               <a href="#" style={{ color: "#2563eb", textDecoration: "none" }}>
//                 chính sách và điều khoản
//               </a>
//             </span>
//           </label>

//           {loi.dongYDieuKhoan && (
//             <span style={{ color: "red", fontSize: "12px", display: "block", marginTop: "5px", textAlign: "left" }}>
//               {loi.dongYDieuKhoan}
//             </span>
//           )}

//           {/* Nút đăng ký */}
//           <button
//             type="submit"
//             style={{
//               backgroundColor: "#2563eb",
//               color: "#fff",
//               fontWeight: 500,
//               padding: "10px",
//               borderRadius: "6px",
//               border: "none",
//               cursor: "pointer",
//             }}
//           >
//             Đăng ký
//           </button>
//         </form>

//         <p style={{ marginTop: "16px", fontSize: "14px" }}>
//           Bạn đã có tài khoản?{" "}
//           <Link
//             to="/login"
//             style={{ color: "#2563eb", fontWeight: 500, textDecoration: "none" }}
//           >
//             Đăng nhập
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { notification } from "antd";

export default function Signup() {
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();

  const openSuccess = () => {
    api.success({
      message: "Đăng ký thành công 🎉",
      description: "Đang chuyển đến trang đăng nhập...",
      placement: "topRight",
    });
  };

  const openError = (title: string, content: string) => {
    api.error({
      message: title,
      description: content,
      placement: "topRight",
    });
  };

  // State lưu input
  const [hoVaTenDem, setHoVaTenDem] = useState("");
  const [ten, setTen] = useState("");
  const [email, setEmail] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [xacNhanMatKhau, setXacNhanMatKhau] = useState("");
  const [dongYDieuKhoan, setDongYDieuKhoan] = useState(false);
  const [danhSachTaiKhoan, setDanhSachTaiKhoan] = useState<any[]>([]);

  // Lấy danh sách user
  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setDanhSachTaiKhoan(res.data))
      .catch((err) => console.error("Lỗi khi lấy users:", err));
  }, []);

  const xuLyDangKy = (e: React.FormEvent) => {
    e.preventDefault();
    const loi: string[] = [];

    if (!hoVaTenDem.trim()) loi.push("Vui lòng nhập họ và tên đệm.");
    if (!ten.trim()) loi.push("Vui lòng nhập tên.");
    if (!email.includes("@")) loi.push("Email không hợp lệ.");
    const tonTai = danhSachTaiKhoan.some((user) => user.email === email);
    if (tonTai) loi.push("Email này đã tồn tại.");
    if (matKhau.length < 8) loi.push("Mật khẩu phải từ 8 ký tự trở lên.");
    if (matKhau !== xacNhanMatKhau)
      loi.push("Mật khẩu nhập lại không khớp.");
    if (!dongYDieuKhoan) loi.push("Bạn phải đồng ý với điều khoản.");

    if (loi.length > 0) {
      openError("Đăng ký thất bại ❌", loi.join("\n"));
      return;
    }

    // Nếu hợp lệ
    axios
      .post("http://localhost:3000/users", {
        id: Date.now(),
        full_name: hoVaTenDem + " " + ten,
        email,
        password: matKhau,
        status: "ACTIVE",
        created_at: new Date().toISOString(),
      })
      .then(() => {
        openSuccess();
        setTimeout(() => navigate("/login"), 1500);
        // Reset form
        setHoVaTenDem("");
        setTen("");
        setEmail("");
        setMatKhau("");
        setXacNhanMatKhau("");
        setDongYDieuKhoan(false);
        return axios.get("http://localhost:3000/users");
      })
      .then((res) => setDanhSachTaiKhoan(res.data))
      .catch((err) => {
        console.error("Lỗi khi đăng ký:", err);
        openError("Lỗi hệ thống ⚠️", "Vui lòng thử lại sau.");
      });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#fff",
        padding: "16px",
      }}
    >
      {contextHolder}
      <div style={{ width: "100%", maxWidth: "360px", textAlign: "center" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "8px" }}>
          Đăng ký tài khoản
        </h1>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>
          Đăng ký tài khoản để sử dụng dịch vụ
        </p>

        <form
          onSubmit={xuLyDangKy}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          {/* Họ và tên đệm + Tên */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "32px",
              width: "100%",
            }}
          >
            <input
              type="text"
              placeholder="Họ và tên đệm"
              value={hoVaTenDem}
              onChange={(e) => setHoVaTenDem(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
              }}
            />

            <input
              type="text"
              placeholder="Tên"
              value={ten}
              onChange={(e) => setTen(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
              }}
            />
          </div>

          <input
            type="text"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
            }}
          />

          <input
            type="password"
            placeholder="Mật khẩu"
            value={matKhau}
            onChange={(e) => setMatKhau(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
            }}
          />

          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            value={xacNhanMatKhau}
            onChange={(e) => setXacNhanMatKhau(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
            }}
          />

          <label
            style={{
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              flexWrap: "wrap",
              textAlign: "left",
            }}
          >
            <input
              type="checkbox"
              checked={dongYDieuKhoan}
              onChange={(e) => setDongYDieuKhoan(e.target.checked)}
            />
            <span>
              Bạn đồng ý với{" "}
              <a
                href="#"
                style={{ color: "#2563eb", textDecoration: "none" }}
              >
                chính sách và điều khoản
              </a>
            </span>
          </label>

          <button
            type="submit"
            style={{
              backgroundColor: "#2563eb",
              color: "#fff",
              fontWeight: 500,
              padding: "10px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Đăng ký
          </button>
        </form>

        <p style={{ marginTop: "16px", fontSize: "14px" }}>
          Bạn đã có tài khoản?{" "}
          <Link
            to="/login"
            style={{
              color: "#2563eb",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}
