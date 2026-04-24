# Hướng dẫn Chạy Dự án Fullstack

Dự án này bao gồm:
- **Backend**: ASP.NET Core API (C#) sử dụng EF Core và SQLite.
- **Frontend**: React (Vite) sử dụng Axios để gọi API.

## 1. Yêu cầu hệ thống
- .NET SDK (đã cài đặt)
- Node.js & npm (đã cài đặt)

## 2. Cách chạy Backend
Mở một terminal mới và chạy các lệnh sau:
```bash
cd Backend/MyApi
dotnet run
```
Backend sẽ chạy tại: `http://localhost:5092` (bạn có thể xem Swagger UI tại `http://localhost:5092/openapi/v1.json` tùy cấu hình).

## 3. Cách chạy Frontend
Mở thêm một terminal khác và chạy:
```bash
cd Frontend
npm run dev
```
Frontend sẽ chạy tại: `http://localhost:5173`

## 4. Các tính năng đã thực hiện (CRUD)
Trong trang chủ (Home), bạn có thể:
- **GET**: Tự động tải danh sách từ database khi mở trang.
- **POST**: Nhập tên công việc và nhấn "Thêm".
- **PUT**: Nhấn nút "Làm/Xong" để cập nhật trạng thái hoàn thành.
- **DELETE**: Nhấn nút "Xóa" để gỡ bỏ khỏi database.
