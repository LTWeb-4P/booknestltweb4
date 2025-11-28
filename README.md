# 📚 Booknest - Platform Thảo Luận và Đánh Giá Sách

Booknest là một nền tảng web hiện đại nơi người dùng có thể khám phá sách, đánh giá, thảo luận và chia sẻ kinh nghiệm đọc sách với cộng đồng.

![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-0.1.0-informational)

## ✨ Tính Năng Chính

### 📖 Quản Lý Sách
- **Khám phá sách**: Browse danh sách sách từ Google Books API
- **Tìm kiếm nâng cao**: Tìm kiếm theo tiêu đề, tác giả, thể loại
- **Sắp xếp linh hoạt**: Sắp xếp theo đánh giá, ngày xuất bản, bảy chữ cái
- **Xem chi tiết**: Thông tin đầy đủ (tác giả, nhà xuất bản, ISBN, giá, mô tả)
- **Yêu thích**: Lưu sách vào danh sách yêu thích

### ⭐ Đánh Giá & Bình Luận
- **Đánh giá sách**: Gửi đánh giá với rating (1-5 sao)
- **Hai hệ thống đánh giá**: Google Books rating + Community rating
- **Quản lý đánh giá**: Chỉnh sửa, xóa đánh giá của bạn

### 💬 Diễn Đàn Thảo Luận
- **Tạo bài viết**: Bắt đầu cuộc thảo luận
- **Thẻ bài viết**: Phân loại (Thảo luận, Gợi ý, Spoiler)
- **Ghim bài viết**: Ghim bài quan trọng
- **Khóa bài viết**: Ngừng bình luận nếu cần
- **Bình luận**: Thảo luận chi tiết

### 👤 Hồ Sơ Người Dùng
- **Thông tin cá nhân**: Tên, email, số điện thoại, ngày sinh
- **Tải ảnh đại diện**: Upload custom avatar
- **Tiểu sử**: Viết giới thiệu
- **Thống kê**: Xem số đánh giá, bài viết, người theo dõi

### 🌍 Đa Ngôn Ngữ & Giao Diện
- **Hỗ trợ ngôn ngữ**: Tiếng Việt & English
- **Dark Mode**: Chế độ tối
- **Responsive Design**: Tối ưu desktop, tablet, mobile

## 🏗️ Kiến Trúc Dự Án

```
BooknestTeam4/
├── src/
│   ├── api/
│   │   ├── services/
│   │   ├── axiosInstance.ts
│   │   └── types.ts
│   ├── components/
│   │   ├── ui/
│   │   └── ...
│   ├── hooks/
│   │   ├── api/
│   │   └── ...
│   ├── utils/
│   │   └── dateUtils.ts
│   └── App.tsx
├── public/
├── package.json
├── vite.config.ts
└── swagger.json
```

## 🛠️ Công Nghệ

**Frontend**: React 18 • TypeScript • Vite • Tailwind CSS • Shadcn/ui  
**Backend**: ASP.NET Core • SQL Server • Azure  
**APIs**: Google Books API • Custom REST API

## 📋 Yêu Cầu

- Node.js >= 16.x
- npm >= 8.x

## 🚀 Cài Đặt & Chạy

### 1. Clone & Install
```bash
git clone https://github.com/BooknestTeam4/booknest.git
cd BooknestTeam4
npm install
```

### 2. Cấu hình Environment
Tạo file `.env`:
```env
VITE_API_URL=localhost:8000/api
```

### 3. Chạy Development
```bash
npm run dev
```

### 4. Build Production
```bash
npm run build
```
### DEMO DỰ ÁN
https://booknestltweb-4p.vercel.app/

## 🔧 API Endpoints

### Books
```
GET /api/books/search
GET /api/books/{id}
```

### Reviews
```
GET /api/reviews
GET /api/reviews/book/{id}
POST /api/reviews
PUT /api/reviews/{id}
DELETE /api/reviews/{id}
```

### Forum
```
GET /api/forum/posts
POST /api/forum/posts
PUT /api/forum/posts/{id}
DELETE /api/forum/posts/{id}
GET /api/forum/comments
POST /api/forum/comments
```

### Users
```
GET /api/users
GET /api/users/me
PUT /api/users/{id}
```

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET /api/auth/verify-email
```

## 📝 License
MIT License

---

Made with ❤️ by LTWeb-4P
