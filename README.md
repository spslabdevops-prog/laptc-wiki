# LapTC Wiki (`wiki.laptc.cloud`)

Trang chia sẻ kiến thức nền tảng về **System Administration / DevOps / IT Infrastructure** dành cho người mới bắt đầu, xây dựng bằng **Astro Starlight**.

## Công nghệ sử dụng

- **Framework**: [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/)
- **Ngôn ngữ**: Song ngữ Việt–Anh (Tiếng Việt mặc định tại `/`, Tiếng Anh tại `/en/`)
- **Sơ đồ**: [astro-mermaid](https://github.com/joesaby/astro-mermaid) + Mermaid.js (tự động đổi theme Light/Dark)
- **Tìm kiếm**: Pagefind (tĩnh, hoạt động offline, hỗ trợ tiếng Việt)
- **Font**: Inter Variable & JetBrains Mono Variable (đóng gói nội bộ qua Fontsource)
- **Đóng gói & Phục vụ**: Multi-stage Docker (`node:24-alpine` -> `nginx:1.27-alpine`)

## Cấu trúc thư mục

```text
wiki/
├── deploy/
│   └── nginx.conf              # Cấu hình Nginx bên trong container
├── public/
│   └── favicon.svg             # Favicon biểu tượng terminal (>_)
├── src/
│   ├── assets/
│   │   └── logo.svg            # Logo header
│   ├── components/
│   │   ├── LabChecklist.astro  # Checklist thực hành lưu trạng thái vào localStorage
│   │   ├── LessonMeta.astro    # Thanh metadata đầu bài (cấp độ, thời lượng, yêu cầu)
│   │   └── ThemeProvider.astro # Mặc định Dark-first cho người truy cập lần đầu
│   ├── content/
│   │   └── docs/               # Nội dung bài viết Markdown / MDX (VI ở gốc, EN ở en/)
│   ├── styles/
│   │   └── custom.css          # Theme Terminal / DevOps Modern
│   └── content.config.ts       # Khai báo Content Collection cho Starlight
├── templates/                  # Mẫu bài học, lab, cheatsheet chuẩn hóa
├── astro.config.mjs            # Cấu hình Starlight, i18n, Mermaid & Sidebar
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── DEPLOY.md                   # Hướng dẫn deploy lên Linux VPS (<VPS_IP>)
```

## Chạy phát triển trên máy cá nhân

Yêu cầu: **Node.js >= 22.23.4** (khuyến nghị Node 24 LTS).

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:4321`.

### Kiểm tra kiểu & build production

```bash
npx astro check
npm run build
npm run preview
```

## Quy trình viết bài mới

1. Chọn mẫu phù hợp trong thư mục `templates/`:
   - `templates/lesson.mdx` cho bài kiến thức chuẩn 5 phần
   - `templates/lab.mdx` cho bài thực hành từng bước
   - `templates/cheatsheet.mdx` cho bảng tra cứu nhanh
2. Copy vào đúng thư mục trong `src/content/docs/<module>/ten-bai.mdx` (bản tiếng Anh đặt tương ứng tại `src/content/docs/en/<module>/ten-bai.mdx`).
3. Khai báo đường dẫn (slug) vào mục `sidebar` trong `astro.config.mjs`.
4. Lưu ý khi viết sơ đồ Mermaid: luôn bọc dấu ngoặc kép quanh nhãn có ký tự đặc biệt như `( )`, `/`, `:` (ví dụ: `A["Thư mục gốc (/)"]`).

## Triển khai lên VPS

Xem hướng dẫn chi tiết tại [DEPLOY.md](./DEPLOY.md).
