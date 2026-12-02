import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, CONTACT_OPERATOR, CONTACT_RESPONSE_TARGET, CONTACT_SUPPORT_HOURS } from './contactDetails';

export function ContactPage() {
  return <article className="contact-page">
    <nav className="contact-breadcrumbs" aria-label="Đường dẫn">
      <Link to="/">Trang chủ</Link><span aria-hidden="true">›</span><span aria-current="page">Liên hệ</span>
    </nav>
    <header className="contact-heading">
      <span className="contact-eyebrow">Hỗ trợ</span>
      <h1>Liên hệ với SoGia</h1>
      <p>Bạn cần hỗ trợ về nội dung hoặc trải nghiệm trên SoGia? Chọn kênh liên hệ phù hợp dưới đây. Chúng tôi không tiếp nhận qua biểu mẫu trên trang này.</p>
    </header>
    <div className="contact-layout">
      <aside className="contact-toc">
        <h2>Thông tin</h2>
        <nav aria-label="Mục lục trang Liên hệ">
          <a href="#kenh-lien-he">Kênh liên hệ</a>
          <a href="#thoi-gian-phan-hoi">Thời gian phản hồi</a>
          <a href="#lien-ket-huu-ich">Liên kết hữu ích</a>
        </nav>
      </aside>
      <div className="contact-content">
        <section className="contact-card" id="kenh-lien-he">
          <h2>Kênh liên hệ</h2>
          <p>Liên hệ đơn vị vận hành SoGia qua email để được hỗ trợ.</p>
          <dl className="contact-grid">
            <div><dt>Đơn vị vận hành</dt><dd>{CONTACT_OPERATOR}</dd></div>
            <div><dt>Email liên hệ</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div>
            <div><dt>Kênh hỗ trợ</dt><dd>Email</dd></div>
            <div><dt>Thời gian tiếp nhận</dt><dd>{CONTACT_SUPPORT_HOURS}</dd></div>
          </dl>
          <p className="contact-note">Vui lòng gửi yêu cầu tới <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Trang này không có biểu mẫu liên hệ riêng.</p>
        </section>
        <section className="contact-card" id="thoi-gian-phan-hoi">
          <h2>Thời gian phản hồi</h2>
          <p>{CONTACT_RESPONSE_TARGET} Đây là thời gian xác nhận tiếp nhận, không phải cam kết giải quyết yêu cầu trong thời hạn này.</p>
        </section>
        <section className="contact-card" id="lien-ket-huu-ich">
          <h2>Liên kết hữu ích</h2>
          <p><Link to="/khieu-nai">Gửi khiếu nại</Link><Link to="/chinh-sach-bao-mat">Quyền riêng tư</Link></p>
        </section>
      </div>
    </div>
    <section className="contact-state-reference" aria-label="Trạng thái tham khảo cho nội dung tĩnh">
      <h2>Trạng thái tham khảo</h2>
      <div>
        <p><strong>Không có nội dung</strong>Nếu một mục chưa có thông tin, hiển thị thông báo rõ ràng thay vì để trống.</p>
        <p><strong>Đang tải</strong>Nội dung trang này là tĩnh nên không có trạng thái tải.</p>
        <p><strong>Lỗi</strong>Nếu không thể mở trang, hiển thị thông báo và đường dẫn quay lại trang chủ.</p>
        <p><strong>Focus</strong><a href="#kenh-lien-he">Liên kết mẫu khi được focus</a></p>
        <p><strong>Gửi yêu cầu</strong>Không áp dụng — trang không có biểu mẫu liên hệ.</p>
      </div>
    </section>
  </article>;
}
