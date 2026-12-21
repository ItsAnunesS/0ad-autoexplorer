<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/download.svg" width="180" alt="Tải xuống"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/guide.svg" width="180" alt="Đọc hướng dẫn"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/issues.svg" width="180" alt="Báo cáo sự cố"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/contribute.svg" width="180" alt="Đóng góp"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/vn.svg" width="34" height="26" alt="Tiếng Việt" title="Tiếng Việt"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Ngôn ngữ">🌐</a></p>

<!-- presentation:end -->

> Bản dịch tự động ban đầu. Việc đánh giá bởi những người nói lưu loát vẫn cần thiết.

# Khắc phục sự cố

## Thiếu nút TỰ

Kiểm tra xem Auto Explorer có được bật sau trò chơi cơ bản hay không, khởi động lại và chọn kỵ binh sở hữu. Thương nhân cưỡi ngựa và không kỵ binh bị loại trừ. Các lựa chọn hỗn hợp hiển thị lệnh khi có kỵ binh đủ điều kiện. Huy hiệu có thể được dịch sang ngôn ngữ trò chơi của bạn.

## Mod không tương thích hoặc bị thiếu

Sử dụng 0 A.D. 0.28.0. Kích hoạt trò chơi cơ bản và Auto Explorer cùng nhau. Để cài đặt thủ công, hãy xác nhận `local-autoscout/mod.json` tồn tại ngay trong thư mục mod người dùng của bạn. Tải xuống bản phát hành phù hợp thay vì thay đổi siêu dữ liệu phụ thuộc của nó.

## Scout tạm dừng hoặc dừng

Một đội có thể chờ tập hợp lại, một thành viên bị chặn hoặc một tuyến đường. Lệnh thủ công sẽ hủy hoạt động khám phá đối với người nhận. Việc khám phá đầy đủ hoặc thiếu các điểm đến có thể tiếp cận có thể ngăn chặn nó. Vùng nước và khu vực biệt lập không được đi qua. Xem [Cách sử dụng](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-vi) để biết hành vi dự kiến.

Nếu việc thăm dò liên tục dừng lại mặc dù có thể tiếp cận được vùng đất chưa được khám phá và không có lệnh thủ công, hãy báo cáo bản đồ, trò chơi và phiên bản mod, các đơn vị đã chọn, các bước tái tạo và nhật ký có liên quan. Đừng cho rằng mọi điểm dừng đều có cùng một nguyên nhân.

## Trình cập nhật bỏ qua một bản phát hành

Đóng trò chơi sau khi lưu, sau đó chạy `--check` hoặc `--update`. Kiểm tra kết nối và khả năng tương thích trò chơi. Trình cập nhật máy chủ v0.2.0 cần cài đặt lại thủ công trước khi có thể chấp nhận danh mục dịch. Cập nhật thất bại giữ nguyên mod đã cài đặt. Xem [Cập nhật tự động](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-vi).

## Vấn đề về vị trí chuột hoặc đồ họa

Bản mod này không định cấu hình tỷ lệ hiển thị, chế độ cửa sổ, trình điều khiển hoặc lựa chọn GPU. Những vấn đề này yêu cầu chẩn đoán trò chơi và máy tính để bàn riêng biệt. Báo cáo nền tảng, phiên bản trò chơi, chế độ hiển thị, độ phân giải, tỷ lệ của bạn và liệu sự cố có xảy ra khi Auto Explorer bị tắt hay không. Không thay thế cài đặt đồ họa làm lối tắt khắc phục sự cố của mod.

## Nhật ký và hỗ trợ

Trên hồ sơ Linux Flatpak tiêu chuẩn, nhật ký thường ở dưới `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Đường dẫn tùy chỉnh có thể khác nhau. Xem lại nhật ký trước khi chia sẻ và xóa dữ liệu cá nhân. Sử dụng [mẫu vấn đề](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) để có các báo cáo có thể tái tạo.
