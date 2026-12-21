<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/header.svg?v=090efcb9b53d" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/download.svg?v=5c1ef349d99a" width="180" alt="Tải xuống"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/guide.svg?v=b67230c45d53" width="180" alt="Đọc hướng dẫn"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/issues.svg?v=894748c14a95" width="180" alt="Báo cáo sự cố"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/vi/contribute.svg?v=e74deec964f3" width="180" alt="Đóng góp"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-vi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/vn.svg" width="34" height="26" alt="Tiếng Việt" title="Tiếng Việt"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Ngôn ngữ">🌐</a></p>

<!-- presentation:end -->

# Phát triển

Sử dụng Node.js 24 và Python 3. Ưu tiên Docker để kiểm tra cục bộ có thể lặp lại. Bản mod không có phụ thuộc thời gian chạy npm; công cụ phát hành được ghim phụ thuộc phát triển.

## Kiến trúc

| Đường dẫn | Trách nhiệm |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Khả năng hiển thị chỉ huy, lựa chọn kỵ binh và Tàu trinh sát đủ điều kiện cũng như các chú giải công cụ được bản địa hóa |
| `mod/simulation/components/zz_local_autoscout.js` | Định tuyến xác định, nhóm, hủy và truy vấn trạng thái GUI đáng tin cậy |
| `mod/l10n/` | Danh mục và mẫu gettext gốc |
| `updater/` | Trình cập nhật trình khởi chạy Flatpak bên ngoài tùy chọn |
| `tests/` | Kiểm tra đơn vị, đóng gói, cập nhật, bản địa hóa và Wiki; đầu dò động cơ dùng một lần |
| `docs/wiki/` | Các nguồn trang Wiki đã được đánh giá, bao gồm tất cả các phiên bản ngôn ngữ được hỗ trợ |

Tái sử dụng API chuyển động gốc. Kỵ binh sử dụng đội hình bản địa; tàu sử dụng đội hình null và chuyển động nhóm phân tán bản địa. Phân chia các lựa chọn hỗn hợp thành các nhóm trên bộ và hải quân độc lập. Sử dụng từng loại chuyển động của tàu và ít nhất một mét nước tại các mẫu đích đã biết; không bao giờ kiểm tra các mẫu bờ biển ẩn. Tính năng tìm đường gốc xác thực các tuyến đường thực tế. Giữ một bộ đếm thời gian cho người chơi được chia sẻ và duy trì trạng thái kỵ binh đã lưu.

 Giữ định tuyến xác định, tuần tự hóa trạng thái và giới hạn xử lý. Không kiểm tra địa hình ẩn, ra lệnh cho các đơn vị nước ngoài hoặc giới thiệu việc thực thi mã máy chủ đã tải xuống.

## Kiểm tra bắt buộc

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Các thay đổi mô phỏng cũng cần thử nghiệm 0 A.D. 0.28.0 thực tế khi có sẵn. `tests/naval-probe.js` điều hành ba Tàu Trinh sát thực tế trên `scenarios/treasure_islands`, kiểm tra các mục tiêu dưới nước, sự gắn kết, tiến trình thăm dò, tách khỏi kỵ binh, lệnh đánh cá không thay đổi và hủy bỏ một phần thủ công. Tải nó sau thành phần thời gian chạy trong mod thử nghiệm dùng một lần và sử dụng cấu hình XDG riêng biệt; không bao giờ cài đặt đầu dò vào mod sản xuất. Đầu dò dùng một lần không được phép vận chuyển. Chạy thăm dò bản địa hóa khi thay đổi tích hợp bản địa hóa gốc. Ghi lại những gì đã vượt qua và những gì không thể chạy.

## Mỗi lần thay đổi mã

Thêm các thử nghiệm tự động có ý nghĩa cho hành vi hoặc hợp đồng đã thay đổi, bao gồm phạm vi hồi quy cho các bản sửa lỗi. Cập nhật tài liệu hiện có bị ảnh hưởng và các trang Wiki tiếng Anh có liên quan trong cùng một thay đổi. Cập nhật các bản dịch của họ ở mọi ngôn ngữ được hỗ trợ. Yêu cầu này cũng áp dụng cho những thay đổi nội bộ: ghi lại các hợp đồng, ràng buộc hoặc thủ tục xác minh có liên quan. Đánh giá mã phải bao gồm các bài kiểm tra, tài liệu hiện có và cập nhật Wiki. Tệp kê khai ngôn ngữ Wiki phải khớp với danh mục trò chơi; các bài kiểm tra cũng kiểm tra các ví dụ kỹ thuật và điều hướng ngôn ngữ.

Kho lưu trữ chính lưu trữ các nguồn Wiki để xem xét. Sau khi các thay đổi ổn định đạt tới `master`, người bảo trì sẽ xuất bản các trang đó lên kho lưu trữ Git riêng của Wiki và xác minh các trang trực tiếp. Đừng coi các chỉnh sửa chỉ có nguồn là một ấn phẩm Wiki hoàn chỉnh. Quy trình xuất bản có trong [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Phát hành

`master` ổn định và `dev` được tích hợp. Ở lại chi nhánh hiện tại của bạn trừ khi thay đổi chi nhánh được cho phép. Sử dụng Conventional Commits. CI thành công trên `master` sử dụng bản phát hành để xác định phiên bản, cập nhật siêu dữ liệu và nhật ký thay đổi, tạo thẻ và xuất bản nội dung. Không làm xáo trộn các phiên bản hoặc thẻ phát hành theo cách thủ công. Cam kết chỉ có tài liệu không yêu cầu phát hành trò chơi.

Xem [hướng dẫn kho lưu trữ](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) và [hướng dẫn đóng góp](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Hợp đồng phục hồi và khám phá

`mod/simulation/components/zz_local_recovery.js` bao bọc các thông báo sức khỏe gốc và xác thực các lệnh cài đặt đã đồng bộ hóa. Người chơi AI không bị ảnh hưởng cho đến khi lệnh cài đặt của riêng họ cho phép khôi phục. Quá trình khôi phục sử dụng bộ đếm thời gian 500 mili giây được chia sẻ riêng biệt của người chơi trong khi tồn tại các đơn vị đang chờ xử lý hoặc đang khôi phục, với tối đa 32 ứng cử viên mới mỗi lượt. Những người chữa lành tương thích của riêng họ được sắp xếp theo ID thực thể để xác định mối quan hệ khoảng cách. Hàng đợi đơn hàng gốc đã lưu là bản sao sâu; quyền sở hữu, cái chết, đồn trú, hủy bỏ thủ công và khởi hành đội hình phải duy trì ranh giới kiểm soát. Các đơn vị được chữa lành hoàn toàn vẫn đủ điều kiện để hoàn tất quá trình phục hồi mặc dù cơ quan y tế bản địa báo cáo rằng chúng không thể chữa lành được.

`mod/gui/options/zz_local_autoexplorer_options.js` nối thêm một danh mục trước khi các tùy chọn gốc bị đóng băng. `mod/gui/session/zz_local_recovery.js` đồng bộ hóa các tùy chọn thông qua các lệnh mạng, thêm giao diện người dùng chế độ và trạng thái khôi phục cũng như dịch các tin nhắn hoàn chỉnh. Mã mô phỏng không bao giờ được đọc trực tiếp các tùy chọn cục bộ. Phát lại không gửi lệnh ưu tiên.

`mod/simulation/components/zz_local_scout_notifications.js` truy vấn danh tính lân cận nhưng kiểm tra khả năng hiển thị thực tế trước khi kiểm tra siêu dữ liệu thực thể. Các ô tài nguyên và giới hạn thông báo là trạng thái trình phát có thể tuần tự hóa. Khám phá mang tính thông tin và không thể điều khiển việc định tuyến trạng thái ẩn. `tests/recovery.test.cjs` bao gồm khôi phục, nối lại, ưu tiên thủ công, xác thực, tuần tự hóa, chế độ và quyền riêng tư khám phá. `tests/recovery-probe.js` kiểm tra sự rút lui của người chữa lành thực sự, sự chữa lành tự nhiên và việc khôi phục trật tự tự động trên `random/mainland` trong một hồ sơ biệt lập. Giữ các đầu dò ra khỏi kho lưu trữ phát hành.

## Đường vòng kho báu

`mod/simulation/components/zz_local_treasures.js` sử dụng lại bộ đếm thời gian trinh sát chung và bộ sưu tập kho báu bản địa. Truy vấn không gian trả về ID kho báu gần đó; khả năng hiển thị hiện tại phải đi trước tất cả các lần đọc thành phần đích. Khả năng tương thích của người thu thập bản địa, khả năng tiếp cận di chuyển, quyền sở hữu trung lập hoặc sở hữu và lãnh thổ đã biết sẽ hạn chế các ứng viên. ID thực thể phá vỡ mối quan hệ khoảng cách một cách xác định. Việc đặt trước cho mỗi nhóm ngăn chặn các nhiệm vụ trùng lặp mà không cần hợp nhất các đội đất và nước.

Trạng thái kho báu và thời hạn thử lại có giới hạn là các trường nhóm có thể tuần tự hóa đơn giản. Xếp hàng một điểm dừng gốc sau khi thu thập để ngăn chuỗi kho báu lân cận mặc định của trò chơi bỏ qua lựa chọn đã xác thực. Việc hủy bỏ không bao giờ được ngăn cản người thu thập được điều khiển thủ công, người nước ngoài, người đang chữa lành hoặc đang chạy trốn. Cài đặt GUI phù hợp là các lệnh được đồng bộ hóa và cài đặt cũ mà không bật bộ sưu tập cờ kho báu.

`tests/treasures.test.cjs` bao gồm lựa chọn, quyền riêng tư, khả năng tiếp cận, điều phối đội, đặt chỗ, gián đoạn, thử lại và trạng thái đã lưu. `tests/treasure-probe.js` chạy trên `scenarios/treasure_islands` ở chế độ biệt lập, kiểm tra hai kỵ binh và hai Tàu trinh sát, thu thập kim loại, hàng hóa nổi và xác tàu, xác minh phần thưởng bản địa và xác nhận việc tiếp tục khám phá. Không bao giờ gửi đầu dò.

## Mối nguy hiểm được quan sát và đánh giá tuyến đường

`mod/simulation/components/zz_local_scout_risk.js` bao bọc các thay đổi về sức khỏe bản địa mà không cần đọc các thực thể kẻ tấn công. Chỉ những nhà thám hiểm thuộc sở hữu đang hoạt động mới ghi lại vị trí thiệt hại của riêng họ. Bản ghi trình phát đơn giản sử dụng các ô 32 mét dành riêng cho miền, thời gian hết hạn mô phỏng, giới hạn 64 bản ghi và trục xuất xác định. Cài đặt được xác thực các lệnh đồng bộ; cài đặt cũ không có trường rủi ro sẽ nhận được các giá trị mặc định được ghi lại.

Bộ hẹn giờ khám phá được chia sẻ làm mới ảnh chụp nhanh về mối đe dọa có thể nhìn thấy mỗi giây một lần. Truy vấn không gian gốc bao phủ 192 mét xung quanh những người khám phá đang hoạt động; khả năng hiển thị thực tế phải đi trước tất cả các lần đọc thành phần của đối phương. Quyền sở hữu, sức khỏe của kẻ thù, các cuộc tấn công gây sát thương được hỗ trợ, khả năng tương thích tấn công gốc, phạm vi và dấu chân xác định tối đa 64 vòng tròn trên mỗi miền. Không truy vấn vị trí kẻ tấn công ẩn hoặc theo dõi kẻ thù bị sương mù. Ảnh chụp nhanh rủi ro và bộ nhớ phải tồn tại trong quá trình tuần tự hóa.

Các bài kiểm tra vòng tròn và đoạn thuần túy xác nhận hành lang thẳng được đề xuất của mọi thành viên trong nhóm. Được phép thoát ra bên ngoài khi đã ở trong vòng tròn; các điểm đến không an toàn vẫn bị loại trừ. Một đội tiếp xúc có thể chọn một điểm thoát trung gian đã được khám phá mà không yêu cầu biên giới. Các đội bị chặn giữ nguyên tính năng tự động hóa và thử lại một lần mỗi giây. Lựa chọn kho báu, thu thập hoạt động và tập hợp lại phải sử dụng các biện pháp kiểm tra tuyến đường giống nhau trong khi vẫn duy trì mức độ ưu tiên thủ công, chữa lành và trốn tránh bản địa. Khả năng tìm đường bản địa có thể vòng quanh các chướng ngại vật; đây là tính năng lọc điểm tham chiếu chứ không phải là một công cụ tìm đường thay thế.

`tests/risk.test.cjs` bao gồm các ranh giới hiển thị, quyền sở hữu, khả năng tương thích tấn công, dấu chân, giao cắt tuyến đường, thoát, chờ đợi, hết hạn, giới hạn trạng thái, tuần tự hóa và gián đoạn kho báu. `tests/risk-probe.js` chạy trên `random/mainland` ở cấu hình 0 A.D. 0,28.0 bị cô lập. Nó sử dụng hai kỵ binh và một tháp phòng thủ thực sự của kẻ thù, kiểm tra khả năng phát hiện bản địa, điểm đến hoặc chờ đợi của đội an toàn, làm hỏng bộ nhớ, hết hạn và hủy một phần thủ công. Không bao giờ gửi đầu dò.

## Hợp đồng lộ trình bổ sung

`mod/simulation/components/zz_local_scout_coordination.js` xây dựng các tùy chọn tuyến đường tạm thời trên mỗi miền từ các điểm đến và vị trí hiện tại ở biên giới hoạt động của các đội thuộc sở hữu khác. Chữa bệnh, trốn tránh, tập hợp lại, kho báu, bị chặn, không hợp lệ và các thành viên nước ngoài không được giữ yêu cầu biên giới trực tiếp. Việc đặt trước điểm đến chính xác được tính độc lập đối với đất và nước. Các đặt chỗ trùng lặp không được bị mất khi một đội thay đổi kế hoạch.

Bộ hẹn giờ khám phá được chia sẻ lấy mẫu các vị trí trinh sát thực tế mỗi giây một lần vào các ô 48 mét dành riêng cho nhóm. Trạng thái người chơi chứa tối đa 256 bản ghi chính sách đơn giản, thời hạn sử dụng và trục xuất xác định cũng như thời gian lấy mẫu tiếp theo. Giữ nguyên trạng thái đã lưu; cài đặt cũ không có trường phối hợp sử dụng các giá trị mặc định được ghi lại. Việc vô hiệu hóa sự phối hợp sẽ xóa phạm vi bảo hiểm và thời hạn lấy mẫu của nó.

Người lập kế hoạch biên giới chỉ áp dụng sự phối hợp sau khi kiểm tra được tầm nhìn, địa hình, quyền sở hữu, đường đi bị chặn và kiểm tra rủi ro. Áp lực mục tiêu trực tiếp và lộ trình mạnh hơn áp lực đưa tin gần đây. Các hành lang thẳng được so sánh sau khi cắt bớt 32 mét đầu tiên. Các ưu tiên không bao giờ khiến ứng cử viên an toàn duy nhất không đủ điều kiện. Phối hợp thoát hiểm bằng đường vòng. Chỉ tính toán lại các tùy chọn cho các điểm đến mới mà không cần thêm bộ tính giờ hoặc ghi đè chuyển động đang hoạt động.

`tests/coordination.test.cjs` bao gồm việc phân tách, vượt qua hành lang, quyền sở hữu, cách ly miền, phạm vi được quan sát, hết hạn, tuần tự hóa, trạng thái giới hạn, xác nhận quyền sở hữu bị tạm dừng, hủy thủ công, các lựa chọn thay thế hạn chế và cài đặt bị tắt. `tests/coordination-probe.js` chạy trên `scenarios/treasure_islands` ở cấu hình 0 A.D. 0,28.0 bị cô lập. Nó bắt đầu hai đội quân trên bộ và hai đội hải quân, kiểm tra trạng thái nhóm riêng biệt, các khu vực đích riêng biệt, tiến trình thăm dò, phạm vi bảo hiểm và giải quyết yêu cầu thủ công. Không bao giờ gửi đầu dò.

<!-- documentation-tooling:start -->

## Tài liệu thiết kế

Hình ảnh tài liệu và READMEs đã dịch được tạo từ tệp kê khai ngôn ngữ, bản sao đã bản địa hóa và nội dung Wiki. Chạy trình tạo tài liệu sau khi chỉnh sửa các nguồn này; xác nhận từ chối đầu ra cũ. Xem lại mọi ngôn ngữ khi thay đổi văn bản thẻ hoặc điều hướng.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
