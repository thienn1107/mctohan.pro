# mctohan.pro — Website MC Tố Hân

Trang giới thiệu (portfolio) của MC Tố Hân (Nguyễn Hoàng Tố Hân), Đà Nẵng. Trang tĩnh HTML/CSS/JS, chạy trên GitHub Pages với tên miền `mctohan.pro`, triển khai giống `haiquan.shop`.

## Cấu trúc

```
index.html          Trang chính: Hero, Giới thiệu, Lĩnh vực, Dấu ấn, Khoảnh khắc, Video, Liên hệ
style.css           Giao diện (ngà / than / đỏ garnet / champagne)
main.js             Menu, thư viện ảnh + lightbox, hiệu ứng, form đặt lịch → Zalo
404.html            Trang lỗi
images/             Ảnh WebP: <tên>.webp (1600px) và <tên>-800.webp (800px); share.jpg = ảnh chia sẻ 1200x630
video/              Video phần dẫn (H.264 720p, 24 MB) + poster.webp
tools/              og.html + build_og.sh: tạo lại images/share.jpg
docs/               Ghi chú nội dung, nguồn và các điểm cần xác nhận
CNAME, robots.txt, sitemap.xml, favicon.svg
```

## Chạy thử trên máy

```sh
python3 -m http.server 8000
# mở http://localhost:8000
```

Không cần build. Đường dẫn bắt đầu bằng `/`, nên phải chạy qua server, không mở file trực tiếp.

## Triển khai

Repo `thienn1107/mctohan.pro`, GitHub Pages lấy nhánh `main`, thư mục `/`. Push lên `main` là trang tự cập nhật sau khoảng 1 phút.

### DNS cho mctohan.pro

| Loại  | Tên | Giá trị |
|-------|-----|---------|
| A     | @   | 185.199.108.153 |
| A     | @   | 185.199.109.153 |
| A     | @   | 185.199.110.153 |
| A     | @   | 185.199.111.153 |
| CNAME | www | thienn1107.github.io |

Bản ghi A của `@` đã trỏ đúng (kiểm tra 14/12/2026). Còn thiếu `www`. Sau khi DNS nhận, bật **Enforce HTTPS** trong Settings → Pages.

## Thêm / thay ảnh

1. Xuất ảnh WebP 1600px và 800px (thêm hậu tố `-800`) vào `images/`.
2. Thêm một dòng vào mảng `PHOTOS` đầu tệp `main.js`: tên tệp, nhóm (`cuoi` | `su-kien` | `dao-tao`), chú thích, kích thước bản 800px.
