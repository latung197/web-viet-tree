---
title: Đã có danh sách dòng họ trên Excel? Cách đưa vào VietTree hiện nay
slug: nhap-danh-sach-dong-ho-tu-excel
date: 2026-12-01
author: Đội ngũ Kỹ thuật VietTree
category: Hướng dẫn
readTime: 4 phút đọc
summary: VietTree chưa có chức năng nhập thẳng từ Excel. Bài này hướng dẫn sắp xếp bảng tính để nhập nhanh trên cây gia phả, và các cách khác như nhập GEDCOM hoặc nhờ đội ngũ hỗ trợ.
coverImage: /src/assets/images/blog_excel_import_1796312548504.jpg
featured: false
---

Nhiều ban liên lạc dòng họ đã tổng hợp sẵn danh sách con cháu trên bảng tính Excel và muốn đưa vào phần mềm để vẽ cây. Xin nói rõ ngay: **VietTree hiện chưa có chức năng nhập thẳng từ Excel/CSV**. Dưới đây là cách làm nhanh nhất với phiên bản hiện tại.

![Chuẩn hóa dữ liệu bảng tính gia phả trước khi đưa vào phần mềm VietTree](/src/assets/images/blog_excel_import_1796312548504.jpg)

## Sắp xếp bảng tính trước khi nhập

Bảng tính gọn gàng giúp nhập tay nhanh và ít nhầm. Nên có các cột sau, sắp xếp theo **đời** từ trên xuống:

| Tên cột | Quy ước nhập | Ví dụ mẫu |
| :--- | :--- | :--- |
| STT riêng | Số thứ tự duy nhất cho từng người | `C1-D04-02` |
| Họ và tên | Ghi đủ dấu tiếng Việt | `Nguyễn Văn An` |
| Đời thứ | Số tính từ vị tổ (để đối chiếu) | `3` |
| STT của cha / mẹ | Trùng với STT riêng của cha, mẹ | `C1-D03-01` |
| Ngày sinh / mất | Ghi rõ `(AL)` nếu là âm lịch | `14/02/1920 (AL)` |

Đặt STT theo quy tắc `CHI-ĐỜI-THỨ TỰ` giúp phân biệt những người trùng tên ở các nhánh khác nhau.

## Nhập vào VietTree theo từng đời

1. Thêm **vị tổ** làm người đầu tiên.
2. Trên trang **Cây gia phả**, bấm chuột phải vào từng người, chọn **Thêm con mới…**, **Thêm vợ mới…**: phần mềm tự nối quan hệ và tự tính đời, bạn không phải gõ số đời.
3. Làm lần lượt từng đời theo thứ tự trong bảng tính. Ngày sinh, ngày mất âm lịch chọn **Âm lịch** ngay trong ô ngày.

## Các cách khác

- **Đã có dữ liệu ở phần mềm gia phả khác:** xuất ra tệp **GEDCOM** (`.ged`) rồi dùng **Nhập GEDCOM…** ở trang **Sao lưu và phục hồi**. Phần mềm tạo một dòng họ mới, không đụng tới dữ liệu đang có (gói Miễn phí chỉ có 1 dòng họ, nên nhập khi máy chưa có dòng họ nào).
- **Danh sách quá dài:** nhắn đội ngũ VietTree qua Zalo hoặc Messenger ở cuối trang để được hỗ trợ chuyển dữ liệu.
