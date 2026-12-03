---
title: Cách chuẩn bị file Excel để nhập nhanh hàng trăm thành viên vào VietTree
slug: nhap-danh-sach-dong-ho-tu-excel
date: 2026-12-01
author: Đội ngũ Kỹ thuật VietTree
category: Hướng dẫn
readTime: 4 phút đọc
summary: Hướng dẫn chuẩn hóa các cột Họ tên, Đời thứ, Cha/Mẹ và Năm sinh Âm lịch trong bảng tính Excel để đưa vào VietTree chỉ trong một lần bấm.
coverImage: /src/assets/images/blog_excel_import_1796312548504.jpg
featured: false
---

Nhiều ban liên lạc dòng họ đã tổng hợp sẵn danh sách con cháu trên bảng tính Excel nhưng gặp khó khăn khi vẽ lại thành sơ đồ cây thủ công. Với công cụ **Nhập từ Excel** của VietTree, bạn có thể dựng toàn bộ cây gia phả nhiều đời chỉ trong vài phút.

![Chuẩn hóa dữ liệu bảng tính gia phả trước khi đưa vào phần mềm VietTree](/src/assets/images/blog_excel_import_1796312548504.jpg)

## Cấu trúc 5 cột cốt lõi cần có

Để phần mềm tự động nối đúng quan hệ huyết thống cha – con, bạn chỉ cần rà soát 5 cột cơ bản sau trong tệp `.xlsx` hoặc `.csv`:

| Tên cột | Quy ước nhập | Ví dụ mẫu |
| :--- | :--- | :--- |
| Mã thành viên | Số thứ tự duy nhất cho từng người | `VT-001` |
| Họ và tên | Ghi rõ họ tên húy có dấu Unicode | `Nguyễn Văn An` |
| Đời thứ | Số nguyên tính từ Thủy tổ | `3` |
| Mã Cha / Mẹ | Trùng với Mã thành viên của bậc sinh thành | `VT-001` |
| Ngày sinh / mất | Ghi rõ `(AL)` nếu là ngày Âm lịch | `14/02/1920 (AL)` |

## Mẹo tránh trùng tên khi ghép nhiều chi nhánh

Trong cùng một dòng họ, việc nhiều đời đặt trùng tên húy rất phổ biến. Hãy luôn gắn **Mã thành viên** theo quy tắc `CHI-DOI-STT` (ví dụ `C1-D04-02`) thay vì nối quan hệ bằng họ tên thuần túy để phần mềm không bao giờ ghép nhầm nhánh.

> Sau khi nhập xong từ Excel, VietTree sẽ hiển thị bảng kiểm tra nhanh các nút chưa có liên kết cha mẹ để bạn rà soát lại trước khi lưu thành tệp `.vtree`.
