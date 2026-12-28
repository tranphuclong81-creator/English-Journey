# Bản nhẹ của web lớp

Học sinh chọn **Bản 3D** hay **Bản nhẹ** ở cổng vào (`js/gate.js`, bước hai). Bản nhẹ dành cho máy yếu, mạng chậm: vẫn sân trường, Trường học, lớp học đó, nhưng nền là ảnh chụp sẵn từ thế giới 3D, không tải three.js và không có vòng lặp vẽ.

## Tệp

| Tệp | Việc |
|---|---|
| `lab/ban-nhe/ban-nhe.js`, `ban-nhe.css` | Mã gốc của sân, Trường học, lớp học |
| `lab/ban-nhe/ban-nhe-pk.js`, `ban-nhe-pk.css` | Mã gốc của màn đấu PK nhẹ |
| `lab/ban-nhe/build.py` | Ghép ra `js/ban-nhe.js` và `js/ban-nhe-pk.js`. Đừng sửa tay hai tệp đó |
| `img/nhe/` | Ảnh nền: `san-` (i ngày Tết, x ngày thường, c Communication), `truong-` (i, c, n Lớp mất gốc), `lop-`, `pk-`; đuôi `n` là màn ngang, `d` là màn dọc. `chon.webp` là hai ảnh ở cổng |

`js/world-boot.js` quyết định máy nào dùng bản nhẹ (`no3`), nhớ lựa chọn ở `localStorage` `i8-ban` (`3d` hoặc `nhe`) và chỉ tải `js/ban-nhe.js` khi cần. Máy không có WebGL thì vào bản nhẹ luôn, không hỏi.

## Luật phải giữ

- Chỗ đứng gửi lên phòng chung cùng khuôn với `state()` trong `js/class3d.js` (g 0, r số phòng, s số ghế, p chỗ đứng), thêm `lt: 1`. Nhờ vậy hai bản thấy nhau.
- Màn đấu PK dùng chung luật với `js/class3d-pk.js`. `build.py` chép thẳng bảng giờ, dạng câu, luật ra đòn và hình vẽ từ tệp đó. **Sửa `js/class3d-pk.js` thì phải chạy lại `build.py`**, nếu không hai máy tính ra hai kết quả khác nhau.
- Thêm phòng hay trò chơi mới vào `nav()` trong `js/world-boot.js` thì cửa tự hiện ở cả hai bản. Chỗ nào chỉ có ở 3D thì thêm mã của nó vào `CAN3D` trong `ban-nhe.js`.
- Đổi vị trí nhà, cửa, bàn ghế trong thế giới 3D thì phải chụp lại ảnh nền và sửa các số ở đầu `ban-nhe.js` (`CAM`, `GHE`, `CUA`, `BUC`, `BIEN`).

## Chụp lại ảnh nền

Các tệp trong `chup/` chạy với bộ thử web (Playwright, mở `js/class3d.js` thật với dữ liệu mẫu): `chup.py i|c|n|l` chụp sân, trường và lớp; `chup_x.py` chụp sân ngày thường; `chup_pk.py` chụp võ đài và lấy tên chiêu (`chieu.json`); `nen.py` nén vào `img/nhe/`; `chon.py` ghép ảnh cho cổng. Máy quay của mỗi ảnh phải đúng bằng `CAM` trong `ban-nhe.js`, vì người, biển cửa và bảng được vẽ chồng lên theo máy quay đó.
