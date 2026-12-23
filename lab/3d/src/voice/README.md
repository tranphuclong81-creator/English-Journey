# Giọng đọc thu sẵn cho phòng 3D
- Mô hình: Kokoro-82M v1.0 (Apache 2.0), chạy trên máy, không tốn phí theo số chữ. Phiên âm: misaki, giọng Anh-Anh.
- `lines.js` liệt kê mọi câu cần đọc (vai, câu, gói) -> `lines.json`.
- `gen_vox.py <phần> <tổng>` thu từng câu, nhận dạng lại bằng Whisper để bắt chỗ đọc sai; chỉ thu lại câu đã đổi.
- `packvox.js` ghép thành `audio/c3d/*.mp3` và bảng tra `vox.json`; `gen.py` nhúng bảng tra vào `js/class3d.js`.
- `roles.py`: giọng của từng vai (n Emma, h Heart, m George, c bếp trưởng, t thầy, s ông già Noel, g/b bạn trong lớp, mg/mb học sinh).
