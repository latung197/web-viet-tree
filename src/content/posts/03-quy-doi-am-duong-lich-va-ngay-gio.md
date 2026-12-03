---
title: Quy đổi Âm - Dương lịch chuẩn xác và thiết lập Lịch giỗ tự động
slug: quy-doi-am-duong-lich-va-ngay-gio
date: 2026-10-22
author: Trần Thảo Vy
category: Hướng dẫn
readTime: 4 phút đọc
summary: Cách VietTree xử lý tháng nhuận Âm lịch, ngày mất vào cuối tháng chạp và xuất lịch nhắc ngày giỗ chạp sang điện thoại cho con cháu ở xa.
coverImage: /src/assets/images/guide_tree_workspace_1796279883829.jpg
featured: false
---

Trong văn hóa Việt Nam, ngày kỵ (ngày giỗ) luôn tính theo **Âm lịch**, trong khi nhịp sống và lịch làm việc hiện đại lại vận hành theo **Dương lịch**. Việc tra cứu thủ công hàng năm dễ dẫn đến sai sót, đặc biệt vào những năm có tháng nhuận.

## Bộ máy Lịch Vạn Niên Việt Nam tích hợp sẵn

VietTree sử dụng thuật toán thiên văn múi giờ `UTC+7` chuẩn Việt Nam từ năm `1800` đến năm `2100`, giải quyết triệt để các tình huống đặc thù:

- **Tháng thiếu (29 ngày):** Nếu ngày giỗ rơi vào ngày 30 tháng thiếu, phần mềm tự động đề xuất nhắc vào ngày 29 theo tập quán phổ biến và cho phép tùy chỉnh theo lệ riêng của từng họ.
- **Tháng nhuận:** Phân biệt rõ tháng thường và tháng nhuận khi nhập ngày sinh hoặc ngày mất.
- **Khai sinh theo Dương lịch, giỗ theo Âm lịch:** Bạn có thể chọn độc lập chế độ hiển thị lịch cho từng sự kiện trong hồ sơ thành viên.

## Xuất lịch giỗ sang Google Calendar & Apple Calendar

Để con cháu đang học tập và làm việc ở xa không quên ngày giỗ tổ tiên, VietTree hỗ trợ xuất toàn bộ lịch giỗ trong 5 năm tới thành một tệp `.ics` chuẩn quốc tế:

1. Mở thanh công cụ **Lịch Sự kiện & Ngày Giỗ** trên thanh điều hướng bên trái.
2. Lọc theo phạm vi **Nội tộc**, **Tứ thân phụ mẫu**, hoặc **Giỗ Tổ toàn họ**.
3. Nhấn **Xuất tệp Lịch (.ics)** và gửi vào nhóm trò chuyện gia đình để mọi người thêm vào điện thoại chỉ với một chạm.
