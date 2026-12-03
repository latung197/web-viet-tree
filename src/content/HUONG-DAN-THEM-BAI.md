# Hướng dẫn thêm bài viết & hướng dẫn mới (Không cần cơ sở dữ liệu)

Trang web VietTree tự động nạp mọi tệp `.md` trong hai thư mục sau khi build:

## 1. Thêm bài Hướng dẫn sử dụng mới

Tạo tệp mới trong `src/content/guides/`, ví dụ `05-nhap-du-lieu-excel.md` theo mẫu:

```markdown
---
order: 5
id: nhap-du-lieu-excel
number: "05"
title: Nhập danh sách dòng họ từ bảng tính Excel
shortTitle: 05. Nhập từ Excel
duration: 4 phút thực hành
summary: Mô tả ngắn nội dung chương hướng dẫn này.
youtubeUrl: https://www.youtube.com/watch?v=MA_VIDEO_CUA_BAN
youtubeTitle: "Video hướng dẫn: Nhập liệu Excel vào VietTree"
relatedPostSlug: cach-lap-gia-pha-chuan-truyen-thong
shortcuts: "Ctrl + I=Mở trình nhập Excel | Ctrl + S=Lưu nhanh"
---

## 1. Chuẩn bị tệp mẫu

Nội dung hướng dẫn viết bằng Markdown chuẩn...
```

## 2. Thêm bài Blog mới

Tạo tệp mới trong `src/content/posts/`, ví dụ `06-bai-viet-moi.md`:

```markdown
---
title: Tiêu đề bài viết mới
slug: bai-viet-moi
date: 2026-12-05
author: Ban Biên Tập VietTree
category: Hướng dẫn
readTime: 4 phút đọc
summary: Tóm tắt 1-2 câu hiển thị ngoài thẻ bài viết.
featured: false
---

Nội dung bài viết viết bằng Markdown...
```

Sau khi thêm tệp, cả mục **Hướng dẫn**, **Bài viết phân trang** và **Bộ tìm kiếm nội bộ** đều tự động cập nhật.
