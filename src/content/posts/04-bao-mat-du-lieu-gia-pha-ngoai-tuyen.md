---
title: Vì sao dữ liệu gia phả nên lưu trữ ngoại tuyến và mã hóa AES-256?
slug: bao-mat-du-lieu-gia-pha-ngoai-tuyen
date: 2026-10-08
author: Đội ngũ Kỹ thuật VietTree
category: Bảo mật
readTime: 5 phút đọc
summary: Phân tích rủi ro lộ lọt thông tin cá nhân trên các mạng xã hội gia phả công cộng và kiến trúc lưu trữ cục bộ an toàn tuyệt đối của VietTree.
coverImage: /src/assets/images/blog_offline_security_1796312547924.jpg
featured: false
---

Một cuốn gia phả đầy đủ chứa đựng rất nhiều thông tin nhạy cảm: họ tên thật, ngày tháng năm sinh, quê quán, nghề nghiệp, địa chỉ cư trú và mối quan hệ huyết thống của hàng trăm người đang sống. Đưa toàn bộ dữ liệu này lên các nền tảng công cộng không kiểm soát tiềm ẩn nhiều rủi ro về quyền riêng tư.

## Nguyên tắc "Dữ liệu thuộc về Gia đình bạn"

Khác với các dịch vụ buộc bạn tải dữ liệu lên máy chủ bên thứ ba và thu phí thuê bao hàng tháng để duy trì quyền truy cập, **VietTree** tuân thủ kiến trúc **Local-First (Ưu tiên cục bộ)**:

- **Không máy chủ trung gian:** Toàn bộ hồ sơ, hình ảnh và phả ký nằm trọn trong một thư mục dự án trên máy tính của bạn.
- **Mã hóa chuẩn AES-256:** Khi bật mật khẩu bảo vệ tệp `.vtree`, không ai có thể đọc nội dung nếu thiếu khóa giải mã do gia đình nắm giữ.
- **Tự do sao lưu:** Bạn chủ động sao chép tệp dữ liệu sang ổ cứng rời, USB hoặc dịch vụ lưu trữ đám mây cá nhân (Google Drive, iCloud) sau khi đã mã hóa.

## Kiểm soát thông tin khi chia sẻ cho thành viên mới

Khi cần gửi cây gia phả cho bà con trong họ xem trên máy tính khác, bạn có thể dùng chế độ **Xuất bản Chỉ đọc (Read-only)** kèm tùy chọn **Ẩn thông tin liên hệ cá nhân của thế hệ còn sống**, vừa giữ tính kết nối họ tộc, vừa tôn trọng sự riêng tư của từng thành viên trẻ.
