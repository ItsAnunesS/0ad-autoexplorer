[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Tiếng Việt](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Bản dịch tự động ban đầu. Việc đánh giá bởi những người nói lưu loát vẫn cần thiết.

# Phát triển

Sử dụng Node.js 24 và Python 3. Ưu tiên Docker để kiểm tra cục bộ có thể lặp lại. Bản mod không có phụ thuộc thời gian chạy npm; công cụ phát hành được ghim phụ thuộc phát triển.

## Kiến trúc

| Đường dẫn | Trách nhiệm |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Khả năng hiển thị lệnh, lựa chọn kỵ binh và chú giải công cụ bản địa hóa |
| `mod/simulation/components/zz_local_autoscout.js` | Định tuyến xác định, nhóm, hủy và truy vấn trạng thái GUI đáng tin cậy |
| `mod/l10n/` | Danh mục và mẫu gettext gốc |
| `updater/` | Trình cập nhật trình khởi chạy Flatpak bên ngoài tùy chọn |
| `tests/` | Kiểm tra đơn vị, đóng gói, cập nhật, bản địa hóa và Wiki; đầu dò động cơ dùng một lần |
| `docs/wiki/` | Các nguồn trang Wiki đã được đánh giá, bao gồm tất cả các phiên bản ngôn ngữ được hỗ trợ |

Tái sử dụng các API chuyển động và hình thành gốc. Giữ định tuyến xác định, tuần tự hóa trạng thái và giới hạn xử lý. Không kiểm tra địa hình ẩn, ra lệnh cho các đơn vị nước ngoài hoặc giới thiệu việc thực thi mã máy chủ đã tải xuống.

## Kiểm tra bắt buộc

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Các thay đổi mô phỏng cũng cần thử nghiệm 0 A.D. 0.28.0 thực tế khi có sẵn. Đầu dò dùng một lần không được phép vận chuyển. Chạy thăm dò bản địa hóa khi thay đổi tích hợp bản địa hóa gốc. Ghi lại những gì đã vượt qua và những gì không thể chạy.

## Mỗi lần thay đổi mã

Thêm các thử nghiệm tự động có ý nghĩa cho hành vi hoặc hợp đồng đã thay đổi, bao gồm phạm vi hồi quy cho các bản sửa lỗi. Cập nhật tài liệu hiện có bị ảnh hưởng và các trang Wiki tiếng Anh có liên quan trong cùng một thay đổi. Cập nhật các bản dịch của họ ở mọi ngôn ngữ được hỗ trợ. Yêu cầu này cũng áp dụng cho những thay đổi nội bộ: ghi lại các hợp đồng, ràng buộc hoặc thủ tục xác minh có liên quan. Đánh giá mã phải bao gồm các bài kiểm tra, tài liệu hiện có và cập nhật Wiki. Tệp kê khai ngôn ngữ Wiki phải khớp với danh mục trò chơi; các bài kiểm tra cũng kiểm tra các ví dụ kỹ thuật và điều hướng ngôn ngữ.

Kho lưu trữ chính lưu trữ các nguồn Wiki để xem xét. Sau khi các thay đổi ổn định đạt tới `master`, người bảo trì sẽ xuất bản các trang đó lên kho lưu trữ Git riêng của Wiki và xác minh các trang trực tiếp. Đừng coi các chỉnh sửa chỉ có nguồn là một ấn phẩm Wiki hoàn chỉnh. Quy trình xuất bản có trong [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Phát hành

`master` ổn định và `dev` được tích hợp. Ở lại chi nhánh hiện tại của bạn trừ khi thay đổi chi nhánh được cho phép. Sử dụng các cam kết thông thường. CI thành công trên `master` sử dụng bản phát hành để xác định phiên bản, cập nhật siêu dữ liệu và nhật ký thay đổi, tạo thẻ và xuất bản nội dung. Không làm xáo trộn các phiên bản hoặc thẻ phát hành theo cách thủ công. Cam kết chỉ có tài liệu không yêu cầu phát hành trò chơi.

Xem [hướng dẫn kho lưu trữ](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) và [hướng dẫn đóng góp](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
