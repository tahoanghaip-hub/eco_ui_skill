# Echo UI · v2.0.0

[**Mở Playground**](examples/playground/index.html) · [Skill](.agents/skills/echo-ui/SKILL.md) · [Phân tích v2](research/v2-analysis.md) · [Thay đổi](CHANGELOG.md)

![Menu Miền ánh sáng](research/evidence/menu-1366.jpg)

## Tiếng Việt

Echo UI giúp agent thiết kế phân cấp chữ, dấu trạng thái và chuyển động cho web, desktop, Android, mobile và menu game. Phạm vi chỉ gồm hình ảnh và phản hồi tương tác. Giữ nguyên nghiệp vụ, dữ liệu, API và âm thanh.

**Cài đặt** — Chép nguyên thư mục [.agents/skills/echo-ui](.agents/skills/echo-ui) vào cùng đường dẫn trong dự án đích. Mở phiên mới tại dự án đó và gọi tường minh bằng `$echo-ui`. Không cần cài thư viện, chép demo hoặc tài liệu nghiên cứu để dùng skill.

> $echo-ui Chỉnh menu thư viện cho chuột, bàn phím và cảm ứng. Dùng Expressive khi khám phá, Minimal khi đọc. Giữ nguyên bộ lọc và vị trí cuộn.

**Chạy demo** — Sau khi tải repository, mở trực tiếp `examples/playground/index.html` bằng Chrome. Từ PowerShell ở thư mục gốc có thể chạy `Start-Process .\examples\playground\index.html`. Mọi tài nguyên đều cục bộ. Không cần server.

- Chọn **Vào không gian** rồi **Đổi cảnh** để thử dải ngang. Dùng hai nút góc dưới để xem màn che dọc.
- Vào **Cài đặt**, đổi thẻ, thử thanh trượt rồi mở **Khôi phục mặc định**. Esc đóng từng lớp. Toàn màn hình chỉ là lựa chọn mô phỏng. Mọi thay đổi chỉ tồn tại trong lần mở trang.
- Trong **Bộ sưu tập**, đổi thẻ bằng ← →, mở ảnh rồi quay lại. Sáu khung hình gồm hai tranh mới và bốn góc cắt từ hai tranh đó.
- Vào **Phòng tương tác**, chọn hiệu ứng, tốc độ và khung PC/Mobile. Bộ chọn cường độ nằm ở đầu trang. Tốc độ và các nhóm hiệu ứng áp dụng cả khi trở về menu. Khung Mobile mô phỏng bề rộng mẫu. Tùy chọn giảm chuyển động của hệ thống được ưu tiên.

## English

Echo UI is an explicitly invoked, UI-only skill for type, geometric feedback and interruptible motion. Copy the entire [.agents/skills/echo-ui](.agents/skills/echo-ui) folder into the same relative path in your project and start a new session. All runtime references and proposed tokens travel with it.

> $echo-ui Adapt my creative launcher to touch and keyboard. Use Balanced for tools, Expressive for the menu and preserve the existing navigation.

Open the local HTML files directly after cloning. The Playground starts in Expressive. Try the scene arrows, nested settings dialog, gallery tabs and the interaction lab with 15 replays, three speeds and six effect groups. System reduced motion takes precedence. Fullscreen is simulated. The two original illustrations were generated for this demo with ImageGen and stored locally as WebP. No footage, game artwork, remote fonts or network calls are required.

| Demo | Level | Try |
|---|---|---|
| [Miền ánh sáng / Playground](examples/playground/index.html) | Expressive | Hover, reverse, click mid-sweep, compare scene changes |
| [Đọc truyện / Reader](examples/reader.html) | Expressive / Minimal | Switch chapters and watch the previous chapter number |
| [Tạo ảnh / Studio](examples/studio.html) | Balanced | Select a palette and reveal a simulated SVG preview |
| [Ghi chú / Notes](examples/notes.html) | Minimal | Edit a note and switch entries. Changes last until the page closes |

## Kiểm thử / Tests

Run from the repository root with Python and local Google Chrome installed.

```sh
python -m pip install playwright PyYAML Pillow
python tests/check.py
```

The suite checks an isolated skill copy, opens local pages offline and exercises keyboard, mouse, emulated touch, reduced motion and rapid interruption. It writes fresh screenshots to ignored `tests/artifacts/` (override with `ECHO_EVIDENCE`). Inspect [hover and exit](research/evidence/hover.png) and [five phases of each effect](research/evidence/effects.jpg). The images are sampled from paused browser animations. They do not measure input latency or device performance. Inspect Vietnamese accents visually and repeat on physical target hardware before shipping.
