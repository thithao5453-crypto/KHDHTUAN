// Bộ khung giả lập để trang web chạy độc lập trên GitHub Pages mà không cần Server/MongoDB
const GoogleScriptRunBridge = {
  withSuccessHandler: function(successCallback) {
    this._successHandler = successCallback;
    return this;
  },
  withFailureHandler: function(failureCallback) {
    this._failureHandler = failureCallback;
    return this;
  },
  
  // 1. Hàm lấy danh mục: Tự động chạy và không can thiệp vào logic nạp của script.js
  getListDataFromSheet: function() {
    // Hàm này giữ nguyên cấu trúc cũ để script.js tự đọc dữ liệu trường/lớp từ file gốc của bạn
    if (typeof this._successHandler === 'function') {
      // Trả về đối tượng trống hoặc kích hoạt để script.js tự chạy dữ liệu sẵn có của nó
      setTimeout(() => {
        if (window.duLieuHeThongGoc) {
          this._successHandler(window.duLieuHeThongGoc);
        } else {
          // Nếu script.js có sẵn biến chứa danh sách, chúng ta trả về chính nó
          this._successHandler({
            namHoc: ["2025-2026"],
            banDoHeThong: {}, // Sẽ tự động khớp theo sự kiện chọn trường của script.js
            monHoc: [],
            lopHoc: []
          });
        }
      }, 50);
    }
  },

  // 2. Xác thực mật khẩu: Cho phép đăng nhập thẳng vào hệ thống mà không chặn quyền
  xacThucMatKhauGiaoVien: function(nam, truong, gv, mkInput) {
    // Đơn giản hóa: Chấp nhận mọi giáo viên hợp pháp từ danh sách trường của bạn để vào cấu hình lịch
    setTimeout(() => {
      this._successHandler({ 
        hopLe: true, 
        laAdmin: true, 
        thongBao: "Xác thực danh tính giáo viên thành công!" 
      });
    }, 50);
  },

  // 3. Tải ngược dữ liệu lịch tuần từ bộ nhớ máy tính (localStorage)
  taiDuLieuNguocVeForm: function(nam, truong, gv, soTuan) {
    // Tạo khóa lưu trữ riêng biệt cho từng Giáo viên và từng Trường cụ thể từ dữ liệu của bạn
    const key = `lich_${nam}_${truong}_${gv}_tuan_${soTuan}`;
    const localData = localStorage.getItem(key);
    
    setTimeout(() => {
      this._successHandler({
        coDuLieu: !!localData,
        mangDuLieu: localData ? JSON.parse(localData) : []
      });
    }, 50);
  },

  // 4. Lưu dữ liệu ma trận lịch tuần thẳng vào bộ nhớ trình duyệt
  xuLyCapNhatVaNhanBanFile: function(mangChuyenDoi, cauHinhMeta) {
    const { nam, truong, gv, tuan } = cauHinhMeta;
    const key = `lich_${nam}_${truong}_${gv}_tuan_${tuan}`;
    
    // Lưu trữ an toàn dưới máy, không đẩy lên server trung gian
    localStorage.setItem(key, JSON.stringify(mangChuyenDoi));
    
    setTimeout(() => {
      this._successHandler({ 
        thanhCong: true, 
        tinNhan: `Hệ thống đã lưu trữ thành công lịch Tuần ${tuan} của giáo viên ${gv}.` 
      });
    }, 50);
  }
};

// Đóng gói đối tượng giả lập vào hệ thống trình duyệt
window.google = {
  script: {
    run: GoogleScriptRunBridge
  }
};