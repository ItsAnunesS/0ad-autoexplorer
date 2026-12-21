[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Tiếng Việt](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-vi) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

> Bản dịch tự động ban đầu. Việc đánh giá bởi những người nói lưu loát vẫn cần thiết.

# Bản địa hóa

## Trong trò chơi

Văn bản lệnh thời gian chạy sử dụng `translateWithContext("Auto Explorer", "Complete English message")`. Trò chơi chọn ngôn ngữ hoạt động và cung cấp bản dự phòng bằng tiếng Anh. Các hành động cá nhân, đội và dừng là các thông báo hoàn chỉnh riêng biệt; các đoạn dịch không được nối lại để xây dựng câu ngữ pháp.

`mod/l10n/` chứa danh mục cho tất cả 27 ngôn ngữ dịch được cung cấp trong bản dựng 0 A.D. 0.28.0 được hỗ trợ. Tiếng Anh Mỹ là nguồn. Bản dịch ban đầu cần được người nói lưu loát xem xét. Tên mod và siêu dữ liệu vẫn là tiếng Anh vì bộ chọn mod hiển thị nguyên văn siêu dữ liệu. Đầu ra CLI của trình cập nhật máy chủ cũng vẫn giữ nguyên tiếng Anh.

Sau khi thay đổi tin nhắn nguồn:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Cập nhật mọi tệp PO của ngôn ngữ đích trước khi xác thực. Kiểm tra từ chối các mẫu cũ, tin nhắn bị thiếu hoặc lỗi thời, bản dịch trống, mục nhập trùng lặp và mục nhập mờ. `msgfmt --check` cung cấp tính năng kiểm tra cú pháp gettext bổ sung khi khả dụng. Đầu dò GUI gốc kiểm tra việc tải và dự phòng từ điển thực tế; nó không chứng minh được chất lượng ngôn ngữ.

## Trong Wiki

Các trang tiếng Anh sử dụng tên không có hậu tố, với `Home` làm điểm vào. Mọi ngôn ngữ được hỗ trợ khác đều có một bộ trang hoàn chỉnh có hậu tố ngôn ngữ, ví dụ `Installation-pt-BR` và `Installation-ja`. Wiki bao gồm tiếng Anh Mỹ cộng với mọi ngôn ngữ có danh mục PO bằng `mod/l10n/`, bao gồm cả tiếng Anh Anh. `docs/wiki-locales.json` ghi lại tên ngôn ngữ bản địa và hậu tố trang ổn định. Thanh bên được chia sẻ trình bày các chủ đề tiếng Anh trước tiên, sau đó là các điểm nhập ngôn ngữ.

Mỗi trang nội dung liên kết đến phiên bản tiếng Anh và bộ chọn ngôn ngữ của chủ đề trên trang Ngôn ngữ. Bộ chọn đó liên kết trực tiếp đến cùng một chủ đề ở mọi ngôn ngữ. GitHub lưu trữ các trang riêng biệt; dự án này cung cấp khả năng điều hướng rõ ràng thay vì phát hiện ngôn ngữ tự động. Các bản dịch Wiki được duy trì dưới dạng Markdown, độc lập với văn bản thông báo PO của trò chơi, trong khi các bộ ngôn ngữ được hỗ trợ phải khớp.

Khi thêm một ngôn ngữ mod, hãy cập nhật bảng kê khai ngôn ngữ Wiki, dịch tất cả bảy chủ đề tài liệu và cập nhật điều hướng trang, bộ chọn ngôn ngữ và thanh bên. Các bài kiểm tra Wiki so sánh mức độ phù hợp với danh mục mod thực tế, xác thực đích đến và ví dụ kỹ thuật, đồng thời từ chối các phiên bản ngôn ngữ bị thiếu. Khi thay đổi một trang, hãy cập nhật mọi bản dịch hiện có trước khi xuất bản. Bản dịch tự động ban đầu cần được người nói thông thạo xem xét; kiểm tra tự động xác minh cấu trúc và phạm vi, không phải ý nghĩa hoặc thuật ngữ.

Hướng dẫn nguồn và xuất bản: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
