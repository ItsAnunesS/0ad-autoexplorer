<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/header.svg?v=090efcb9b53d" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/download.svg?v=5c1ef349d99a" width="180" alt="Tải xuống"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/guide.svg?v=b67230c45d53" width="180" alt="Đọc hướng dẫn"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/issues.svg?v=894748c14a95" width="180" alt="Báo cáo sự cố"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/contribute.svg?v=e74deec964f3" width="180" alt="Đóng góp"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/vn.svg" width="34" height="26" alt="Tiếng Việt" title="Tiếng Việt"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Ngôn ngữ">🌐</a></p>

<!-- presentation:end -->

# Khắc phục sự cố

## Thiếu nút TỰ

Kiểm tra xem Auto Explorer có được bật sau trò chơi cơ bản hay không, khởi động lại và chọn kỵ binh thuộc sở hữu hoặc Tàu trinh sát. Các tàu khác, thương nhân gắn kết và các đơn vị bộ binh không phải kỵ binh đều bị loại trừ. Các lựa chọn hỗn hợp hiển thị lệnh khi có trinh sát đủ điều kiện. Huy hiệu có thể được dịch sang ngôn ngữ trò chơi của bạn.

## Mod không tương thích hoặc bị thiếu

Sử dụng 0 A.D. 0.28.0. Kích hoạt trò chơi cơ bản và Auto Explorer cùng nhau. Để cài đặt thủ công, hãy xác nhận `local-autoscout/mod.json` tồn tại ngay trong thư mục mod người dùng của bạn. Tải xuống bản phát hành phù hợp thay vì thay đổi siêu dữ liệu phụ thuộc của nó.

## Scout tạm dừng hoặc dừng

Một đội có thể chờ tập hợp lại, một thành viên bị chặn hoặc một tuyến đường. Lệnh thủ công sẽ hủy hoạt động khám phá đối với người nhận. Việc khám phá đầy đủ hoặc thiếu các điểm đến có thể tiếp cận có thể ngăn chặn nó. Kỵ binh không thể vượt qua nước. Tàu trinh sát yêu cầu vùng nước đủ sâu với rìa đã được khám phá gần mục tiêu và không thể băng qua đất liền giữa các biển hoặc hồ bị ngắt kết nối. Một đội hải quân cũng có thể chờ đợi một thành viên chậm hơn. Xem [Cách sử dụng](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-vi) để biết hành vi dự kiến.

Nếu việc thăm dò liên tục dừng lại mặc dù có thể tiếp cận được vùng đất chưa được khám phá và không có lệnh thủ công, hãy báo cáo bản đồ, trò chơi và phiên bản mod, các đơn vị đã chọn, các bước tái tạo và nhật ký có liên quan. Đừng cho rằng mọi điểm dừng đều có cùng một nguyên nhân.

## Trình cập nhật bỏ qua một bản phát hành

Đóng trò chơi sau khi lưu, sau đó chạy `--check` hoặc `--update`. Kiểm tra kết nối và khả năng tương thích trò chơi. Trình cập nhật máy chủ v0.2.0 cần cài đặt lại thủ công trước khi có thể chấp nhận danh mục dịch. Cập nhật thất bại giữ nguyên mod đã cài đặt. Xem [Cập nhật tự động](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-vi).

## Vấn đề về vị trí chuột hoặc đồ họa

Bản mod này không định cấu hình tỷ lệ hiển thị, chế độ cửa sổ, trình điều khiển hoặc lựa chọn GPU. Những vấn đề này yêu cầu chẩn đoán trò chơi và máy tính để bàn riêng biệt. Báo cáo nền tảng, phiên bản trò chơi, chế độ hiển thị, độ phân giải, tỷ lệ của bạn và liệu sự cố có xảy ra khi Auto Explorer bị tắt hay không. Không thay thế cài đặt đồ họa làm lối tắt khắc phục sự cố của mod.

## Nhật ký và hỗ trợ

Trên cấu hình Linux Flatpak tiêu chuẩn, nhật ký thường nằm dưới `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Đường dẫn tùy chỉnh có thể khác nhau. Xem lại nhật ký trước khi chia sẻ và xóa dữ liệu cá nhân. Sử dụng [mẫu vấn đề](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) để có các báo cáo có thể tái tạo.

## Đơn vị bị thương không rút lui hoặc tiếp tục

Kiểm tra các tùy chọn của AutoExplorer, ngưỡng sức khỏe và liệu người chữa bệnh của chính mình có thể chữa lành vết thương cho đơn vị đó hay không. Lệnh thủ công ngăn chặn việc rút lui trong mười giây. Quá trình phục hồi không bắt đầu nếu không có người chữa lành tương thích. Nó sử dụng tính năng chạy và tìm đường tự nhiên, vì vậy một người chữa bệnh không thể liên lạc được hoặc bận rộn có thể trì hoãn việc chữa lành. Nếu tất cả những người chữa lành biến mất trong quá trình phục hồi, đơn vị sẽ đợi; ra lệnh kiểm soát ngay lập tức. Công việc đã lưu chỉ tiếp tục sau ngưỡng khôi phục đã định cấu hình. Vô hiệu hóa khôi phục sẽ tiếp tục các tác vụ đã lưu.

## Quá nhiều thông báo hoặc lộ trình khám phá bất ngờ

Tắt thông báo khám phá hoặc chọn chế độ mặc định khác trong tùy chọn AutoExplorer. Lệnh chế độ thay đổi một đội đang hoạt động cùng nhau; chú giải công cụ của nó hiển thị các tùy chọn hiện tại. Định tuyến đường dài ưu tiên các biên giới được biết đến xa hơn và không thể vượt qua các địa hình bị cấm hoặc tiết lộ thông tin ẩn.

## Rương hoặc xác tàu không được thu thập

Bật tính năng thu thập kho báu tự động trong tùy chọn AutoExplorer và kích hoạt khám phá. Chỉ những kho báu bản địa thực sự mới đủ điều kiện; không thể thu thập một con tàu đắm trang trí hoặc mỏ tài nguyên thông thường theo cách này. Mục tiêu hiện phải hiển thị, trung lập hoặc thuộc sở hữu, trong bán kính tìm kiếm, bên ngoài lãnh thổ của kẻ thù và có thể tiếp cận được bởi lớp di chuyển bản địa của nhà thám hiểm đó. Một chiếc rương trên mặt nước cần một bộ sưu tập hải quân có thể tiếp cận được; kỵ binh không thể vượt biển.

Đơn vị đang hồi phục sức khỏe hoặc trốn tránh nguy hiểm sẽ không được thu thập. Một đội khác có thể đã dự trữ mục tiêu. Đường dẫn bị dừng hết thời gian chờ và đợi 60 giây trước khi thử lại. Người chơi cạnh tranh có thể thu thập cùng một kho báu trước; Việc xử lý phần thưởng gốc sẽ ngăn chặn phần thưởng trùng lặp.

## Những người thám hiểm đang chờ một con đường an toàn hơn

Kiểm tra kẻ thù có vũ trang có thể nhìn thấy gần đó hoặc thiệt hại của nhà thám hiểm gần đây. Đội vẫn được kích hoạt trong khi chờ đợi và thử lại sau khi mối đe dọa di chuyển, bị ẩn hoặc khu vực được ghi nhớ hết hạn. Một chiếc rương có thể tiếp cận được nhưng bị từ chối vì lộ trình của nó vượt qua nguy hiểm. Các lệnh thủ công gốc luôn nắm quyền kiểm soát ngay lập tức.

Các tùy chọn của AutoExplorer sẽ vô hiệu hóa bộ nhớ sát thương và khả năng tránh kẻ thù một cách độc lập. Bộ nhớ mặc định là 120 giây và 48 mét; kẻ thù có thể nhìn thấy được có khoảng cách 24 mét ngoài phạm vi vũ khí cộng với khoảng trống dấu chân. Hạ thấp các giá trị này cho các lối đi hẹp nếu muốn. Vô hiệu hóa bộ nhớ sẽ xóa hồ sơ của nó. Việc phục hồi cho người chữa bệnh được ưu tiên và không bị định tuyến lại bởi các biện pháp bảo vệ thăm dò này.

## Các đội vẫn chung một tuyến đường hoặc khu vực

Tạo các kích hoạt khám phá riêng biệt; các đơn vị được kích hoạt cùng nhau thuộc cùng một đội trên mỗi miền chuyển động. Các đội đất và nước phối hợp riêng biệt. Tăng bộ nhớ phân tách hoặc vùng phủ mong muốn trong các tùy chọn AutoExplorer nếu bạn muốn phân tách vùng mạnh hơn.

Đối tượng này ưu tiên các điểm đến và hành lang bổ sung mà không dành riêng lãnh thổ. Những lối đi hẹp, biên giới an toàn hạn chế, khả năng tìm đường bản địa và lối thoát an toàn vẫn có thể chồng chéo lên nhau. Một đội di chuyển áp dụng các tùy chọn cập nhật ở lựa chọn điểm đến tiếp theo. Các đội bị tạm dừng đưa ra các xác nhận quyền sở hữu trực tiếp, trong khi các vị trí đã được quan sát vẫn còn trong bộ nhớ phủ sóng cho đến khi hết hạn. Việc tắt các tuyến bổ sung sẽ xóa bộ nhớ đó và khôi phục các tùy chọn định tuyến trước đó.
