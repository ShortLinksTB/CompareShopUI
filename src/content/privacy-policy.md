## Tổng quan và đơn vị vận hành

Chính sách mô tả cách SoGia xử lý thông tin khi bạn truy cập website, tạo tài khoản, lưu sản phẩm yêu thích, đọc bài viết hoặc liên hệ. SoGia là website so sánh giá và chuyển bạn tới website nhà bán hàng qua liên kết tiếp thị; SoGia hiện không nhận đơn hàng hoặc thanh toán.

Đơn vị vận hành: **Tạ Thái Bảo**. Liên hệ quyền riêng tư: [baothai0225@gmail.com](mailto:baothai0225@gmail.com). Địa chỉ nhà, số điện thoại, giấy tờ tùy thân và mã số thuế không được công khai. Vai trò pháp lý của bên vận hành và nhà cung cấp cần được luật sư xác nhận trước khi công bố lâu dài.

SoGia hiện chưa cung cấp tính năng cảnh báo giá hoặc thông báo giá tự động, cũng không lưu mức giá mục tiêu. Nếu bổ sung, chúng tôi sẽ cập nhật chính sách trước khi tính năng hoạt động. Khi mở liên kết nhà bán hàng hoặc đối tác, chính sách của bên đó áp dụng cho hoạt động xử lý trên website của họ.

## Thông tin được xử lý

- **Tài khoản:** email, tên hiển thị nếu bạn cung cấp và dữ liệu xác thực để duy trì tài khoản, đăng nhập, xác minh email và khôi phục mật khẩu.
- **Bảo mật đăng nhập:** IP và User-Agent ở một số sự kiện; cookie phiên refresh để vận hành và bảo vệ tài khoản.
- **Sản phẩm đã lưu:** danh sách yêu thích gắn với tài khoản.
- **Lượt nhấp liên kết:** thời điểm nhấp và digest/băm IP phục vụ click tracking; IP cũng có thể được đọc để giới hạn tốc độ. Không xem digest IP là dữ liệu ẩn danh khi chưa có đánh giá kỹ thuật phù hợp.
- **Dữ liệu trên thiết bị:** mã quốc gia trong localStorage, dấu lượt xem bài viết trong sessionStorage và cookie refresh khi đăng nhập. Xem thêm [Chính sách cookie](/chinh-sach-cookie).
- **Hỗ trợ, khiếu nại:** nội dung bạn tự gửi, chẳng hạn email, URL và mô tả vấn đề. SoGia hiện không nhận đơn hàng hoặc thanh toán.

> Vui lòng không gửi giấy tờ tùy thân, mật khẩu hay thông tin thẻ thanh toán qua form khiếu nại hoặc email. Chỉ gửi URL và mô tả vấn đề. SoGia hiện không có kênh riêng để tiếp nhận tài liệu cá nhân.

## Mục đích và lựa chọn

Thông tin được sử dụng để cung cấp tài khoản và wishlist; xác thực, ngăn lạm dụng và bảo vệ tài khoản; ghi nhận redirect/click affiliate; vận hành, sửa lỗi và bảo mật dịch vụ; trả lời yêu cầu dữ liệu, phản ánh, khiếu nại; và thực hiện nghĩa vụ pháp luật khi có căn cứ hợp lệ.

Căn cứ xử lý cho từng mục đích, thời hạn, bên nhận và cơ chế đồng ý/rút đồng ý cần được xác định, đối chiếu trước khi công bố lâu dài. Việc tạo tài khoản không đồng nghĩa đồng ý cho mục đích không cần thiết. Không dùng dữ liệu tài khoản cho quảng cáo email nếu chưa có lựa chọn riêng và cơ chế từ chối phù hợp.

## Bên nhận và nhà cung cấp

Thông tin có thể được chia sẻ trong phạm vi cần thiết với nhà cung cấp hosting, cơ sở dữ liệu, lưu trữ tệp, email, giám sát/bảo mật; dịch vụ chống lạm dụng nếu được bật; mạng tiếp thị liên kết và nhà bán hàng khi bạn mở liên kết; và cơ quan có thẩm quyền khi có yêu cầu hợp pháp.

Đã quan sát request Cloudflare Insights/RUM và Google Fonts trên trang công khai. Mã nguồn có tích hợp AccessTrade, Turnstile có điều kiện và cấu hình OTLP; đây không phải danh sách đầy đủ vendor hoặc bằng chứng dữ liệu thực tế được gửi. Nhà cung cấp email, danh sách vendor/subprocessor, dữ liệu nhận và vùng xử lý chưa được xác minh đầy đủ. Máy chủ cá nhân được owner cho biết đặt tại Việt Nam; vị trí database, object storage, email, logs, CDN và backup chưa được xác minh. Không khẳng định toàn bộ dữ liệu chỉ được xử lý tại Việt Nam.

## Thời hạn lưu

Chỉ lưu thông tin trong thời gian cần thiết cho mục đích đã nêu. Các mốc dưới đây chưa được xác minh đầy đủ trên hệ thống và không phải cam kết về thời hạn xóa thực tế:

- Tài khoản và dữ liệu liên kết: mục tiêu xử lý yêu cầu xóa trong 15 ngày làm việc kể từ khi đóng tài khoản/yêu cầu hợp lệ; khả năng xóa end-to-end và backup chưa xác minh.
- Wishlist: dữ liệu gắn tài khoản thuộc mục tiêu trên; thời hạn lưu khi tài khoản còn hoạt động chưa xác định.
- AuthEvent, click timestamp/IP digest và logs: retention chưa xác định đầy đủ. Cleanup 30 ngày của SyncJobLogEntries không áp dụng cho mọi log.
- Yêu cầu hỗ trợ/khiếu nại: chưa xác minh cơ chế xóa hoặc retention; mốc 24 tháng là đề xuất, chưa được hệ thống thực hiện.
- Cookie refresh được đặt 30 ngày; một số token hết hạn sớm hơn. Cần kiểm chứng cấu hình thực tế. Chưa xác nhận hệ thống backup đang chạy, chu kỳ lưu hoặc thời gian xóa.

Việc có job xóa một số bản ghi tạm không có nghĩa mọi dữ liệu tài khoản và log được xóa cùng thời hạn.

## Quyền và cách gửi yêu cầu

Tùy điều kiện và giới hạn pháp luật, bạn có thể yêu cầu biết về việc xử lý; đồng ý hoặc rút đồng ý; xem, chỉnh sửa, cung cấp, xóa hoặc hạn chế xử lý; phản đối; khiếu nại hoặc yêu cầu biện pháp bảo vệ dữ liệu cá nhân. Gửi yêu cầu tới [baothai0225@gmail.com](mailto:baothai0225@gmail.com), nêu email tài khoản và loại yêu cầu. Không gửi mật khẩu. Có thể cần xác minh hợp lý để tránh tiết lộ dữ liệu cho người khác; chúng tôi sẽ nêu lý do nếu không thể thực hiện toàn bộ yêu cầu.

Code hiện chưa cho thấy endpoint tự phục vụ đóng/xóa tài khoản hoặc xuất dữ liệu. Mục tiêu owner đặt ra là xử lý yêu cầu xóa hợp lệ trong khoảng 15 ngày làm việc, nhưng khả năng thực hiện trên dữ liệu chính và backup chưa được xác minh. Yêu cầu về giao dịch mua hàng cần gửi cho nhà bán hàng; SoGia không có thông tin đơn hàng nếu không nhận đơn.

## Trẻ em, bảo mật và thay đổi

Owner chưa xác nhận liệu SoGia có chủ đích phục vụ trẻ em hoặc có người dùng trẻ em. Chưa thấy kiểm tra tuổi, ngày sinh hoặc cơ chế người đại diện trong luồng đăng ký đã rà. Đối tượng/độ tuổi người dùng, quy trình tiếp nhận yêu cầu của người đại diện và xử lý ngừng/xóa cần được xác nhận trước khi công bố lâu dài.

Chúng tôi áp dụng biện pháp kỹ thuật và tổ chức phù hợp với dữ liệu, đồng thời giới hạn quyền truy cập theo nhiệm vụ. Không hệ thống nào được cam kết an toàn tuyệt đối. Khi có thay đổi đáng kể về dữ liệu, mục đích, nhà cung cấp hoặc nơi xử lý, chính sách và thông báo sẽ được cập nhật trước khi thay đổi có hiệu lực.

> Bản nội dung tham khảo nội bộ, không phải tư vấn pháp lý. Các thông tin vendor/vùng xử lý, căn cứ từng mục đích, retention/xóa, backup và xử lý dữ liệu trẻ em còn cần xác minh. Cần luật sư xem trước khi sử dụng lâu dài.
