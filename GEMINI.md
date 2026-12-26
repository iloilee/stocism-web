# STOA — Thành Trì Nội Tâm (`stocism-web`)

> **Tên miền production:** `https://stocism.anubis.id.vn`  
> **Hạ tầng:** Cloudflare Pages (Static SPA, 100% client-side + `localStorage`)  
> **Ngôn ngữ:** Tiếng Việt thuần (văn phong trang nghiêm, sâu sắc, triết học, không dịch máy).  
> **Miễn trừ quy chuẩn chung:** Dự án này **không** áp dụng `web-ui-conventions.md` (không thêm nút đổi Light/Dark theme, không thêm nút đổi ngôn ngữ VI/EN). Giao diện cố định theo DNA **Dark Mythic Classicism**.

---

## 1. Phân vai Agent Skills (Thứ bậc bắt buộc)

1. **`threejs-skills` (`cloudai-x/threejs-skills`)**: Chịu trách nhiệm cho toàn bộ cảnh 3D (`React Three Fiber`), camera, ánh sáng Chiaroscuro, vật liệu PBR đá cẩm thạch & đồng cổ, và trình nạp `.glb`. Bắt buộc dùng API Three.js hiện đại (`outputColorSpace`, tuyệt đối không dùng `outputEncoding` hay `THREE.Clock` cũ).
2. **`webgl-animation-skills` (`iart-ai/webgl-animation-skills`)**: Chịu trách nhiệm cho custom GLSL Shaders (Pantheon God-Ray, hạt bụi vàng 3D, sương mù đáy đền), chuyển động camera đồng bộ cuộn trang, post-processing (Bloom nhẹ, Vignette) và giải phóng tài nguyên GPU (`dispose`) khi unmount.
3. **`ui-ux-pro-max`**: Thiết kế kiến trúc thông tin, bố cục lưới responsive, độ tương phản chữ dễ đọc cho bài luận dài và các công cụ thực hành tương tác.
4. **`impeccable`**: Đóng vai **Art Director tối cao** — chặn mọi dấu hiệu "AI slop" (cấm card SaaS nhàm chán, cấm gradient tím/xanh neon, cấm animation nảy/lòe loẹt). Chạy audit & polish ở Phase 4.

---

## 2. DNA Thẩm mỹ — Dark Mythic Classicism

### Bảng màu (Tokens cố định)
- **Nền đền tối (Obsidian):** `#0A0A09`
- **Bề mặt đá bazan (Basalt Surface):** `#141311` (glassmorphism đá mờ `backdrop-blur-md`, viền mảnh `rgba(200, 169, 106, 0.16)`)
- **Chữ chính (Cẩm thạch ngà / Alabaster):** `#EAE4D6`
- **Chữ phụ (Đá vôi mờ / Limestone):** `#928B7E`
- **Điểm nhấn thần thoại (Vàng đồng cổ / Burnished Bronze):** `#C8A96A`
- **Ánh sáng điểm (Torch Glow):** `#E6C27A`
- **Ánh sáng Tứ Trụ (Pillar Accents):**
  - Zeno xứ Citium: Đồng xanh cổ `#7FA69A`
  - Epictetus: Bạch kim lạnh `#D8DEE9`
  - Seneca: Hổ phách `#D48C46`
  - Marcus Aurelius: Vàng hoàng gia `#C8A96A`

### Typography (Hỗ trợ đầy đủ dấu tiếng Việt)
- **Display / Tiêu đề lớn:** `'Cormorant Garamond', Georgia, serif` (cỡ lớn kịch tính, chữ in hoa giãn rộng `tracking-[0.2em]`).
- **Nội dung đọc / Triết lý:** `'Newsreader', 'Lora', Georgia, serif` (cảm giác sách khắc bản cổ).
- **Số liệu / Số La Mã / Memento Mori:** `'IBM Plex Mono', monospace`.

### Vật lý chuyển động (Monumental Motion)
- Dùng `Lenis` cho cuộn quán tính mượt, đồng bộ `GSAP ScrollTrigger`.
- Đường cong chuyển động: `power3.out` hoặc `expo.out` (thời lượng `1.0s – 1.8s`), mang trọng lượng của đá và thời gian.
- **Cấm tuyệt đối:** hiệu ứng `bounce`, nhấp nháy neon, gradient tím/xanh SaaS, card dashboard rập khuôn.
- **Film Grain:** Phủ 1 lớp SVG Noise cực mịn (`opacity: 0.035`) toàn màn hình để tạo chiều sâu điện ảnh.
