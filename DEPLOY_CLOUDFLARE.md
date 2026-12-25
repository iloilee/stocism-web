# Hướng Dẫn Deploy STOA lên Cloudflare Pages (`stocism.anubis.id.vn`)

Dự án **STOA — Thành Trì Nội Tâm** là ứng dụng Static SPA 100% client-side (`Vite + React + Three.js`), đã tích hợp sẵn cấu hình tối ưu cho Cloudflare Pages:
- `public/_redirects`: Chuyển hướng mọi route về `/index.html` (`200`).
- `public/_headers`: Cache immutable 1 năm cho `/assets/*` và `/models/*` (`.glb`) cùng các Security Headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

---

## Cách 1: Tự động qua GitHub (Khuyên dùng)

1. Đăng nhập **Cloudflare Dashboard** → chọn **Workers & Pages** → **Create** → chuyển sang tab **Pages** → **Connect to Git**.
2. Chọn repository **`iloilee/stocism-web`** (nhánh `main`).
3. Nhập cấu hình Build:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Bấm **Save and Deploy**. Sau khoảng 1 phút, bản build sẽ chạy tại `*.pages.dev`.

---

## Cách 2: Deploy trực tiếp qua Wrangler CLI

Chạy trong thư mục dự án (`c:\Users\ANUBIS\Desktop\stocism`):

```bash
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name stocism-anubis
```

---

## Gắn tên miền `stocism.anubis.id.vn`

1. Trong **Cloudflare Dashboard** → **Workers & Pages** → mở dự án Pages vừa tạo → chuyển sang tab **Custom domains**.
2. Bấm **Set up a custom domain** → nhập chính xác: `stocism.anubis.id.vn` → **Continue**.
3. Vì domain gốc `anubis.id.vn` đã nằm trên Cloudflare DNS, hệ thống sẽ tự tạo bản ghi `CNAME` (Proxy bật) và cấp chứng chỉ SSL/TLS sau 1–2 phút.

### Mẹo tối ưu cho Zone `anubis.id.vn`
- **SSL/TLS → Overview:** đặt chế độ **`Full (strict)`**.
- **Speed → Optimization:** bật **`Brotli`** để nén tối đa các file `.glb` và JS bundle.
