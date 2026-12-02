import { Link } from 'react-router-dom';
import './cookie-policy.css';

export function CookieConsentPage() {
  return <article className="cookie-policy cookie-consent-page">
    <div className="cookie-policy-wrap">
      <nav className="cookie-crumb" aria-label="Đường dẫn"><Link to="/">Trang chủ</Link><span aria-hidden="true">›</span><span>Tuỳ chọn cookie</span></nav>
      <span className="cookie-eyebrow">Quyền riêng tư</span>
      <h1>Tuỳ chọn cookie</h1>
      <p className="cookie-lead">Thông tin về cách quản lý cookie và dữ liệu lưu trữ trên thiết bị của bạn.</p>
      <section className="cookie-consent-card" aria-labelledby="cookie-consent-status">
        <h2 id="cookie-consent-status">Tuỳ chọn riêng chưa được cung cấp</h2>
        <p>SoGia hiện chưa có công cụ để chấp nhận, từ chối hoặc lưu tuỳ chọn cookie riêng trên website. Bạn có thể chặn hoặc xoá cookie và dữ liệu lưu trữ trong cài đặt trình duyệt.</p>
        <p>Nếu xoá cookie xác thực, bạn có thể cần đăng nhập lại. Nếu xoá dữ liệu quốc gia đã chọn, website có thể quay về lựa chọn mặc định.</p>
        <Link className="cookie-policy-return" to="/chinh-sach-cookie">Đọc Chính sách cookie</Link>
      </section>
    </div>
  </article>;
}
