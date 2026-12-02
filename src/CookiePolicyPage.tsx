import { Link } from 'react-router-dom';
import './cookie-policy.css';

const cookieRows = [
  ['__Secure-CS-Refresh', 'Cookie HTTP-only trên origin AuthAPI; duy trì và làm mới phiên đăng nhập.', 'Cookie 30 ngày; vòng đời refresh tối đa 90 ngày theo mã nguồn, cấu hình production có thể khác.', 'Thiết yếu cho đăng nhập'],
  ['compareshop.country', 'localStorage trên SoGia; ghi nhớ quốc gia đã chọn.', 'Cho đến khi người dùng xóa dữ liệu trình duyệt hoặc ứng dụng xóa.', 'Tuỳ chọn chức năng'],
  ['compareshop:article-view:<slug>:<YYYY-MM-DD>', 'sessionStorage trên SoGia; tránh ghi lặp lượt xem bài trong cùng phiên.', 'Trong phiên trình duyệt/tab.', 'Thiết yếu cho cách đếm lượt xem hiện tại'],
  ['Cloudflare Insights / RUM', 'Request tới static.cloudflareinsights.com và /cdn-cgi/rum được quan sát trong lần kiểm tra production.', 'Chưa xác định thời hạn lưu trữ từ lần kiểm tra.', 'Nhà cung cấp bên thứ ba; trạng thái cookie chưa xác định'],
  ['Google Fonts', 'Request tới fonts.googleapis.com và fonts.gstatic.com được quan sát trong lần kiểm tra production.', 'Theo thời hạn do trình duyệt/nhà cung cấp áp dụng.', 'Nhà cung cấp bên thứ ba'],
];

const sections = [
  ['tong-quan', 'Tổng quan'],
  ['danh-sach-cookie', 'Cookie và lưu trữ'],
  ['quan-ly-lua-chon', 'Quản lý lựa chọn'],
  ['lien-he-cookie', 'Liên hệ'],
];

export function CookiePolicyPage() {
  return <article className="cookie-policy">
    <div className="cookie-policy-wrap">
      <nav className="cookie-crumb" aria-label="Đường dẫn"><Link to="/">Trang chủ</Link><span aria-hidden="true">›</span><span>Chính sách cookie</span></nav>
      <span className="cookie-eyebrow">Quyền riêng tư</span>
      <h1>Chính sách cookie</h1>
      <p className="cookie-lead">Chính sách này giải thích cách SoGia sử dụng cookie và lưu trữ trình duyệt, mục đích sử dụng và cách bạn quản lý lựa chọn.</p>
      <p className="cookie-version">Phiên bản 1.0 · Cập nhật ngày 02-12-2026</p>
      <div className="cookie-doc-layout">
        <aside className="cookie-toc"><h2>Mục lục</h2><nav aria-label="Mục lục">{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav></aside>
        <div className="cookie-doc-body">
          <section className="cookie-card" id="tong-quan"><h2>Tổng quan</h2><p>SoGia dùng cookie và bộ nhớ trình duyệt để duy trì phiên đăng nhập, ghi nhớ quốc gia đã chọn và hạn chế ghi trùng lượt xem bài trong một phiên.</p><p>Bảng kiểm kê phản ánh mã nguồn và một lần kiểm tra production. Kết quả có thể không bao gồm cookie do cấu hình runtime hoặc nhà cung cấp bên ngoài đặt; chúng tôi sẽ cập nhật khi có thay đổi.</p><p>Không quan sát thấy cookie hoặc key lưu trữ trên trình duyệt chưa đăng nhập trong lần kiểm tra production đó. Có request tới Cloudflare Insights/RUM và Google Fonts; không quan sát thấy request quảng cáo hoặc mạng xã hội.</p><p><Link to="/cookie">Tuỳ chọn cookie</Link></p></section>
          <section className="cookie-card" id="danh-sach-cookie"><h2>Cookie và lưu trữ trình duyệt</h2><p>Thời hạn kỹ thuật và trạng thái dưới đây dựa trên mã nguồn hoặc lần kiểm tra được ghi nhận; thời hạn của nhà cung cấp bên thứ ba chưa được xác minh.</p><div className="cookie-table-wrap" role="region" aria-label="Bảng cookie, cuộn ngang trên màn hình nhỏ" tabIndex={0}><table><thead><tr><th scope="col">Tên</th><th scope="col">Mục đích</th><th scope="col">Thời hạn</th><th scope="col">Phân loại</th></tr></thead><tbody>{cookieRows.map(([name, purpose, duration, type]) => <tr key={name}><td><code>{name}</code></td><td>{purpose}</td><td>{duration}</td><td>{type}</td></tr>)}</tbody></table></div><p className="cookie-note">Cookie xác thực được đặt trên origin AuthAPI. Một số mục trong kiểm kê chỉ dành cho console quản trị, không thuộc cookie khách truy cập SoGia nên không được liệt kê ở đây.</p></section>
          <section className="cookie-card" id="quan-ly-lua-chon"><h2>Quản lý hoặc từ chối cookie</h2><p>Website hiện chưa có công cụ từ chối hoặc thu hồi lựa chọn riêng. Bạn có thể chặn hoặc xóa cookie và dữ liệu lưu trữ trong cài đặt trình duyệt.</p><p>Nếu xóa cookie xác thực, bạn có thể phải đăng nhập lại; nếu xóa lựa chọn quốc gia, website có thể quay về lựa chọn mặc định.</p><p>Việc gọi một mục là “thiết yếu” trong bảng mô tả chức năng kỹ thuật, không tự kết luận căn cứ pháp lý. Chính sách sẽ được cập nhật khi có cơ chế lựa chọn hoặc thay đổi nhà cung cấp.</p><p><Link className="cookie-policy-action" to="/cookie">Mở tuỳ chọn cookie</Link></p></section>
          <section className="cookie-card" id="lien-he-cookie"><h2>Liên hệ về cookie</h2><p>Nếu có câu hỏi về cookie và dữ liệu trình duyệt, vui lòng liên hệ qua <Link to="/lien-he">trang Liên hệ</Link>.</p><p>Phiên bản 1.0 · Cập nhật ngày 02-12-2026</p></section>
        </div>
      </div>
    </div>
  </article>;
}
