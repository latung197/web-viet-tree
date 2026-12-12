---
title: Cách tính ngày giỗ theo âm lịch – tháng nhuận, tháng thiếu và nhắc giỗ tự động
slug: quy-doi-am-duong-lich-va-ngay-gio
date: 2026-10-22
author: Trần Thảo Vy
category: Hướng dẫn
readTime: 4 phút đọc
summary: Cách tính ngày giỗ theo âm lịch, xử lý tháng nhuận, tháng thiếu, và cách VietTree tự tính ngày giỗ từ ngày mất, nhắc giỗ, in lịch giỗ cả năm cho con cháu.
coverImage: /src/assets/images/guide_tree_workspace_1796279883829.jpg
featured: false
---

Trong văn hóa Việt Nam, ngày kỵ (ngày giỗ) luôn tính theo **Âm lịch**, trong khi nhịp sống và lịch làm việc hiện đại lại vận hành theo **Dương lịch**. Việc tra cứu thủ công hàng năm dễ dẫn đến sai sót, đặc biệt vào những năm có tháng nhuận.

## Bộ máy Lịch Vạn Niên Việt Nam tích hợp sẵn

VietTree tính lịch âm theo giờ Việt Nam `UTC+7` cho các năm `1200` đến `2199`, xử lý các tình huống đặc thù như sau:

- **Tháng thiếu (29 ngày):** Nếu ngày giỗ rơi vào ngày 30 tháng thiếu, phần mềm tính giỗ vào ngày 29 theo tập quán phổ biến (hiện chưa cho đổi quy ước này).
- **Tháng nhuận:** Phân biệt rõ tháng thường và tháng nhuận khi nhập ngày sinh hoặc ngày mất.
- **Khai sinh theo Dương lịch, mất theo Âm lịch:** Mỗi ô ngày (sinh, mất, cưới) chọn âm hay dương riêng; ngày mất dương lịch đủ ngày-tháng-năm cũng được đổi sang âm lịch để tính giỗ.

## Ngày giỗ tự tính từ ngày mất

Bạn chỉ cần nhập **ngày mất** một lần trong hồ sơ. VietTree tự tính ngày giỗ hằng năm và gọi đúng tên: năm sau năm mất là **giỗ đầu**, năm kế tiếp là **giỗ hết**, sau đó là giỗ lần thứ N. Thiếu ngày hay tháng mất thì phần mềm không đoán mà liệt kê người cần bổ sung.

## Nhắc giỗ và gửi lịch giỗ cho con cháu ở xa

1. Mở trang **Lịch ngày giỗ**: lịch tháng hiện cả số dương lịch và âm lịch, ngày có giỗ có nhãn đỏ, danh sách **Sắp tới (60 ngày)** ở bên cạnh.
2. Mỗi lần mở phần mềm, các ngày giỗ, sự kiện họ và sinh nhật sắp tới hiện ở **chuông thông báo** và trên **Dashboard**.
3. Muốn gửi cho cả nhà: vào **Báo cáo và in ấn**, chọn báo cáo **Ngày giỗ trong năm** (xếp theo tháng âm lịch), bấm **Lưu PDF** rồi gửi vào nhóm Zalo gia đình, hoặc **In ra giấy** để dán ở nhà thờ họ.

> Nhắc lịch chỉ chạy khi phần mềm đang mở. VietTree hiện chưa xuất tệp lịch `.ics` cho điện thoại.
