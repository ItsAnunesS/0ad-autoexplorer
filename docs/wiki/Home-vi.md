<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/hero.svg?v=3e59e932bea0" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/download.svg?v=5c1ef349d99a" width="180" alt="Tải xuống"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/guide.svg?v=b67230c45d53" width="180" alt="Đọc hướng dẫn"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/issues.svg?v=894748c14a95" width="180" alt="Báo cáo sự cố"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/contribute.svg?v=e74deec964f3" width="180" alt="Đóng góp"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/vn.svg" width="34" height="26" alt="Tiếng Việt" title="Tiếng Việt"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Ngôn ngữ">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/scout.svg?v=b00d6b84873e" width="270" alt="Một trinh sát"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/squad.svg?v=f32de33503f7" width="270" alt="Cùng nhau di chuyển"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/control.svg?v=5eb14ebdc5f0" width="270" alt="Bạn luôn nắm quyền kiểm soát"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer bổ sung khả năng khám phá tự động cho kỵ binh và Tàu trinh sát thuộc sở hữu trong **0 A.D. 0.28.0**. Gửi một trinh sát hoặc chọn một số để cùng nhau khám phá. Mod cộng đồng độc lập này được cấp phép theo MIT.

## Bắt đầu tại đây

| Tài liệu | Mục đích của |
| --- | --- |
| [Cài đặt](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-vi) | cài đặt mod và kích hoạt các phụ thuộc của nó. |
| [Cách sử dụng](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-vi) | khám phá một mình, sử dụng các đội và tiếp tục điều khiển thủ công. |
| [Cập nhật tự động](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-vi) | tích hợp trình khởi chạy Linux Flatpak tùy chọn. |
| [Khắc phục sự cố](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-vi) | lệnh bị thiếu, mod không tương thích và quá trình khám phá bị gián đoạn. |
| [Bản địa hóa](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-vi) | bản dịch trò chơi và các trang Wiki đã dịch. |
| [Phát triển](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi) | kiến trúc, thử nghiệm, đóng góp và phát hành. |

## Hành vi được hỗ trợ

Chỉ kỵ binh và tàu sở hữu cả hai lớp `Ship` và `ScoutShip` mới có thể khám phá. Không bao gồm thương nhân gắn kết, tàu đánh cá, tàu buôn, tàu chiến khác và đơn vị nước ngoài. Các lựa chọn hỗn hợp tạo ra các đội hải quân và lục quân riêng biệt và để lại các đơn vị không đủ điều kiện thực hiện các nhiệm vụ hiện có của họ. Các lệnh thủ công chỉ hủy việc khám phá đối với người nhận.

Các đội trên bộ sử dụng đội hình cột kín của trò chơi. Các đội hải quân chia sẻ các điểm đến thông qua việc di chuyển của tàu bản địa và chờ đợi hoặc tập hợp lại để ở cùng nhau. Các trinh sát đi theo ranh giới địa hình đã được khám phá mà không tiết lộ thông tin ẩn giấu. Các tàu nhắm mục tiêu vào vùng nước sâu ít nhất một mét với rìa bờ biển đã được khám phá, bao gồm cả biển, sông và hồ có thể tiếp cận được. Tính năng tìm đường gốc xử lý các tuyến đường và vật cản; các điểm đến bị chặn được thử lại. Quân đội và dân làng có thể chữa lành thuộc sở hữu của họ có thể tự động rút lui đến người chữa lành tương thích gần nhất với 30% máu và tiếp tục nhiệm vụ trước đó của họ ở mức 85%. Cả giới hạn và tính năng đều có thể cấu hình được. Nhà thám hiểm tạm dừng khám phá trong quá trình phục hồi, sau đó gia nhập lại đội của họ. Ba chế độ định tuyến, trạng thái lựa chọn và thông báo khám phá hiển thị giúp quản lý hoạt động trinh sát. Nhiều người chơi vẫn chưa được xác thực và yêu cầu các mod phù hợp.

Bộ sưu tập kho báu tự động được kích hoạt cho những người khám phá đang hoạt động. Một thành viên trong đội thu thập các rương, hàng hóa và kho báu từ vụ đắm tàu ​​​​có thể nhìn thấy gần đó mà phong trào bản địa có thể tiếp cận, sau đó tham gia khám phá lại. Tắt bộ sưu tập trong tùy chọn AutoExplorer. Xác tàu trang trí và các mỏ tài nguyên thông thường không phải là kho báu.

Bộ nhớ thiệt hại và đánh giá rủi ro rõ ràng của kẻ thù giúp các nhà thám hiểm tránh được các khu vực nguy hiểm và đường vòng kho báu. Cả hai đều có thể cấu hình trong tùy chọn AutoExplorer. Nếu không có điểm đến an toàn nào được biết đến, nhóm sẽ đợi và thử lại thay vì kết thúc quá trình khám phá.

Các tuyến đường bổ sung giúp các đội riêng biệt bao phủ các khu vực khác nhau. Các đội trên bộ và dưới nước phối hợp độc lập bằng cách sử dụng các điểm đến hiện tại, hành lang tuyến đường và hoạt động di chuyển được quan sát gần đây. Phối hợp được bật theo mặc định, với bộ nhớ phân tách và vùng phủ sóng có thể định cấu hình; những lối đi hẹp và biên giới an toàn hạn chế vẫn có thể được chia sẻ.

## Ngôn ngữ tài liệu

Tiếng Anh là tài liệu mặc định và chuẩn. Bộ chọn ngôn ngữ cung cấp bảy chủ đề tài liệu giống nhau bằng tiếng Anh Mỹ và tất cả 27 ngôn ngữ dịch được bản mod hỗ trợ, bao gồm cả tiếng Anh Anh. Các phiên bản Wiki sử dụng danh sách ngôn ngữ trong `docs/wiki-locales.json`, được kiểm tra dựa trên danh mục mod thực tế. Các trang không tự động chuyển đổi dựa trên GitHub hoặc ngôn ngữ trò chơi của bạn.

Các ấn bản dịch mới được sản xuất bằng tính năng dịch tự động và cần được những người nói thông thạo đánh giá. Việc kiểm tra vùng phủ sóng và điều hướng không chứng minh được độ chính xác về mặt ngôn ngữ.

[Phát hành](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Mã nguồn](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Báo cáo sự cố](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
