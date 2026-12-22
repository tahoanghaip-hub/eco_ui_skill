# Echo UI · v0.1.0

## Tiếng Việt

Echo UI là skill dành cho agent thiết kế giao diện. Chữ tiêu đề tạo cá tính, dấu hình học xác định vị trí và chuyển động ngắn giúp theo dõi thay đổi. Skill giữ nguyên chức năng, dữ liệu và âm thanh.

**Cài đặt** — Sao chép toàn bộ [.agents/skills/echo-ui](.agents/skills/echo-ui) vào cùng đường dẫn trong dự án đích. Mở phiên Codex mới tại dự án đó. Không cần sao chép nghiên cứu, demo hoặc cài thư viện để dùng skill. Gọi tường minh bằng `$echo-ui`.

> $echo-ui Thiết kế lại màn hình thư viện trên web và điện thoại. Giữ nguyên bộ lọc, hỗ trợ bàn phím và tự chọn cường độ.

Skill chọn Subtle cho thao tác lặp, Balanced cho khám phá thông thường và Expressive cho trải nghiệm kể chuyện. Có thể chỉ định mức theo từng màn hình. Chế độ giảm chuyển động luôn ưu tiên tín hiệu tĩnh.

**Demo** — Mở trực tiếp một tệp HTML bên dưới bằng trình duyệt. Tất cả chạy ngoại tuyến. Trình tạo ảnh dùng SVG giả lập và ghi chú chỉ tồn tại đến khi rời trang.

## English

Echo UI is a presentation-only agent skill. Expressive headings, stable control geometry and interruptible motion help people follow changes without modifying product behavior, data or audio.

**Install** — Copy the complete [.agents/skills/echo-ui](.agents/skills/echo-ui) directory to the same relative location in the target project. Start a new Codex session there. Invoke explicitly with `$echo-ui`. Research, demos and test dependencies are optional.

> $echo-ui Restyle the Android library for touch and keyboard. Keep filters intact and choose the intensity per screen.

Subtle suits frequent work, Balanced suits general discovery and Expressive suits narrative surfaces. Override the level per screen as needed. Reduced motion keeps static feedback.

### Demo / Examples

Open any local HTML file in a browser. All examples work offline.

| Demo | Level | Try |
|---|---|---|
| [Đọc truyện / Reader](examples/reader.html) | Expressive | Hover, reverse direction and switch chapters |
| [Tạo ảnh / Studio](examples/studio.html) | Balanced | Choose a palette and generate a simulated SVG scene |
| [Ghi chú / Notes](examples/notes.html) | Subtle | Edit a note and switch entries. Leaving the page discards edits |

### Kiểm thử / Tests

Với Python và Chrome đã cài, chạy từ thư mục gốc. With Python and Chrome installed, run from the repository root.

```sh
python -m pip install playwright PyYAML
python tests/check.py
```

The suite checks a temporary standalone copy, then exercises desktop and emulated touch layouts in headless Chrome. Frame gaps are diagnostic samples. Inspect accents manually and verify performance on real target hardware before shipping.
