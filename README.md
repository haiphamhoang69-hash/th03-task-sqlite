# TH03 — Ứng dụng quản lý công việc lưu SQLite cục bộ

## 1. Giới thiệu

TH03 – Task Manager là ứng dụng quản lý công việc được xây dựng bằng React Native và Expo. Ứng dụng cho phép người dùng thêm, xem, chỉnh sửa, xóa và tìm kiếm công việc. Dữ liệu được lưu trữ bằng SQLite trên thiết bị, giúp dữ liệu vẫn được giữ lại khi đóng và mở lại ứng dụng.

## 2. Chức năng chính

- **Hiển thị công việc:** Sử dụng FlatList để hiển thị danh sách công việc.
- **Thêm công việc:** Nhập tên công việc mới và lưu vào cơ sở dữ liệu.
- **Chỉnh sửa công việc:** Cập nhật nội dung công việc đã tạo.
- **Xóa công việc:** Có xác nhận trước khi xóa.
- **Tìm kiếm:** Tìm công việc theo nội dung.
- **Quản lý trạng thái:** Đánh dấu công việc đã hoàn thành hoặc chưa hoàn thành.
- **Kiểm tra dữ liệu:** Không cho phép thêm công việc có nội dung trống.
- **Lưu trữ dữ liệu:** Sử dụng SQLite để lưu dữ liệu trên thiết bị, không bị mất khi thoát ứng dụng.

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- expo-sqlite
- SQLite
- FlatList
- TextInput
- React Hooks: useState, useEffect

## 4. Cấu trúc thư mục

```text
th03-task-sqlite/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── db/
    │   └── tasksDb.js
    └── components/
        └── TaskRow.js
```

## 5. Cơ sở dữ liệu SQLite

Các câu lệnh SQL được sử dụng:

- `CREATE TABLE`: Tạo bảng công việc.
- `INSERT`: Thêm công việc.
- `SELECT`: Lấy danh sách công việc.
- `UPDATE`: Cập nhật công việc và trạng thái.
- `DELETE`: Xóa công việc.

Các thao tác truy vấn sử dụng tham số `?` để truyền dữ liệu.

## 6. Cài đặt và chạy ứng dụng

### Bước 1: Cài đặt thư viện

Mở Terminal tại thư mục dự án và chạy:

```bash
npm install
npx expo install expo-sqlite
```

### Bước 2: Khởi chạy ứng dụng

```bash
npx expo start --tunnel --clear
```

### Bước 3: Mở ứng dụng

- Cài đặt Expo Go trên điện thoại.
- Quét mã QR được hiển thị trong Terminal.
- Chờ ứng dụng tải và khởi chạy trên điện thoại.

## 7. Hình ảnh

Ảnh 1: Trang chủ và thêm


<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/9d59ecfe-f6dc-4029-9ab2-d9d34c71cf76" />


Ảnh 2: Nút Xóa


<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/9224381d-21b8-4178-88af-020f3ad83063" />


Ảnh 3: Nút sửa


<img width="1170" height="1002" alt="image" src="https://github.com/user-attachments/assets/2aa5eb35-a420-45e2-ab0c-f6aa33dce22d" />


## 8. Kết luận

Ứng dụng Task Manager hoàn thành các chức năng quản lý công việc cơ bản, sử dụng SQLite để lưu trữ dữ liệu cục bộ trên thiết bị. Qua quá trình kiểm thử, dữ liệu vẫn được giữ lại sau khi đóng và mở lại ứng dụng.
