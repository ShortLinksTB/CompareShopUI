import { Link } from 'react-router-dom';

const sections = [
  { id: 'service', title: '1. SoGia là gì', content: <p>SoGia cung cấp công cụ tham khảo để tìm kiếm, so sánh thông tin sản phẩm, giá và nhà bán hàng, cùng nội dung hướng dẫn mua sắm. SoGia không checkout, không bán hàng, không nhận đơn hoặc thanh toán; khi chọn “Xem ngay”, bạn rời SoGia và giao dịch (nếu có) diễn ra giữa bạn và nhà bán hàng trên website của họ.</p> },
  { id: 'prices', title: '2. Giá, sản phẩm và nhà bán hàng', content: <><p>Thông tin giá, tình trạng hàng, mô tả và hình ảnh có thể do nhà bán hàng/nguồn dữ liệu cung cấp và có thể chậm, thiếu hoặc thay đổi. Hãy xác nhận giá cuối, tồn kho, phí giao hàng, bảo hành, điều kiện và thông tin người bán trên trang nhà bán hàng trước khi mua. SoGia không phải bên quyết định giá, nhận tiền, giao hàng, bảo hành hoặc hoàn tiền trong giao dịch giữa bạn và nhà bán hàng.</p><p>Liên kết mua hàng trên SoGia đi qua mạng tiếp thị liên kết (hiện là AccessTrade, có thể là mạng khác trong tương lai). SoGia có thể nhận hoa hồng khi bạn mua qua liên kết; điều này không làm tăng giá bạn trả. Hiện hoa hồng từ mạng tiếp thị liên kết là nguồn thu duy nhất của SoGia; SoGia không nhận tài trợ, không có vị trí hiển thị trả phí và không có quảng cáo nào khác. Nếu có thay đổi, chúng tôi sẽ cập nhật và nêu rõ. Việc có liên kết tiếp thị không tự chứng minh sản phẩm là tốt nhất hoặc phù hợp với bạn.</p></> },
  { id: 'account', title: '3. Tài khoản và chức năng', content: <p>Bạn chịu trách nhiệm cung cấp email do mình kiểm soát, bảo vệ thông tin đăng nhập và báo cho chúng tôi nếu nghi ngờ tài khoản bị sử dụng trái phép. Không chia sẻ mật khẩu hoặc mã xác minh. Wishlist là chức năng tài khoản. SoGia hiện chưa cung cấp tính năng cảnh báo giá hoặc thông báo giá tự động; nếu bổ sung, chúng tôi sẽ cập nhật Điều khoản.</p> },
  { id: 'use', title: '4. Sử dụng hợp lệ', content: <p>Bạn không được sử dụng SoGia để vi phạm pháp luật, xâm phạm quyền của người khác, gây quá tải hoặc can thiệp vào hoạt động/bảo mật của hệ thống, gửi dữ liệu độc hại, mạo danh hoặc khai thác thông tin của người khác trái phép. Việc tự động thu thập dữ liệu từ SoGia cần được cho phép bằng văn bản của bên vận hành và không làm ảnh hưởng người dùng/hệ thống.</p> },
  { id: 'content', title: '5. Nội dung và quyền sở hữu', content: <><p>Nội dung do SoGia biên tập và các quyền tương ứng được bảo lưu theo pháp luật, trừ khi có ghi khác. Tên, nhãn hiệu, ảnh và nội dung của nhà bán hàng thuộc quyền của chủ thể tương ứng. Không được sao chép hoặc khai thác thương mại vượt quá quyền mà chủ sở hữu cho phép.</p><p>Theo xác nhận của owner, người dùng không đăng nội dung/đánh giá công khai. Nếu tính năng này được bật sau này, Điều khoản sẽ được cập nhật về quyền đăng, trách nhiệm, bản quyền, kiểm duyệt và yêu cầu gỡ trước khi mở tính năng.</p></> },
  { id: 'external', title: '6. Liên kết bên ngoài, tạm ngừng và liên hệ', content: <><p>Liên kết ngoài chịu điều khoản và chính sách của website nhận liên kết. SoGia có thể sửa, tạm dừng hoặc gỡ nội dung/liên kết để xử lý lỗi, bảo mật, yêu cầu có căn cứ hoặc rủi ro cho người dùng; yêu cầu khiếu nại/gỡ nội dung gửi theo <Link to="/khieu-nai">Quy trình khiếu nại và yêu cầu gỡ nội dung</Link>.</p><p>Liên hệ về Điều khoản: <a href="mailto:baothai0225@gmail.com">baothai0225@gmail.com</a> hoặc form tại <Link to="/khieu-nai">/khieu-nai</Link>. Không điều khoản nào nhằm loại trừ quyền bắt buộc của người tiêu dùng hoặc miễn trừ trách nhiệm mà pháp luật không cho phép loại trừ.</p></> },
  { id: 'updates', title: '7. Cập nhật và giải quyết vấn đề', content: <p>Chúng tôi sẽ đăng bản Điều khoản mới trên website kèm ngày cập nhật; nếu thay đổi quan trọng ảnh hưởng người dùng có tài khoản, chúng tôi sẽ gửi thông báo qua email tài khoản. Nếu có tranh chấp, vui lòng liên hệ trước để chúng tôi ghi nhận và phản hồi; quyền yêu cầu cơ quan có thẩm quyền giải quyết theo pháp luật vẫn được giữ nguyên.</p> },
];

export function TermsPage() {
  return <div className="terms-page">
    <div className="terms-crumb"><Link to="/">Trang chủ</Link><span aria-hidden="true">›</span><span>Điều khoản sử dụng</span></div>
    <span className="terms-eyebrow">Thông tin pháp lý</span>
    <h1>Điều khoản sử dụng</h1>
    <p className="terms-lead">Có hiệu lực từ ngày đăng · Phiên bản 1.0 · Cập nhật lần cuối: 02-12-2026</p>
    <div className="terms-layout">
      <aside className="terms-toc"><h2>Mục lục</h2><nav aria-label="Mục lục">{sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav></aside>
      <article className="terms-content">{sections.map(section => <section className="terms-card" id={section.id} key={section.id}><h2>{section.title}</h2>{section.content}</section>)}
        <section className="terms-related" aria-label="Chính sách liên quan"><h2>Chính sách liên quan</h2><nav><Link to="/chinh-sach-bao-mat">Quyền riêng tư</Link><Link to="/chinh-sach-cookie">Chính sách cookie</Link><Link to="/khieu-nai">Khiếu nại và gỡ nội dung</Link><Link to="/lien-he">Liên hệ</Link></nav></section>
      </article>
    </div>
  </div>;
}
