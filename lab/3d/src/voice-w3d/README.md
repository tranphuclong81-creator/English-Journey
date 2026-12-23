# Giọng đọc thu sẵn cho phòng Writing
Cùng mô hình và cùng vai với phòng Food (Kokoro-82M, Apache 2.0, xem `../voice`): n Emma đọc câu hỏi, đường nước và cụm từ · m George kể đường đi của chai · h Heart cho đoạn buồn.

Cần có trước khi thu (không để trong repo):
- Thư mục mô hình `VX`: `kokoro-v1.0.onnx` và `voices-v1.0.bin` (GitHub thewh1teagle/kokoro-onnx, bản model-files-v1.0), `config.json` (nằm trong gói `kokoro-onnx`).
- Python 3.9 trở lên với `onnxruntime numpy misaki num2words spacy addict regex faster-whisper` và `en_core_web_sm` 3.8. Không cần espeak: chữ nào chưa có phiên âm thì `rec.py` dừng lại và báo để ghi thêm vào `PH` trong `reads.py`.
- `ffmpeg`, và Whisper `base.en` có sẵn trong máy.

1. Câu cần đọc nằm trong bảng `talk` của `js/w3d/<chủ đề>.js`, cộng với mọi cụm từ và câu ví dụ trong `phrases`.
   `python3 lines.py shower > lines.json`
2. Thu (chia phần để chạy song song, máy 16 GB thì tối đa 2 phần vì mỗi phần tốn hơn 1 GB bộ nhớ). Cách nhấn, cách ngắt và phiên âm riêng nằm ở `reads.py`.
   `VX=<thư mục mô hình> FF=<ffmpeg> python3 rec.py lines.json out 0 2` và `… out 1 2`
   Mỗi câu thu 4 đến 6 bản, Whisper nghe lại để bỏ bản đọc sai, rồi giữ bản có ngữ điệu lên xuống nhiều nhất.
3. Ghép thành `audio/c3d/w-shower-*.mp3` và bảng tra `js/w3d/shower-voice.js`.
   `python3 pack.py shower out`

Đổi câu nào trong `shower.js` thì chạy lại ba bước trên, chỉ câu đã đổi mới phải thu lại. Câu chưa thu thì game im lặng, không đọc bằng giọng máy.
