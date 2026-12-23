# Echo UI v2 · Từ khung hình đến quyết định thiết kế

## Những giới hạn của v0.1.0

V1 gộp xử lý theo sự kiện chung. Quy tắc “tối đa một hiệu ứng phụ” và việc cho phép thay dấu góc bằng sweep khiến menu Expressive có thể chỉ đổi màu. Ở ví dụ đọc truyện, vệt rời chỉ đổi màu số chương. Bản cũ chưa mô tả riêng vòng đời của tab, trạng thái đang kéo, dấu chọn bền hay lúc nào được thay ảnh nền. Bài kiểm tra cũ đếm animation và đo tràn chữ nhưng chưa chứng minh thứ tự hình học hay khả năng đọc ở giữa chuyển động.

V2 tách thông tin cần thấy ngay (mục tiêu, lựa chọn, giá trị) và lớp chuyển động có thể ngắt. Kết quả kiểm chứng nằm dưới đây. Toàn bộ hướng dẫn sử dụng khi cài đặt nằm trong [gói skill](../.agents/skills/echo-ui/SKILL.md).

## Q · Quan sát trực tiếp

Đã dùng FFprobe và FFmpeg cục bộ trên video riêng dài 70,87 giây, 1920 × 1080, 30 hình/giây. Đọc hình, không phân tích âm thanh. Mẫu hover cách nhau 2 khung, Return 4 khung, các đoạn còn lại 8 hoặc 10 khung. Mốc làm tròn tính từ đầu clip. Không đưa khung hình hay video tham chiếu vào Git. [Ghi chép gốc](ui-motion-study.md) được giữ nguyên.

| Cửa sổ | Hình thấy được | S · Cách hiểu có thể kiểm thử |
|---|---|---|
| 00:09–00:10 | 9,133–9,200 có lát màu ở hàng dưới khi hàng trên nhận màu hồng. 9,467–9,667 các ô góc chuyển từ nhỏ, nghiêng sang lớn, thẳng. | Vệt rời và tín hiệu đích mới có thể chồng thời gian. |
| 00:12–00:15 | 12,533 menu còn rõ. 13,067 nền đen. 13,333 thấy vùng tiêu đề mới, 13,867 có hai dải ngang. 14,400 toàn bảng hiện trên tranh tối cùng bố cục. | Có thể phân tách lớp che, tranh nền và lớp điều khiển. |
| 00:45–00:49 | Dấu trắng cạnh Borderless và Japanese tồn tại qua nhiều mẫu trong khi con trỏ ở khu vực khác. Núm thứ hai ở bên trái điểm cực đại lúc 46,000 rồi gần phải lúc 47,000. Núm thứ ba cũng đổi vị trí gần 48,000. | Dấu bền có khả năng mã hóa lựa chọn. Không thấy log để phân biệt nhấn với kéo. |
| 00:50–00:52 | Tại 50,000 ba núm âm lượng đã sát trái, núm tốc độ chữ ở vị trí khác. Dải trắng đổi hàng trong khi núm giữ nguyên qua các mẫu. | Đoạn này hỗ trợ phân biệt hover và giá trị. Bằng chứng về thay đổi vị trí rõ hơn ở cửa sổ trước. |
| 00:52–00:54 | 52,533 Return hồng, 52,667–52,800 dải trắng di chuyển sang phải. 52,933 còn bảng. 53,067 đã thấy menu tối, 53,200 sáng hơn. | Quét cục bộ có thể chạy tách khỏi việc hoàn nguyên nền. |
| 00:55–00:58 | 56,600 phần trên đen. 56,867 thấy vạch sáng. 57,133 lộ tiêu đề. 57,667–57,933 các dải màu xuống thấp hơn, phần danh sách hiện ra. | Trình tự lặp lại khi vào màn khác ủng hộ giả thuyết có lớp che dọc. Không khẳng định mọi vùng đen đều là hiệu ứng. |
| 01:00–01:05 | 61,000–62,333 lại thấy chuỗi che và lộ từ trên. 62,667 và 63,333 lần lượt ảnh giữa rồi ảnh phải nổi sáng, dấu nhóm đầu vẫn còn. 64,667 lưới vẫn cũ, 65,000 đã đổi nhóm và ảnh. | Tab ghi nhớ nhóm độc lập với ảnh được trỏ. Mật độ mẫu không chứng minh ảnh vào lần lượt. |

## Đ · Đề xuất và giới hạn

Trong demo, dấu góc phát triển trong 260 ms sau 30 ms, sweep 340 ms chạy dưới chữ, tách màu rời kéo dài 160 ms và lớp che dọc đi hết hai pha trong 640 ms. Đây là lựa chọn mới để so sánh trong Lab. Các mốc trên không xác định easing, thời điểm phát sinh input, quan hệ với tốc độ khung hình, thuật toán dựng hình hay ý định tác giả. Việc dùng tranh biển, che xanh và hổ phách là quyết định sáng tác riêng.

## Tái sử dụng

| Bề mặt | Điều thay đổi | Dấu hiệu còn nhận ra | Giới hạn |
|---|---|---|---|
| Nếp · Minimal | Nền giấy, cột mục hẹp, vùng viết rộng. | Vạch xanh cạnh ghi chú, tiêu đề serif, focus tách biệt. | Không lưu dữ liệu sau khi rời trang. |
| Mực · Expressive ở menu, Minimal ở đoạn đọc | Bìa ngang, nền đêm, chữ cam, đổi chương dịch tranh nhẹ. | Góc mở khi trỏ, vạch chương giữ sau khi rời, dư âm chỉ ở số chương. | Kiểm tra đọc lâu vẫn cần người đọc thực. |
| Phổ · Balanced | Màu tím, trình chọn bảng màu và khung sáng tác cạnh nhau. | Vạch chọn độc lập với hover, mặt nạ mở trong khung cố định. | Hình SVG mô phỏng. |
| Miền ánh sáng · Expressive | Tranh toàn màn và nút có nền ở menu, nút trong suốt trên bảng. | Cùng hệ dấu góc, vạch chọn và thứ tự trả focus. | Mobile của Lab chỉ đổi chiều rộng khung mẫu. |

Một lượt thử độc lập chỉ đọc gói skill đã phân biệt đúng mức cho soạn thảo, đọc và menu sáng tạo. Lượt này phát hiện mốc cuối dấu góc lệch giữa JSON và tài liệu, đã thống nhất thành 14 px. Đây là kiểm tra cách diễn giải, không phải nghiên cứu người dùng.

## Đối chiếu hình ảnh trong Chrome

- [Menu 1366 × 768](evidence/menu-1366.jpg) giữ cả bốn hành động trên nền tối. [Bản 390 × 844](evidence/menu-390.jpg) chuyển điểm nhìn lên trên để chừa chỗ cho nhãn dài. Khi kiểm tra 360 × 800, nút trở về từ Không gian chạm vùng trăng sáng. Đã bổ sung nền cục bộ cho nút.
- [Chuỗi hover](evidence/hover.png) cho thấy dải sáng đi qua vùng chữ ở nửa chặng, góc còn rõ sau khi dải đi hết. Lúc rời, màu lệch đổi phía rồi biến mất ở khung cuối. So với hình tham chiếu, nhãn giữ nguyên nét thay vì vỡ thành nhiều mảnh. Chủ ý là giữ dấu tiếng Việt đọc được.
- [Bảng 15 hiệu ứng](evidence/effects.jpg) lấy mẫu ở 0%, 25%, 50%, 75%, 100% bằng thời gian của Web Animations. Hai kiểu che phủ kín tại 50% trước khi lộ tranh mới. Khi dim hoặc blur, nhãn phía trước vẫn rõ. Các ảnh dừng chứng minh thay đổi hình học, không đo được độ mượt ở tốc độ thật.
- Đã xem dấu xếp tầng ở “Nguyễn Thị Thuỷ — Những miền ký ức”, nhãn “Điều khiển” và các tiêu đề khi tăng cỡ chữ. Không thấy dấu chồng dòng ở các mẫu đã xem. Font thay thế trên Android, chi phí blur trên GPU yếu và cảm giác tách màu khi dùng lâu cần đánh giá thêm.
