import { Link } from 'react-router-dom';
import { SafeMarkdown } from './SafeMarkdown';
import privacyPolicy from './content/privacy-policy.md?raw';

const sections = [
  ['tong-quan', 'Tổng quan'], ['thong-tin', 'Thông tin được xử lý'], ['muc-dich', 'Mục đích và lựa chọn'],
  ['ben-nhan', 'Bên nhận và nhà cung cấp'], ['luu-tru', 'Thời hạn lưu'], ['quyen', 'Quyền và yêu cầu dữ liệu'], ['tre-em', 'Trẻ em, bảo mật và thay đổi'],
] as const;

const policySections = privacyPolicy.split(/^## /m).filter(Boolean).map((section, index) => ({
  id: sections[index][0],
  content: section.replace(/^[^\n]+\n/, '').trim(),
}));

export function PrivacyPage() {
  return <article className="privacy-page">
    <nav className="privacy-breadcrumbs" aria-label="Đường dẫn"><Link to="/">Trang chủ</Link><span aria-hidden="true">›</span><span aria-current="page">Chính sách quyền riêng tư</span></nav>
    <header className="privacy-heading"><span className="eyebrow">Thông tin pháp lý</span><h1>Chính sách quyền riêng tư</h1><p>Cập nhật lần cuối: <time dateTime="2026-12-02">02-12-2026</time> · Phiên bản 1.0</p></header>
    <div className="privacy-layout"><aside className="privacy-toc"><h2>Mục lục</h2><nav aria-label="Mục lục chính sách">{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav></aside>
      <div className="privacy-content">{policySections.map(({ id, content }, index) => <section id={id} key={id}><h2>{sections[index][1]}</h2><SafeMarkdown content={content} /></section>)}</div>
    </div>
  </article>;
}
