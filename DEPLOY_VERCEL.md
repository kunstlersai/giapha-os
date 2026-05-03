# Deploy `giapha-os` lên Vercel

## 1. Đẩy code lên GitHub
- Commit + push toàn bộ code của project.
- Nếu app nằm trong thư mục con `giapha-os`, giữ nguyên cấu trúc.

## 2. Tạo project trên Vercel
- Vào Vercel: `Add New Project`.
- Chọn repo GitHub chứa code.
- Nếu app nằm trong thư mục con:
  - `Root Directory` = `giapha-os`
- Framework: `Next.js` (Vercel tự nhận).

## 3. Cấu hình Environment Variables trên Vercel
Thêm các biến sau (Production, và Preview nếu cần):

```env
SITE_NAME=Gia phả Tộc Lê Tấn
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=YOUR_PUBLISHABLE_KEY
DEMO_DOMAIN=YOUR_OPTIONAL_DEMO_DOMAIN
```

Ghi chú:
- `DEMO_DOMAIN` là tùy chọn.
- Sau khi đổi env, cần redeploy.

## 4. Cấu hình Supabase Auth cho domain Vercel
Vào Supabase Dashboard:
- `Authentication` -> `URL Configuration`

Thiết lập:
- `Site URL`:
  - `https://<your-vercel-project>.vercel.app`
- `Redirect URLs` thêm:
  - `https://<your-vercel-project>.vercel.app/**`
  - `https://<your-custom-domain>/**` (nếu dùng domain riêng)

## 5. Deploy
- Bấm `Deploy` trên Vercel.
- Sau khi deploy xong, kiểm tra:
  - `/login`
  - `/dashboard`
  - `/dashboard/members?view=tree`

## 6. Lỗi thường gặp
- Đăng nhập xong bị văng ra ngoài:
  - Sai `Site URL` hoặc thiếu `Redirect URLs` trong Supabase.
- Trang trắng/lỗi env:
  - Thiếu `NEXT_PUBLIC_SUPABASE_URL` hoặc `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`.
- Sửa env nhưng web không đổi:
  - Redeploy lại project trên Vercel.

