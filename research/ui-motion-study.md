# UI Motion & Interaction Design · Nghiên cứu một menu kể chuyện

Nguồn chính — The NOexistenceN of you AND me, video 2026-12-23 05-30-04.mp4, 70,87 giây, 1920 × 1080, 30 FPS, có âm thanh. Mục đích — tài liệu tham chiếu cho agent thiết kế giao diện nguyên bản. Có thể đọc độc lập với video.

**Phát hiện chính.** Trong cùng một lần đổi mục, chữ mới nhận màu nhấn, dấu góc phát triển chậm hơn, chữ cũ để lại một vệt nhiễu rất ngắn. Ba việc này có ba vai trò riêng. Người dùng cần biết ngay mình đang trỏ vào đâu. Họ có thể nhận thêm tín hiệu khi dừng lại. Dư âm ở mục cũ chỉ đáng giữ khi nó phục vụ cảm xúc của sản phẩm.

## 1. Đọc bằng chứng

- **Q** là hình hoặc tiếng tại các mẫu đã kiểm tra. **S** là diễn giải về cơ chế hay cảm xúc, cần kiểm thử với người dùng. **Đ** là lựa chọn khi triển khai mới. **?** là điều chưa xác định.
- Mốc tính bằng giây từ đầu file. Lấy mẫu rải trên toàn clip và dày hơn tại đoạn đổi mục. Một khung nguồn dài khoảng 33,3 ms. Số lẻ của mốc lấy mẫu không biểu thị độ chính xác đến mili giây. Hai ảnh khác trạng thái chỉ giới hạn khoảng xảy ra thay đổi.
- Không có log chuột, phím, âm thanh tách kênh, mã nguồn hay dữ liệu đo cảm xúc. Ảnh Explorer cho thấy UnityPlayer.dll, GameAssembly.dll và thư mục _Data, phù hợp với bản chạy Unity. Không thể kết luận game dùng thư viện tween, shader hay đường cong nào từ tên file.
- Các dải đen lớn ở một số mẫu như 38,94 và 56,59 có thể liên quan tới quá trình ghi hoặc hiển thị. Chưa thấy quan hệ lặp lại rõ với một thao tác. Không đưa chúng vào quy tắc hiệu ứng. Nhiễu giới hạn trong từng nhãn có bằng chứng tốt hơn.

## 2. Nhật ký theo thời gian

| Mốc (giây) | Q · Hình và tiếng | S · Ý nghĩa có thể có |
|---|---|---|
| 0–3,13 | Từ màn hình Windows sang menu tiếng Việt. Tiêu đề ở trái trên, năm lựa chọn xếp dọc, minh họa xanh trắng bên phải, khối đàn tối chạy chéo phía dưới. | Mắt có thể nhận diện cảnh qua hình lớn rồi quay về cột thao tác. Không dùng khoảng này để đo thời gian tải. |
| 3,13–8,99 | Nền đỏ có vân và vòng cung trắng. Chữ đen nằm trên các dải sáng mờ hai đầu. Ở 6,25, Cài Đặt màu hồng san hô, có nét mảnh và dấu góc đối diện. Nhạc có các nốt mềm, tách nhau trên nền trầm ở đoạn nghe 6–14. | Dải sáng tạo vùng đọc trên tranh. Hình học mảnh khiến lựa chọn có cảm giác được ngắm vào. Nhạc dịu có thể làm dịu độ căng của đỏ và đen. |
| 9,10–9,60 | Khi con trỏ đi lên, màu hồng và nhiễu chữ xuất hiện ở các hàng khác nhau. Xem bảng chi tiết bên dưới. | Phân biệt mục đang hướng tới và mục vừa rời. Không nghe rõ tiếng riêng cho từng hàng. |
| 12,50–15,63 | Cài Đặt hồng ở 12,50. Đến 15,63 đã có màn cài đặt. Tranh cũ tối đi, đường nét vẫn rõ. Tiêu đề đỏ và trắng, đường kẻ ngang, nút quay lại ở phải trên. | Giữ vị trí của tranh giúp nối hai màn. Khoảng 3,13 giây bao gồm thời gian người dùng dừng lại, không phải thời lượng fade. |
| 15,63–28,13 | Dòng nghiêng dưới tiêu đề có thêm chữ ở các mẫu sau. Nhãn trái, thanh ngang ở giữa, Tắt tiếng bên phải. 18,75 và 25,00 có mảng trắng trên vùng nhãn, xen kẽ các mẫu không có mảng này. | Gợi ý theo ngữ cảnh và hiệu ứng quét là hai giả thuyết. Chưa đủ để kết luận chữ hiện từng ký tự hoặc mảng trắng đồng nghĩa đã tắt âm. |
| 31,25–41,88 | Có giao diện Pháp, Ba Lan, Trung và Anh. Ở 31,25 có nhãn dài xuống dòng. Cấu trúc các hàng vẫn nhận ra được. | Căn chuyển động theo kích thước chữ thực tế. Giá trị ngôn ngữ và chữ toàn màn có thể cập nhật khác lúc. |
| 44–49 | Khoảng 44,82 núm nhạc nền ở gần 3/4, 45,00 về gần phải. 46,00 núm hiệu ứng ở khoảng 3/4, 47,00 gần phải. 48,00 núm giọng ở khoảng 3/5, 49,00 gần phải. Nghe nhạc, một tiếng lướt kèm âm sắc kim loại, rồi giọng nói tiếng Nhật. | Thứ tự phù hợp với nghe thử từng kênh khi chỉnh âm. Chưa xác định được sự kiện phát là nhấn, kéo hay thả. Vị trí hình học không cho biết mức dB. |
| 49–52,50 | 51,00 cả ba núm âm lượng sát trái, tốc độ chữ vẫn ở vị trí cũ. Đoạn cuối cửa sổ nghe 44–54 gần như im. 52,50 Return chuyển hồng. | Hình và âm củng cố nhau. Không suy ra ba kênh bị tắt bởi một lần bấm. |
| 53–56,59 | 53,00 thấy menu và tranh còn tối. 53,65 thấy menu tiếng Anh rõ. 56,59 Backers được nhấn màu. | Đổi nội dung và phục hồi độ sáng có thể là hai lớp độc lập. |
| 59,53 | Danh sách tên trắng chia cột, chỉ số 1/13, tranh phía sau mờ, vẫn thấy dấu vết menu. | Nhiều chữ nhỏ cần nền ít chi tiết hơn. Chưa rõ phần menu nhìn xuyên là chủ ý hay khung trung gian. |
| 62,47 | Fleeting Memories có hai hàng ba ảnh. Moments có vạch trắng, ảnh giữa hàng trên nổi màu và có viền trắng, các ảnh khác tối hơn. | Vạch biểu thị nhóm đang xem, viền gợi ý ảnh có thể mở. Hai cấp chọn được mã hóa khác nhau. |
| 65,41–70,87 | 65,41 thấy Fragments với bốn ảnh bố trí 3+1 và dấu sáng gần Moments. 68,35 đã về menu tiếng Anh. | Không đủ mẫu để khẳng định từng ảnh bay vào lần lượt hoặc thao tác nào đóng thư viện. |

## 3. Ba chuyển động có thể kiểm tra lại

### A. Rê qua menu

| Giây | Q · Mục mới | Q · Mục cũ |
|---|---|---|
| 9,100 | Ký Ức Phai Mờ hồng | Người Ủng Hộ có nhiễu màu |
| 9,133 | Chưa chốt mục nhận tiếp | Ký Ức Phai Mờ vỡ thành các mảnh lệch kênh màu |
| 9,200–9,233 | Cài Đặt hồng | Ký Ức Phai Mờ vẫn nhiễu |
| 9,300–9,333 | Cài Đặt chuyển sang nhiễu | Ký Ức Phai Mờ đã bình thường |
| 9,400 | Tiếp Tục hồng nhạt | Cài Đặt bình thường |
| 9,433–9,600 | Dấu vuông nhỏ ở hai góc chuyển thành ô viền lớn hơn | Không cần dịch các hàng còn lại |

**Ước lượng.** Nếu mỗi đợt nhiễu liên tục, Ký Ức Phai Mờ có ít nhất 100 ms giữa hai mẫu thấy nhiễu và tối đa khoảng 200 ms giữa hai mẫu sạch. Với Cài Đặt, giới hạn tương ứng khoảng 33–167 ms. Không đủ căn cứ nói hai hàng được lập trình khác tốc độ. Dấu góc thay đổi trong khoảng quan sát 167 ms, từ lúc thấy màu tới lúc thấy ô lớn là khoảng 200 ms. Khoảng 33 ms giữa hai lần phát hiện màu và góc chưa chứng minh có delay được lập trình.

**S.** Nhiễu đổi hình theo nấc, phù hợp keyframe rời rạc. Dấu góc có xu hướng mở rộng. Không đủ điểm đo kích thước để phân biệt linear, ease-out hay spring. Chưa đo được thời gian từ sự kiện chuột đến khung hình đầu tiên.

### B. Quét qua Return và trở về menu

**Q.** 52,50 nhãn hồng → 52,60 vạch trắng hẹp bên trái → 52,80 dải trắng rộng về bên phải và khung mảnh → 52,85 nhãn lại đọc được → 52,917 vẫn thấy Settings → 52,983 menu đã thay thế, còn tối → 53,050 và 53,117 sáng dần → 53,200 gần như ổn định so với 53,400.

**Ước lượng.** Pha quét có hai mẫu cách nhau 200 ms, nằm trong cửa sổ khoảng 350 ms nếu là một đợt liên tục. Thời điểm thay nội dung được khoanh trong khoảng 67 ms. Đó là độ rộng cửa sổ quan sát. Pha tăng sáng thấy rõ trong khoảng 0,2 giây. Không cộng các khoảng này thành độ trễ sau click. Không xác định được hướng chạy của từng mép dải, hàm opacity hay màu lớp phủ từ các mẫu này.

**S.** Dải sáng ngắn báo vị trí tương tác, sau đó toàn cảnh lấy lại độ sáng. Việc giữ nguyên tranh làm người xem có điểm tựa khi các hàng điều khiển biến mất.

### C. Điều khiển liên tục và phản hồi âm thanh

**Q.** Vị trí núm, phần sáng của thanh và tiếng nghe được thay đổi ở đoạn 44–54. **?** Chưa biết có nội suy giá trị, có bao nhiêu bước hay thời gian đồng bộ chính xác. **Đ.** Khi kéo, cập nhật núm và giá trị trực tiếp theo đầu vào. Tách nghe thử khỏi việc cập nhật dữ liệu. Có thể phát mẫu ngắn khi thả, hủy mẫu cũ khi đổi kênh, giữ im lặng khi mute. Nếu cần căn âm, ghi đồng thời log sự kiện và audio của từng kênh ở lần thử sau.

## 4. Ngôn ngữ hình ảnh và cảm xúc

| Q · Chi tiết | S · Cách đọc | Đ · Chuyển sang sản phẩm khác |
|---|---|---|
| Chữ tiêu đề lệch lớp, vòng cung và đường chéo lớn đối lập với hàng chữ căn đều | Cảm giác bất ổn nằm quanh một vùng thao tác dễ dự đoán | Cho phép bìa và tiêu đề phá lưới. Giữ cột thao tác, hitbox và thứ tự Tab ổn định. |
| Màu đỏ lặp lại ở nền, mắt nhân vật, con trỏ và chữ tương tác | Các điểm nhấn khiến điều khiển có vẻ thuộc cùng thế giới với tranh. Đỏ cũng có thể bị hiểu là cảnh báo. | Dùng màu nhấn theo thương hiệu kèm dấu hình học. Tách màu lỗi khỏi màu hover. |
| Cài đặt tối nền nhưng giữ nét, thư viện giảm chi tiết nền mạnh hơn | Khi có nhiều tiêu điểm nhỏ, tranh ít cạnh tranh với nội dung hơn | Thử lớp phủ trước, chỉ bổ sung làm mờ khi tranh thực sự gây nhiễu. |
| Nhạc tương đối êm, chữ vỡ rất ngắn khi rời | Có thể gợi yên tĩnh xen bất an. Chưa có dữ liệu người chơi để xác nhận. | Với ứng dụng đọc, giữ nhịp dịu và bỏ nhiễu khi đọc lâu. |

## 5. Bộ quy tắc đầu vào cho Agent Skill

Toàn bộ phần dưới là **đề xuất triển khai mới**, kể cả các con số. Đơn vị thời gian là ms. Chọn theo nhiệm vụ trước khi chọn công nghệ.

| Tình huống | Phản hồi chính | Trang trí tùy chọn | Thời lượng, độ trễ và easing đề xuất |
|---|---|---|---|
| Nhận hover hoặc focus | Hiện chỉ báo ngay, giữ chữ đọc được | Hai góc mở từ 4 lên 10 px | Màu 80, trễ 0. Góc 170, trễ 25, ease-out cubic-bezier(.2,.8,.2,1) |
| Rời mục | Bỏ chỉ báo cũ, nhận mục mới cùng lượt xử lý | Hai lát màu dịch ngang tối đa 2 px rồi biến mất | 120, trễ 0, 3 pha rời ở 0/40/80, xóa ở 120 |
| Nút phụ | Giữ nhãn trên cùng | Dải tương phản chạy phía dưới chữ | 220, trễ 0, linear. Hủy khi rời hoặc điều hướng |
| Trở về màn trước | Đổi nội dung khi sẵn sàng, khôi phục focus | Giảm độ tối lớp phủ về 0 | 200, trễ 0, ease-out. Không bắt người dùng chờ dải quét |
| Chọn ảnh | Viền tức thì, vạch nhóm vẫn giữ | Hạ lớp phủ tối của ảnh đích | 140, trễ 0, ease-out. Không phóng ảnh đẩy lưới |
| Kéo thanh | Giá trị và núm theo ngón tay | Phát thử theo yêu cầu | Không tween, không trễ chủ ý. Không phát lại mẫu ở mỗi khung |

### Trình tự agent cần áp dụng

1. Xác định mục tiêu (khám phá, đọc, nhập, điều chỉnh), tần suất, phương thức nhập và mức chuyển động người dùng cho phép.
2. Tách trạng thái bền như selected, muted, value khỏi trạng thái tạm như hovered, focused, pressed. Chỉ cập nhật lựa chọn khi có hành động xác nhận. Giữ focus bàn phím thấy được dù chuột ở hàng khác.
3. Dựng bản tĩnh đủ hiểu trước. Chọn một tín hiệu chính và tối đa một hiệu ứng phụ cho mỗi thay đổi. Với thao tác lặp lại, ưu tiên bỏ hiệu ứng phụ.
4. Khi đổi mục A → B → C, cập nhật C ngay, hủy dư âm A, chỉ cho B dư âm nếu người dùng dừng đủ lâu. Khi quay lại B, hủy dư âm của chính B. Không xếp hàng animation. Callback cũ không được ghi đè trạng thái mới.
5. Trả về bảng gồm sự kiện, trạng thái trước và sau, lớp vẽ, thuộc tính, thời lượng, delay, easing, quy tắc ngắt, phiên bản giảm chuyển động và ca kiểm thử. Gắn nhãn quan sát, suy luận hoặc đề xuất cho mọi con số.

### Kỹ thuật triển khai

- **Website.** Dùng button và input range có nhãn. Dựng góc bằng hai pseudo-element, biến đổi scale với transform-origin ở góc ngoài. Dải quét là lớp con overflow hidden có translateX. Có thể dùng Web Animations API để hủy chuyển động. Nếu tạo bóng chữ bằng các bản sao cắt clip-path, đặt aria-hidden và pointer-events none cho lớp trang trí. Dùng focus-visible và prefers-reduced-motion.
- **Desktop.** Trong Qt Quick dùng FocusScope, HoverHandler, Rectangle và NumberAnimation cho viền hoặc opacity. Tách vị trí vẽ khỏi vùng nhận chuột. Hỗ trợ Tab, Enter, Escape, kiểm tra ở nhiều mức DPI. Với Electron có thể dùng cùng phương án web.
- **Android.** Trong Compose, đọc pressed và focused qua InteractionSource, vẽ góc bằng drawBehind, dùng Animatable cho lớp phụ có thể ngắt. Chạm hiện phản hồi ngay, nhả hợp lệ mới kích hoạt. Không đòi hover hay chạm hai lần để mở ảnh. Dùng Slider và onValueChangeFinished cho nghe thử.
- **Game.** Trong Unity có thể dùng EventSystem nhận pointer và điều hướng tay cầm, CanvasGroup cho lớp tối, RectMask2D cho dải quét, thời gian unscaled nếu menu vẫn chạy khi pause. Vẽ lệch màu trên phạm vi chữ bằng vật liệu riêng hoặc các lớp chữ trang trí. Tránh chạy hậu kỳ toàn màn chỉ để đổi một hàng.
- **Ngân sách vẽ.** Nền tĩnh có thể chuẩn bị sẵn một bản mờ của tranh do dự án sở hữu. Khi máy yếu, tắt blur động và lớp nhiễu trước. Đo trên thiết bị đích trước khi quyết định giữ hiệu ứng.

## 6. Khi nên bỏ hiệu ứng và cách nghiệm thu

| Bối cảnh | Giữ | Bỏ hoặc thay |
|---|---|---|
| Trang khám phá truyện, portfolio, menu game | Viền định vị, tương phản ảnh, khôi phục nền | Chỉ dùng nhiễu nếu hợp chủ đề và không cản đọc |
| Trình soạn thảo, bảng dữ liệu, điều hướng dùng liên tục | Focus rõ, phản hồi trực tiếp | Bỏ quét, chữ vỡ, chữ hiện chậm và âm khi rê |
| Lỗi, xác thực, thanh toán, xác nhận xóa | Chữ ổn định, trạng thái bằng lời và biểu tượng | Không che số liệu, không dùng nhiễu gợi sự cố |
| Giảm chuyển động, nhạy cảm với nhấp nháy | Viền tĩnh, thay tương phản ngay | Tắt chớp, lệch kênh, dịch chuyển và quét. Cho phép tắt âm độc lập |

**Ví dụ cho NovelStudio.** Ở Khám phá, đặt vạch cạnh thể loại đang chọn và chỉ làm sáng bìa đang trỏ. Khi mở truyện rồi quay lại, giữ vị trí cuộn và trả focus về đúng bìa. Trong trình soạn thảo, chỉ dùng vạch tĩnh cho chương đang mở. Không phát hiệu ứng mỗi lần tự lưu.

**Kiểm thử trước khi tái sử dụng**

- Rê qua năm mục rồi đảo chiều. Không còn dấu góc treo, nhãn trùng hoặc âm chồng. Bấm trong lúc chạy hiệu ứng vẫn mở đúng mục một lần.
- Dùng riêng bàn phím, tay cầm hoặc cảm ứng. Mọi thao tác chính thực hiện được và phân biệt được mục đang chọn với mục đang được trỏ.
- Thử chữ tiếng Việt có dấu, nhãn dài xuống hai dòng và phóng to chữ. Dấu góc không cắt chữ. Thứ tự đọc không lặp các lớp trang trí.
- Tắt âm và giảm chuyển động. Kiểm tra trạng thái vẫn hiểu được qua ảnh tĩnh. Kéo núm nhanh, thả ngoài thanh và chuyển màn giữa lúc phát thử.
- So sánh bản tĩnh với bản có chuyển động bằng thời gian tìm mục, số lần chọn nhầm và cảm giác sau nhiều lần dùng. Nếu trang trí làm chậm thao tác lặp, bỏ nó trước khi tinh chỉnh easing.

**Muốn đo chính xác hơn.** Quay từng tương tác riêng ở 60 hoặc 120 FPS nếu máy đáp ứng, ghi dấu nhấn và thả, giữ yên trước và sau mỗi lần thử, lặp lại ít nhất ba lần. Đo riêng thời điểm đầu vào, khung phản hồi đầu, khung ổn định và âm bắt đầu. Theo dõi kích thước dấu góc qua từng khung để so đường cong. Không suy ra easing gốc chỉ từ hai vị trí đầu cuối.
