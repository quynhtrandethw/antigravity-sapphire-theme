<div align="center">

<img src="./assets/logo.svg" width="88" height="88" alt="Antigravity Sapphire Theme Logo" />

# Antigravity Sapphire Theme

**Adaptive 120 FPS Glassmorphism UI, Wallpaper & Avatar Studio for Google Antigravity**

Tự động đồng bộ màu sắc toàn giao diện theo hình nền của bạn · Chạy mượt 120/144 FPS · Nhẹ RAM · 0 thư viện ngoài

<p>
  <img src="https://img.shields.io/badge/Version-1.7.0-2b7fff?style=flat-square" alt="Version 1.7.0" />
  <img src="https://img.shields.io/badge/Antigravity-2.33%20%E2%80%93%202.40%2B-38bdf8?style=flat-square" alt="Antigravity 2.33 - 2.40+" />
  <img src="https://img.shields.io/badge/Node.js-%3E%3D22.0-38bdf8?style=flat-square" alt="Node.js >= 22" />
  <img src="https://img.shields.io/badge/Dependencies-0%20Zero-10b981?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Target%20FPS-60%20%7C%20120%20%7C%20144-818cf8?style=flat-square" alt="120 FPS Ready" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-0f172a?style=flat-square" alt="MIT License" /></a>
</p>

</div>

---

## Điểm nổi bật

- **Đồng bộ màu sắc tự động theo hình nền (`Auto Sync`)**: Chỉ cần chọn bất kỳ ảnh nền nào (`.jpg`, `.png`, `.webp`, `.gif`, `.avif`), bộ phân tích màu tích hợp sẵn sẽ trích xuất tông chủ đạo & tông phụ ngay trong trình duyệt (`< 2ms`), tự động phối lại toàn bộ giao diện (Header/Menubar, Sidebar, khung chat, thẻ hội thoại, `Automations`, `Plugins`, `Overview`, `Settings`, viền avatar và cả họa tiết SVG bướm/sao) với độ tương phản chữ luôn rõ ràng.
- **Tương thích hoàn chỉnh Antigravity `2.40.0+` — Phong cách Mùa Đông Noel Galactic Glass (`v1.7.0`)**:
  - **Ô `Projects` trong suốt Glastic Crystal & Tab Trình duyệt giữ nguyên hình nền (`v1.7.0`)**: Thanh ghim `Projects` dùng kính sapphire trong suốt (`linear-gradient(125deg, ...)` + viền sáng pha lê `1px` + bo góc `9px`), giúp hình nền xuyên qua nhẹ nhàng mà không tạo mảng đen thô; đồng thời khi mở tab **Trình duyệt tích hợp (`Built-in Browser`)**, thay vì tắt hình nền toàn cửa sổ, runtime tự động cắt chính xác vùng `[data-testid="wcv-browser-proxy"]` bằng `clip-path: polygon(evenodd, ...)` kết hợp `ResizeObserver` theo khung hình (`requestAnimationFrame`), giữ nguyên hình nền, tuyết Noel, sidebar, khung chat và thanh địa chỉ Glastic quanh tab trình duyệt trong khi trang web vẫn hiển thị sạch, mượt, tối ưu RAM tối đa.
  - **Hiệu ứng kính Galactic Crystal trong suốt sâu**: Menu chọn model (`.agy-overlay`), `Overview`, `Settings`, `Automations`, `Plugins`, thẻ chat, cụm góc phải nổi (`window-controls-reserve` / `toggle-aux-sidebar` wrapper) và thanh header đều dùng nền kính trong suốt mượt mà, không khối đen góc trên phải.
  - **Thu gọn Sidebar về đúng Logo Antigravity `"A"` & Header/Sidebar không viền (`v1.6.0`)**: Hỗ trợ đầy đủ nút `Application Menu` (`[data-testid="app-logo-menu-trigger"]`) lẫn `2.38` (`app-icon-new-conversation-button`). Khi bấm thu gọn sidebar (`Toggle Sidebar`), ẩn chevron phụ và thu mượt cụm icon cạnh bên để lại duy nhất biểu tượng **Antigravity `"A"` 4 sắc** (`Open Sidebar`), bấm lại logo `"A"` để mở lại sidebar ngay mà không mất cuộc hội thoại; đồng thời loại bỏ toàn bộ viền mờ/đường phân cách ở Header & Sidebar và thêm hiệu ứng nhún GPU (`0` DOM thừa, `0` timer chạy nền).
  - **Logo Antigravity `"A"` chuẩn 4 sắc Google** ở góc trên Sidebar (`#FBBC04` vàng · `#EA4335` đỏ · `#4285F4` xanh lam · `#34A853` xanh ngọc trên đúng hình khối `"A"` của Antigravity `2.38`), kết hợp bộ icon sidebar/nav đa sắc sắc nét (`New Conversation`, `Automations`, `Plugins`, `Projects`, `Settings`, `View Usage`, `Overview`).
  - **Icon ngôi sao Gemini / Claude sắc nét — 0 mờ nhòe "3 chấm"**: Tự động giữ nguyên `<img data-testid="model-selector-icon">` gốc chuẩn nét của Google/Claude khi Antigravity đã render sẵn (không che hoặc đè thành đốm mờ), và hiển thị glyph vector sắc nét cho `Orchestrator` và các host cũ.
  - **Thời tiết Noel mùa đông toàn cửa sổ (`120 FPS`)**: Nâng thứ tự hiển thị lớp băng tuyết gốc của Antigravity (`holiday-frost-overlay`, `holiday-snow-overlay`), đồng thời bổ sung canvas tuyết pha lê + sao vàng Giáng Sinh rơi mượt toàn màn hình (`#ag-sapphire-noel-snow`), tự đồng bộ nút `Hide snow` / `Show snow` và tự ngủ về **0 FPS** khi ẩn hoặc mất focus; cùng hoa văn pha lê và **Crab/Cat mũ Noel + Butterfly** trên thanh gõ.
- **Đổi hình nền & Avatar trong 1 chạm**: Tùy chỉnh trực tiếp ngay trong **Settings -> Appearance -> Sapphire Theme Studio** hoặc bằng 1 dòng lệnh `npm run customize` — hỗ trợ đồng bộ chung 1 avatar cho cả User & AI hoặc đặt riêng từng bên, chỉnh kích thước, bo tròn/vuông mềm và 5 bảng màu có sẵn (`Sapphire`, `Sakura`, `Amber`, `Emerald`, `Violet`) kèm bảng chọn màu tự do.
- **Mượt 120/144 FPS & tối ưu RAM**:
  - Mặc định chạy ở **120 FPS** (chuyển nhanh `60 / 120 / 144 FPS` ngay trong app).
  - **Không dùng `backdrop-filter: blur`** trên thanh menu/titlebar/sidebar để tránh giật khung hình và lỗi cắt menu trên Electron.
  - **`MutationObserver` có lọc & gom nhịp (`90ms`)** — bỏ qua toàn bộ thay đổi văn bản khi AI đang stream trả lời, loại bỏ hiện tượng khựng lúc chat dài.
  - **Mascot pixel 1x (`96x68` px)** gồm Coral Crab, Purple Cat và Sapphire Butterfly vỗ cánh trên mái khung chat, chạy mượt theo FPS đã chọn và tự ngủ về **0 FPS** khi ẩn hoặc mất tiêu điểm cửa sổ.
- **Sạch sẽ & An toàn**:
  - **0 `node_modules`**, chạy thuần bằng API chuẩn của Node.js `>= 22`.
  - Chỉ kết nối CDP nội bộ qua `127.0.0.1` (`Page`, `Runtime`, `Target`), kiểm tra magic-bytes mọi ảnh tải lên, không can thiệp cơ sở dữ liệu hội thoại của Antigravity và không lưu cứng bất kỳ đường dẫn máy cá nhân nào.

---

## Bắt đầu nhanh (30 giây)

### 1. Yêu cầu hệ thống

- **Node.js `>= 22.0.0`** (kiểm tra bằng `node -v`).
- **Google Antigravity `2.33 – 2.40+`** chạy kèm cờ `--remote-debugging-port=0` (xem mục [Khắc phục sự cố](#khắc-phục-sự-cố) nếu shortcut chưa bật cờ này).
  - Đã cập nhật toàn diện cho **Antigravity `2.40.0+`**: hỗ trợ giữ hình nền & tuyết Noel khi mở tab Browser (`clip-path` trên `[data-testid="wcv-browser-proxy"]` + `ResizeObserver` on-demand tiết kiệm RAM), thanh `Projects` kính Glastic trong suốt bo góc `9px`, omnibox trình duyệt pha lê, `[data-testid="app-logo-menu-trigger"]` và `[data-testid="window-controls-reserve"]` trong suốt, logo Antigravity `"A"` 4 sắc, và bộ icon đa sắc sắc nét.

### 2. Cài đặt

```bash
git clone https://github.com/quynhtrandethw/antigravity-sapphire-theme.git
cd antigravity-sapphire-theme
npm run install:theme
```

> Lệnh trên tự động cài plugin vào `~/.gemini/config/plugins/antigravity-sapphire-theme`, tạo file cấu hình mặc định `120 FPS` và khởi chạy tiến trình nền. Không cần chạy `npm install`.

---

## Hướng dẫn tùy biến theo ý muốn

Bạn có **2 cách** để thay hình nền, đổi avatar hoặc chỉnh tông màu — mọi thay đổi đều cập nhật **ngay lập tức** trên cửa sổ Antigravity đang mở.

### Cách 1: Chỉnh trực quan ngay trong Antigravity (Khuyên dùng)

Mở **Settings -> Appearance**, cuộn xuống thẻ **Sapphire Theme Studio**:

| Nhóm tính năng | Tùy chọn có sẵn |
| :--- | :--- |
| **Hình nền (Background)** | `Change Background` (chọn ảnh từ máy, tự đồng bộ màu toàn giao diện), `Default BG`, `Fit: Cover / Contain`, thanh trượt `Opacity`, `Dim`, `Blur` |
| **Màu sắc giao diện** | `Auto (Sync BG)` tự hút màu từ ảnh nền · 5 preset (`Sapphire`, `Sakura`, `Amber`, `Emerald`, `Violet`) · Ô chọn màu tùy ý (`Custom Accent`) |
| **Avatar hội thoại** | `Sync Both Avatars` (dùng 1 ảnh cho cả User & AI), chọn riêng `User` / `AI`, thanh chỉnh kích thước (`24–44px`), đổi dáng `Circle / Soft`, `Reset Avatars` |
| **Hiệu năng & Hiệu ứng** | Chuyển nhanh `60 FPS` / `120 FPS` / `144 FPS` · Bật/tắt từng phần: `Glass UI`, `AI Cards`, `Bubble Frame`, `Mascots` |

### Cách 2: Chỉnh nhanh bằng 1 dòng lệnh (`npm run customize`)

```bash
# Đổi hình nền mới và tự động phối lại toàn bộ màu giao diện theo ảnh đó
npm run customize -- --wallpaper ./path/to/background.jpg

# Đổi cùng lúc avatar cho cả User và AI bằng 1 ảnh
npm run customize -- --avatar ./path/to/avatar.png

# Hoặc đặt avatar riêng cho User và AI
npm run customize -- --user-avatar ./me.png --agent-avatar ./ai.webp

# Chọn bảng màu thủ công hoặc mã màu hex tự chọn
npm run customize -- --palette sakura
npm run customize -- --accent "#ff6b9d"

# Điều chỉnh FPS và độ trong suốt / độ tối nền
npm run customize -- --fps 120 --opacity 0.88 --dim 0.10 --blur 0

# Khôi phục toàn bộ về giao diện mặc định ban đầu
npm run customize -- --reset
```

---

## Cơ chế tự động đồng bộ màu giao diện

```text
[Ảnh nền mới (UI hoặc CLI)]
        │
        ▼
[Xác thực magic-bytes & kích thước <= 8 MB]
        │
        ▼
[Trích xuất mẫu 48×27 trên Offscreen Canvas (< 2ms)]
        │  └─ Lọc nhiễu đen/trắng, nhóm 24 dải sắc độ theo độ rực màu
        ▼
[Sinh bộ token màu đảm bảo độ tương phản cao]
        │  ├─ Nền kính sâu & thanh dính Projects đục 100% (không lộ chữ)
        │  ├─ Màu nhấn chính (nút bấm, tab active, chọn văn bản)
        │  └─ Màu phát sáng & màu phụ (viền khung chat, viền avatar, SVG bướm/sao)
        ▼
[Cập nhật trực tiếp toàn bộ giao diện Antigravity ở 120 FPS]
```

---

## Bảng cấu hình chi tiết

File cấu hình cá nhân được lưu tự động tại `~/.gemini/config/antigravity-sapphire-theme.json`:

| Khóa cấu hình | Mặc định | Giá trị hợp lệ / Mô tả |
| :--- | :---: | :--- |
| `enabled` | `true` | Bật hoặc tắt toàn bộ theme |
| `targetFps` | `120` | `60` \| `120` \| `144` — Nhịp khung hình mục tiêu |
| `pollIntervalMs` | `4000` | `1500`–`15000` ms — Chu kỳ quét cửa sổ Antigravity mới |
| `theme.paletteMode` | `"auto"` | `"auto"` \| `"sapphire"` \| `"sakura"` \| `"amber"` \| `"emerald"` \| `"violet"` \| `"custom"` |
| `theme.customAccent` | `"#2b7fff"` | Mã màu hex `#rrggbb` khi dùng `paletteMode: "custom"` |
| `wallpaper.opacity` | `0.85` | `0.05`–`0.95` — Độ rõ của hình nền |
| `wallpaper.dimOverlay` | `0.08` | `0`–`0.85` — Lớp phủ tối giúp tăng độ tương phản chữ |
| `wallpaper.blurPx` | `0` | `0`–`24` px — Độ mờ hình nền (`0` cho hiệu năng tốt nhất) |
| `wallpaper.fit` | `"cover"` | `"cover"` \| `"contain"` |
| `avatars.sizePx` | `32` | `24`–`44` px — Kích thước avatar hội thoại |
| `avatars.radiusPct` | `50` | `8`–`50` % (`50` = hình tròn) |
| `ui.*` | `true` | Bật/tắt `glassShell`, `compactPills`, `glassCards`, `doubleBubble`, `mascots` |

---

## Các lệnh quản lý khác

```bash
# Kiểm tra trạng thái plugin, daemon PID, cổng CDP và FPS đang chạy
npm run status

# Chạy toàn bộ bộ kiểm thử tự động (CSS, bảo mật, đồng bộ màu, cài/gỡ giả lập)
npm test

# Gỡ cài đặt theme và trả giao diện Antigravity về nguyên bản
npm run uninstall:theme

# Gỡ sạch cả plugin lẫn file cấu hình cá nhân
npm run uninstall:theme -- --purge
```

---

## Cấu trúc mã nguồn

```text
.
├── assets/
│   ├── avatars/furina-80.webp             # Avatar mặc định WebP siêu nhẹ (~1.7 KB)
│   ├── wallpapers/shorekeeper-butterfly.jpg # Hình nền mặc định (~146 KB)
│   └── logo.svg                           # Biểu tượng plugin
├── config/
│   └── default-theme.json                 # Bộ cấu hình mặc định (120 FPS, Auto Sync)
├── scripts/
│   ├── install.mjs                        # Cài đặt plugin & khởi chạy daemon nền
│   ├── customize.mjs                      # CLI đổi nền, avatar, màu sắc, FPS tức thì
│   ├── status.mjs                         # Kiểm tra trạng thái hoạt động
│   └── uninstall.mjs                      # Gỡ cài đặt sạch & khôi phục DOM
├── sidecars/daemon/sidecar.json           # Khai báo sidecar tự chạy cho Antigravity
├── src/
│   ├── cdp.mjs                            # CDP client tối giản (chỉ 127.0.0.1)
│   ├── config.mjs                         # Đọc/ghi cấu hình nguyên tử & xác thực ảnh
│   ├── daemon.mjs                         # Daemon đơn tiến trình (PID lock + RPC)
│   └── runtime/
│       ├── palette.js                     # Bộ trích xuất & phối màu thích ứng theo ảnh nền
│       ├── css.js                         # Bộ sinh CSS & SVG động theo bảng màu hiện tại
│       ├── mascots.js                     # Mascot pixel 120 FPS (tự ngủ 0 FPS khi ẩn)
│       ├── client.js                      # Bộ điều khiển giao diện & Sapphire Theme Studio
│       └── bundle.mjs                     # Bộ đóng gói runtime tiêm vào Antigravity
├── test/theme.test.mjs                    # Bộ kiểm thử tự động
├── package.json
├── plugin.json
└── LICENSE
```

---

## Khắc phục sự cố

- **Đã cài nhưng giao diện chưa đổi**: Chạy `npm run status`. Nếu `antigravityPages` là `0`, hãy đảm bảo shortcut mở Antigravity có tham số `--remote-debugging-port=0` ở cuối mục **Target** (Windows) rồi khởi động lại Antigravity.
- **Đổi ảnh nền xong nhưng màu chữ hơi chói hoặc khó đọc**: Tăng nhẹ thanh `Dim` (`12%–20%`) hoặc `Blur` (`2–4px`) ngay trong **Settings -> Appearance -> Sapphire Theme Studio**.
- **Muốn dùng một bảng màu cố định dù đổi hình nền**: Chuyển mục màu từ `Auto (Sync BG)` sang `Sapphire`, `Sakura`, `Amber`, `Emerald`, `Violet` hoặc chọn màu hex riêng.

## Giấy phép

Phát hành theo giấy phép [MIT](./LICENSE).
