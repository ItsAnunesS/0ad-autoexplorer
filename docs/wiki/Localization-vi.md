<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/header.svg?v=090efcb9b53d" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/download.svg?v=5c1ef349d99a" width="180" alt="Tải xuống"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/guide.svg?v=b67230c45d53" width="180" alt="Đọc hướng dẫn"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/issues.svg?v=894748c14a95" width="180" alt="Báo cáo sự cố"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/contribute.svg?v=e74deec964f3" width="180" alt="Đóng góp"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/vn.svg" width="34" height="26" alt="Tiếng Việt" title="Tiếng Việt"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Ngôn ngữ">🌐</a></p>

<!-- presentation:end -->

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

## Phục hồi, chế độ và khám phá

Danh mục tùy chọn gốc, trạng thái khám phá, nhãn chế độ, trạng thái khôi phục và thông báo khám phá sử dụng cùng danh mục theo ngữ cảnh như lệnh khám phá. Giữ nguyên phần giữ chỗ tọa độ được đặt tên một cách chính xác khi dịch thông báo. Các phím cấu hình, mã nhận dạng lệnh mạng và mã trạng thái mô phỏng vẫn bằng tiếng Anh; chúng không phải là nhãn hướng tới người dùng.
