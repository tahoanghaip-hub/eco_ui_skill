# Echo UI 2.0

Skill thiết kế giao diện cho Codex và Playground chạy ngoại tuyến. Echo UI tập trung vào bố cục, chữ, chuyển động và phản hồi tương tác trên web, desktop, Android và menu game.

**[Tải trọn bộ ZIP](https://github.com/tahoanghaip-hub/eco_ui_skill/releases/latest/download/echo-ui.zip)** · [Chỉ tải skill](https://github.com/tahoanghaip-hub/eco_ui_skill/releases/latest/download/echo-ui-skill.zip) · [Chỉ tải Playground](https://github.com/tahoanghaip-hub/eco_ui_skill/releases/latest/download/echo-ui-playground.zip)

## Dùng ngay

1. **Giải nén** toàn bộ ZIP trước khi mở. Bản đầy đủ có thư mục `.agents` và `examples`.
2. **Xem demo** bằng cách mở `examples/playground/index.html` trong trình duyệt. Bản Playground riêng mở từ `playground/index.html`. Không cần chạy máy chủ hay cài thư viện.
3. **Dùng skill** bằng cách mở thư mục đã giải nén làm dự án trong Codex. Với dự án có sẵn, chép nguyên thư mục `echo-ui` vào `.agents/skills/` ở gốc dự án. Kiểm tra đường dẫn `.agents/skills/echo-ui/SKILL.md` rồi mở phiên mới.

Gọi rõ tên skill trong yêu cầu, chẳng hạn

> $echo-ui Thiết kế lại menu thư viện cho chuột, bàn phím và cảm ứng. Giữ bộ lọc và vị trí cuộn. Dùng Expressive khi khám phá, Minimal khi đọc.

Trong **Phòng tương tác**, chọn một trong 15 hiệu ứng và giảm tốc độ xuống 0.25× để xem từng pha. Bộ chọn phía trên đổi giữa Minimal, Balanced và Expressive. Chế độ giảm chuyển động của hệ thống luôn được ưu tiên. Tùy chọn toàn màn hình là mô phỏng.

## Quick start

Extract the full ZIP and open `examples/playground/index.html` locally. The demo runs offline. To use the [skill](.agents/skills/echo-ui/SKILL.md) in another project, copy the entire `echo-ui` directory into that project's `.agents/skills/` folder. Start a new session and explicitly invoke `$echo-ui`. Keep the bundled `references`, `assets` and `agents` directories together.

> $echo-ui Restyle the application menu for keyboard and touch. Preserve behavior and use Balanced motion.
