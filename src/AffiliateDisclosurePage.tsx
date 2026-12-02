import { affiliateDisclosureParagraphs } from './content/affiliateDisclosure';
import { Link } from 'react-router-dom';
import './AffiliateDisclosure.css';

export function AffiliateDisclosurePage() {
  return <article className="affiliate-disclosure-page">
    <p className="affiliate-disclosure-crumb"><Link to="/">Trang chủ</Link><span aria-hidden="true">›</span>Công bố affiliate</p>
    <span className="eyebrow">Thông tin pháp lý</span>
    <h1>Công khai về liên kết tiếp thị</h1>
    <p className="affiliate-disclosure-updated">Cập nhật lần cuối: 02-12-2026 <span aria-hidden="true">·</span> Phiên bản 1.0</p>
    <div className="affiliate-disclosure-layout">
      <aside className="affiliate-disclosure-toc">
        <h2>Mục lục</h2>
        <nav aria-label="Mục lục">
          <a href="#affiliate-disclosure-body">Công khai về liên kết tiếp thị</a>
          <a href="#affiliate-disclosure-contact">Phản ánh thông tin</a>
        </nav>
      </aside>
      <article className="affiliate-disclosure-content">
        <section className="affiliate-disclosure-card" id="affiliate-disclosure-body">
          {affiliateDisclosureParagraphs.slice(0, 4).map((paragraph, index) => <p key={index}>{formatDisclosureParagraph(paragraph)}</p>)}
        </section>
        <section className="affiliate-disclosure-card" id="affiliate-disclosure-contact">
          <p>{formatDisclosureParagraph(affiliateDisclosureParagraphs[4])}</p>
        </section>
      </article>
    </div>
  </article>;
}

function formatDisclosureParagraph(paragraph: string) {
  const segments = paragraph.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((segment, index) => segment.startsWith('**') && segment.endsWith('**')
    ? <strong key={index}>{segment.slice(2, -2)}</strong>
    : segment);
}
