# DESIGN.md — Hệ thống Thiết kế STOA (Dark Mythic Classicism)

## 1. Triết lý thị giác
STOA mô phỏng không gian nội tâm của một ngôi đền Stoa cổ đại trong đêm: tối sâu, tĩnh lặng, có chiều sâu ánh sáng Chiaroscuro từ mái vòm Pantheon và ngọn đuốc ấm. Mọi thành phần giao diện phải mang cảm giác đá khắc, đồng cổ và giấy cổ — không có chi tiết trang trí thừa.

## 2. Color Tokens

| Token | Hex / RGBA | Vai trò |
| :--- | :--- | :--- |
| `obsidian` | `#0A0A09` | Nền chính toàn trang & nền WebGL |
| `basalt` | `#141311` | Bề mặt panel, bia đá, modal (`rgba(20, 19, 17, 0.72)` + `backdrop-blur(12px)`) |
| `basalt-border` | `rgba(200, 169, 106, 0.16)` | Đường viền mảnh khắc đá |
| `alabaster` | `#EAE4D6` | Văn bản chính, tiêu đề |
| `limestone` | `#928B7E` | Văn bản phụ, chú thích, nhãn |
| `bronze` | `#C8A96A` | Điểm nhấn chính, đường kẻ La Mã, CTA |
| `torch` | `#E6C27A` | Ánh sáng tương tác, trạng thái active |
| `epictetus` | `#D8DEE9` | Ánh sáng trụ Epictetus |
| `seneca` | `#D48C46` | Ánh sáng trụ Seneca |
| `marcus` | `#C8A96A` | Ánh sáng trụ Marcus Aurelius |

## 3. Typography Scale
- **Display (`Cormorant Garamond`):** Tiêu đề Hero (`clamp(2.75rem, 6vw, 5.5rem)`), tên triết gia, tiêu đề phân cảnh; chữ in hoa dùng `letter-spacing: 0.2em`.
- **Body (`Newsreader` / `Lora`):** Đoạn luận giải triết học `1.0625rem – 1.1875rem`, `line-height: 1.75`, độ rộng tối đa `65ch` để đọc sâu không mỏi mắt.
- **Mono (`IBM Plex Mono`):** Số La Mã (`I → C`), thống kê `4.160` tuần Memento Mori, mốc thời gian nhật ký.

## 4. Tương phản trên nền 3D (Scrim & Readability)
- Mọi khối chữ đặt trên `<Canvas>` 3D phải có lớp gradient scrim tối mượt (`linear-gradient` từ `#0A0A09` 85% sang trong suốt) hoặc bề mặt `.basalt-surface` khi vùng sáng 3D (God-Ray / Torch) đi qua phía sau, đảm bảo độ tương phản WCAG AA tối thiểu `4.5:1` cho chữ thường và `3:1` cho chữ lớn.

## 5. Motion, Audio & Khả năng tiếp cận
- **Curves:** `power3.out`, `expo.out` (`1.0s – 1.8s`). Tôn trọng `prefers-reduced-motion: reduce`.
- **Audio:** Âm thanh nền (tiếng gió đền / nhiễu nâu Web Audio API) mặc định **TẮT**, chỉ phát khi người dùng chủ động bật.
- **Privacy:** 100% dữ liệu cá nhân (ngày sinh Memento Mori, Nhật ký Thành Trì, thẻ Lưỡng phân) lưu cục bộ trên `localStorage`, không gửi ra ngoài.
