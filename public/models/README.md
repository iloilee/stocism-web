# Thư mục Mô hình 3D (`.glb`)

Trang web hoạt động mặc định với các mô hình 3D Procedural (Vòng Thiên Cầu & Biểu tượng Tứ Trụ).

Nếu bạn muốn thay thế bằng tượng bán thân 3D quét từ bảo tàng thật:
1. Tải file `.glb` (nên nén dưới `5MB`, tốt nhất `1–2MB` bằng Draco):
   ```bash
   npx @gltf-transform/cli optimize input.glb output.glb --compress draco
   ```
2. Đặt tên chính xác và thả vào thư mục `public/models/` này:
   - `zeno.glb` — Tượng Zeno xứ Citium (SMK KAS745 · CC0)
   - `marcus.glb` — Tượng Marcus Aurelius
   - `seneca.glb` — Tượng Seneca
   - `epictetus.glb` — Tượng Epictetus
3. Cảnh 3D sẽ tự động nạp mô hình và áp vật liệu đá cẩm thạch + ánh sáng Chiaroscuro.
