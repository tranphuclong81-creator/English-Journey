# Reading của một tuần (từ tuần 6)

Khi Thầy Long nói "cập nhật reading tuần N" và gửi ảnh đề:

1. Chép đề từ ảnh vào `src/reading/tuan-N/p1.txt`, `p2.txt`, `p3.txt`. Dòng 1 là tên bài, dòng `> ...` là câu dẫn, dòng chỉ có một chữ cái là đầu đoạn.
2. Viết câu hỏi và đáp án vào `src/reading/tuan-N/de.py`. Chép mẫu từ tuần 6. `TEN` là tên đề.
3. **So từng câu trong bảng đáp án của Thầy với bài đọc.** Tuần 6, bảng gửi kèm là của bản đề khác, chỉ đúng 1/40 câu. Lệch thì hỏi Thầy trước khi đưa lên.
4. `python3 src/reading/dung.py N`. Lệnh này sửa `js/exam-bai.js`, `js/html-weekN.js`, `index.html`, `js/data-spdrive.js`, và báo lỗi khi thiếu câu hoặc đáp án điền từ không có trong bài.
5. Thử như học sinh (`src/reading/thu.py`): vào thi, tô chữ, nộp, Review. Rồi mới đưa lên web lớp.

Mỗi tuần luôn có hai ô **Thi thật** và **Review Reading**. Bôi đen rồi bấm chuột phải để chọn Highlight. Điểm tự gửi về trang của Thầy, bài tự lên "Bài Thầy giao".

Số tuần: Tuần 5 kéo dài hai tuần (14/12 đến 27/12/2026), Tuần 6 bắt đầu 28/12. Cách tính nằm ở `lop()` và `CLS_DAY0` trong `js/data-spdrive.js`.

Bản in: `python3 src/reading/in_pdf.py N <thư mục ra>` ra đề A4 đen trắng (mỗi passage một tờ hai mặt, tự chọn cỡ chữ) và đáp án riêng.
