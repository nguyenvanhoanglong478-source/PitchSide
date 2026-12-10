# Pitchside

Trang web theo dõi lịch thi đấu, tỷ số trực tiếp, diễn biến trận đấu và bảng xếp hạng cho 6 giải bóng đá hàng đầu. Toàn bộ ứng dụng viết bằng HTML, CSS và JavaScript thuần (không cần bước build), lấy dữ liệu trực tiếp từ ESPN Soccer API.

## Truy cập trực tiếp

- **Cloudflare Pages:** https://pitchside-23h.pages.dev/
- **GitHub Pages:** https://nguyenvanhoanglong478-source.github.io/PitchSide/

## Các giải đấu hỗ trợ

| Giải đấu | Mã ESPN API |
| --- | --- |
| Ngoại hạng Anh (Premier League) | `eng.1` |
| LaLiga | `esp.1` |
| UEFA Champions League | `uefa.champions` |
| Ligue 1 | `fra.1` |
| Saudi Pro League | `ksa.1` |
| Serie A | `ita.1` |

## Tính năng chính

- **Phân tách trạng thái trận đấu rõ ràng:** Chia mặc định thành 3 khu vực **Đang diễn ra**, **Sắp diễn ra** (trận gần nhất lên trước) và **Đã kết thúc** (kết quả mới nhất lên trước). Trận đang đá có thanh tiến độ 90 phút và nhãn hiệp đấu; trận chưa đá hiển thị đếm ngược thời gian thực kèm ô giờ bóng lăn (`VS`); trận kết thúc làm rõ đội thắng và làm dịu đội thua.
- **Broadcast Stage & bộ lọc nhanh:** Khu vực đầu trang hiển thị trận tâm điểm (ưu tiên Live > Sắp đá gần nhất > Kết quả gần nhất) cùng 3 ô thống kê trạng thái (`Đang đá`, `Sắp đá`, `Đã đấu`) bấm trực tiếp để lọc.
- **3 chế độ sắp xếp & tìm kiếm:** Chuyển nhanh giữa nhóm **Theo trạng thái**, **Theo ngày** hoặc **Theo giải đấu**; lọc theo khoảng thời gian (`Tuần này`, `Hôm nay`, `Cả tháng`), chuyển tháng và tìm nhanh theo tên câu lạc bộ hoặc sân vận động.
- **Chi tiết trận đấu:** Hộp thoại gồm 3 tab **Diễn biến** (bàn thắng, thẻ phạt, thay người), **Thống kê** (kiểm soát bóng, cú sút, chuyền bóng, phạt góc...) và **Đội hình** vẽ sơ đồ chiến thuật bằng SVG.
- **Bảng xếp hạng độc lập:** Hiển thị đủ 6 giải với phân vùng Champions League, Europa League, Conference League và xuống hạng, có ô lọc đội bóng riêng và tải tách biệt với lịch thi đấu.
- **Tùy biến hiển thị:** Hỗ trợ giao diện **Tối (Broadcast Dark)** và **Sáng (Daylight Light)**, 3 ngôn ngữ (`VI`, `EN`, `ES`) và đổi múi giờ thi đấu (lưu tự động trong `localStorage`).
- **Tải dữ liệu ổn định trên mạng di động:** Chia batch 2 giải mỗi lượt để tránh nghẽn mạng, tự động chuyển dự phòng giữa `site.api.espn.com` và `site.web.api.espn.com`, timeout 12 giây và tự làm mới mỗi 60 giây.

## Cấu trúc tệp

```text
.
├── index.html   # Khung trang, nền đường kẻ sân bóng SVG, header và modal
├── styles.css   # Hệ thống CSS token (Dark/Light), bố cục responsive và hiệu ứng
├── app.js       # Kết nối ESPN API, trạng thái ứng dụng, bộ lọc, bảng xếp hạng và sơ đồ SVG
├── favicon.svg  # Biểu tượng sân bóng Pitchside
├── _headers     # Header bảo mật và cache cho Cloudflare Pages
└── README.md
```

## Chạy thử trên máy cá nhân

Vì là trang web tĩnh, bạn chỉ cần mở bằng một máy chủ HTTP cục bộ bất kỳ:

```bash
# Cách 1: Dùng Node.js
npx serve .

# Cách 2: Dùng Python 3
python -m http.server 8080
```

Sau đó mở địa chỉ hiển thị trên trình duyệt (ví dụ `http://localhost:8080`).

## Triển khai lên Cloudflare Pages

Cần đăng nhập tài khoản Cloudflare qua Wrangler trước (`npx wrangler login`), sau đó triển khai thư mục tĩnh lên dự án `pitchside`:

```bash
npx wrangler pages deploy . --project-name pitchside --branch main
```

Tệp `_headers` tự động thiết lập các header bảo mật (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) và chính sách cache cho `styles.css`, `app.js` và `favicon.svg`.

## Nguồn dữ liệu

Dữ liệu lịch thi đấu, tỷ số, diễn biến, đội hình và bảng xếp hạng được tải phía trình duyệt từ các endpoint công khai của ESPN (`scoreboard?dates=YYYYMM&limit=200`, `summary?event=<id>`, `standings`).
