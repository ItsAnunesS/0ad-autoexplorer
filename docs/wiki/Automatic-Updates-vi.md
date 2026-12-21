<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/header.svg?v=090efcb9b53d" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/download.svg?v=5c1ef349d99a" width="180" alt="Tải xuống"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/guide.svg?v=b67230c45d53" width="180" alt="Đọc hướng dẫn"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/issues.svg?v=894748c14a95" width="180" alt="Báo cáo sự cố"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/contribute.svg?v=e74deec964f3" width="180" alt="Đóng góp"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/vn.svg" width="34" height="26" alt="Tiếng Việt" title="Tiếng Việt"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Ngôn ngữ">🌐</a></p>

<!-- presentation:end -->

> Bản dịch tự động ban đầu. Việc đánh giá bởi những người nói lưu loát vẫn cần thiết.

# Cập nhật tự động

Trình cập nhật bên ngoài tùy chọn hỗ trợ **Linux Flatpak** (`com.play0ad.zeroad`) và Python 3. Các cài đặt khác có thể sử dụng gói `.pyromod` theo cách thủ công. Trước tiên hãy cài đặt mod bằng [Cài đặt](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-vi).

## Kích hoạt tích hợp trình khởi chạy

Tải xuống `autoexplorer-updater.py` từ [bản phát hành mới nhất](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) và chạy:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Mục nhập 0 A.D. thông thường trên máy tính để bàn sẽ kiểm tra các bản phát hành ổn định trước khi bắt đầu trò chơi. Các lệnh `flatpak run` trực tiếp bỏ qua trình khởi chạy này. Không có dịch vụ hoặc tác vụ theo lịch trình nào được cài đặt.

## Kiểm tra và phục hồi

Trình cập nhật sẽ kiểm tra phiên bản trò chơi đã cài đặt, tổng kiểm tra bản phát hành, đường dẫn lưu trữ và siêu dữ liệu. Nó sao lưu mod cũ trước khi kích hoạt và khôi phục nó nếu kích hoạt không thành công. Nó trì hoãn các bản cập nhật trong khi phiên bản trò chơi đang chạy, kể cả khi trò chơi bắt đầu trong quá trình tải xuống. Khởi chạy ngoại tuyến sẽ giữ lại bản mod đã cài đặt và vẫn bắt đầu trò chơi.

Nó không cài đặt các bản phát hành trước, hạ cấp phiên bản, thay thế kiểm tra phát triển hoặc tự động cập nhật mã trình cập nhật máy chủ. HTTPS và quyền sở hữu kho lưu trữ cung cấp ranh giới tin cậy; tổng kiểm tra phát hiện các bản tải xuống bị hỏng.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Bản sao lưu: `~/.local/share/0ad-autoexplorer/backups/`.

## Nâng cấp trình cập nhật cũ hơn

Trình cập nhật v0.2.0 từ chối các gói chứa `l10n/` và giữ nguyên mod hiện tại. Tải xuống nội dung cập nhật hiện tại và chạy lại `--install-launcher`. Trình cập nhật cố tình không bao giờ thực thi mã máy chủ đã tải xuống để thay thế chính nó.

## Khôi phục trình khởi chạy gốc

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Thao tác này sẽ khôi phục mục nhập trên màn hình trước đó và không gỡ cài đặt bản mod. Xem [Khắc phục sự cố](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-vi) để biết lỗi cập nhật.
