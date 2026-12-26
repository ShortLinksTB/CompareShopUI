import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from './i18n';
import { uiText } from './uiCopy';
import { HomePage } from './HomePage';
import { BlogPage } from './BlogPage';
import { BlogDetailPage } from './BlogDetailPage';
import { ProductDetailPage } from './ProductDetailPage';
import { SearchPage } from './SearchPage';
import { ShopPage } from './ShopPage';
import { getSearchSuggestions } from './searchApi';
import { ComparePage } from './ComparePage';
import { AuthPages } from './auth/AuthPages';
import { WishlistPage } from './WishlistPage';
import { getApplicationTitle } from './pageMetadata';
import { AccountPage } from './AccountPage';
import { WishlistProvider } from './wishlist/WishlistContext';
import { useAuthSession } from './auth/AuthSession';
import { HomePartners } from './HomePartners';
import { CountrySelection } from './components/CountrySelection';
import { useCountry } from './country';
import { ContactPage } from './ContactPage';
import { AffiliateDisclosurePage } from './AffiliateDisclosurePage';
import { PrivacyPage } from './PrivacyPage';
import { CONTACT_EMAIL } from './contactDetails';
import { getFooterSiteConfig, type FooterSocialLinks } from './footerContactApi';
import { CookiePolicyPage } from './CookiePolicyPage';
import { TermsPage } from './TermsPage';
import { ComplaintPage } from './ComplaintPage';
import { areAccountFeaturesEnabled } from './auth/runtimeConfig';

function HeaderSessionActions() {
  const session = useAuthSession();
  const location = useLocation();
  const { language, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);

  if (!areAccountFeaturesEnabled()) return null;
  if (session.status === 'anonymous') {
    return <button className="header-action header-sign-in" type="button" onClick={() => void session.signIn(`${location.pathname}${location.search}${location.hash}`)}>{uiText(language, 'Đăng nhập')}</button>;
  }
  if (session.status !== 'authenticated' || !session.user) return null;

  return <div className="header-user-menu">
    <button className="header-action header-user-trigger" type="button" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
      <span className="header-user-avatar" aria-hidden="true">{session.user.displayName.trim().charAt(0).toUpperCase()}</span><span className="header-user-name">{session.user.displayName}</span>
    </button>
    {menuOpen && <div className="header-user-dropdown" role="menu">
      <Link className="header-action" role="menuitem" to="/wishlist">{t('wishlist')}</Link>
      <Link className="header-action" role="menuitem" to="/account">{t('account')}</Link>
      {signOutFailed && <span className="auth-header-error" role="alert">{uiText(language, 'Không thể đăng xuất. Vui lòng thử lại.')}</span>}
      <button className="header-action" role="menuitem" type="button" onClick={() => { setSignOutFailed(false); void Promise.resolve(session.signOut()).catch(() => setSignOutFailed(true)); }}>{uiText(language, 'Đăng xuất')}</button>
    </div>}
  </div>;
}

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionsError, setSuggestionsError] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { country } = useCountry();
  const submit = (event: React.FormEvent) => { event.preventDefault(); if (query.trim()) { setSuggestions([]); navigate(`/search?q=${encodeURIComponent(query.trim())}`); } };
  useEffect(() => {
    const value = query.trim();
    if (value.length < 2) { setSuggestions([]); setSuggestionsError(false); return; }
    let active = true;
    const timer = window.setTimeout(() => getSearchSuggestions(value, 5, country).then(items => { if (active) { setSuggestions(items); setSuggestionsError(false); } }).catch(() => { if (active) { setSuggestions([]); setSuggestionsError(true); } }), 250);
    return () => { active = false; window.clearTimeout(timer); };
  }, [query, country]);
  const chooseSuggestion = (item: string) => { setQuery(item); setSuggestions([]); navigate(`/search?q=${encodeURIComponent(item)}`); };
  const activeRoute = (route: 'home' | 'category' | 'featured' | 'blog') => {
    const path = location.pathname;
    if (route === 'home') return path === '/' ? 'active' : undefined;
    if (route === 'category') return path.startsWith('/category/') ? 'active' : undefined;
    if (route === 'featured') return path === '/search' ? 'active' : undefined;
    return path === '/blog' || path.startsWith('/blog/') ? 'active' : undefined;
  };
  const fixedLightAuthRoute = ['/login', '/register', '/verify-email', '/forgot-password'].includes(location.pathname);
  return <header className={`site-header${fixedLightAuthRoute ? ' auth-fixed-light' : ''}`}><div className="header-inner"><Link className="brand" to="/"><span className="brand-mark">S</span><span>SoGia<small>{language === 'vi' ? 'So sánh giá thông minh' : language === 'id' ? 'Perbandingan harga cerdas' : 'Smart price comparison'}</small></span></Link><span className="header-brand-divider" aria-hidden="true" /><nav className="desktop-nav" aria-label="Primary navigation"><Link className={activeRoute('home')} aria-current={activeRoute('home') ? 'page' : undefined} to="/">{t('home')}</Link><Link className={activeRoute('category')} aria-current={activeRoute('category') ? 'page' : undefined} to="/category/phone">{t('categories')}<svg className="nav-chevron" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></Link><Link className={activeRoute('featured')} aria-current={activeRoute('featured') ? 'page' : undefined} to="/search">{t('featured')}</Link><Link className={activeRoute('blog')} aria-current={activeRoute('blog') ? 'page' : undefined} to="/blog">{t('blog')}</Link></nav><div className="header-search-wrap"><form className="header-search" onSubmit={submit}><span>⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t('headerSearchPlaceholder')} aria-label={t('searchPlaceholder')} aria-expanded={suggestions.length > 0} aria-controls="search-suggestions" /><button>⌘ K</button></form>{suggestions.length > 0 && <div className="search-suggestions" id="search-suggestions" role="listbox">{suggestions.map((item, index) => <button type="button" role="option" key={`${item}-${index}`} onClick={() => chooseSuggestion(item)}>{item}</button>)}</div>}{suggestionsError && <span className="suggestion-error" role="status">{t('searchSuggestionsUnavailable')}</span>}</div><nav className="header-links" aria-label="Header actions"><HeaderSessionActions />{areAccountFeaturesEnabled() && <span className="header-actions-divider" aria-hidden="true" />}<CountrySelection /></nav><button className="mobile-search" onClick={() => navigate('/search')}>⌕</button></div></header>;
}
function BottomNav() {
  const location = useLocation(); const { t } = useLanguage(); const accountEnabled = areAccountFeaturesEnabled(); return <nav className="bottom-nav" aria-label="Primary navigation"><Link className={location.pathname === '/' ? 'active' : ''} to="/">⌂<span>{t('home')}</span></Link><Link className={location.pathname.startsWith('/category') ? 'active' : ''} to="/category/phone">◫<span>{t('categories')}</span></Link>{accountEnabled && <Link className={location.pathname === '/wishlist' ? 'active' : ''} to="/wishlist">♡<span>{t('wishlist')}</span></Link>}<Link className={location.pathname.startsWith('/blog') ? 'active' : ''} to="/blog">▤<span>{t('blog')}</span></Link>{accountEnabled && <Link className={location.pathname === '/account' ? 'active' : ''} to="/account">♙<span>{t('account')}</span></Link>}</nav>; }
function getShellClass(pathname: string) {
  if (pathname === '/khieu-nai') return 'complaint-shell';
  if (pathname === '/lien-he' || pathname === '/contact') return 'contact-shell';
  if (pathname === '/cong-khai-affiliate') return 'affiliate-shell';
  if (pathname === '/chinh-sach-bao-mat' || pathname === '/privacy') return 'privacy-shell';
  if (['/chinh-sach-cookie', '/cookie', '/cookies'].includes(pathname)) return 'cookie-shell';
  if (/^\/product\/[^/]+$/.test(pathname)) return 'product-shell';
  if (/^\/shops\/[^/]+$/.test(pathname)) return 'shop-shell';
  if (pathname === '/blog' || /^\/blog\/[^/]+$/.test(pathname)) return 'blog-shell';
  if (pathname === '/' || pathname === '/search' || /^\/category\/[^/]+$/.test(pathname) || ['/compare', '/wishlist', '/login', '/register', '/verify-email', '/forgot-password', '/account', '/dieu-khoan', '/terms', '/dieu-khoan-su-dung'].includes(pathname)) {
    return pathname === '/' ? 'home-shell' : 'light-shell';
  }
  return 'home-shell';
}
function Shell({ children }: { children: React.ReactNode }) { const location = useLocation(); return <div className={getShellClass(location.pathname)}><Header /><main className="container">{children}</main><Footer /><BottomNav /></div>; }
function Footer() {
  const { t } = useLanguage();
  const accountEnabled = areAccountFeaturesEnabled();
  const [contactEmail, setContactEmail] = useState(CONTACT_EMAIL);
  const [socialLinks, setSocialLinks] = useState<FooterSocialLinks>({ facebook: null, instagram: null, linkedin: null });
  useEffect(() => {
    let active = true;
    void getFooterSiteConfig().then(config => {
      if (active) {
        setContactEmail(config.contactEmail);
        setSocialLinks(config.socialLinks);
      }
    });
    return () => { active = false; };
  }, []);
  const socialItems = [
    { key: 'facebook', label: 'Facebook', icon: 'f' },
    { key: 'instagram', label: 'Instagram', icon: '◎' },
    { key: 'linkedin', label: 'LinkedIn', icon: 'in' },
  ] as const;
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Link className="brand" to="/"><span className="brand-mark">S</span><span>SoGia<small>{t('newsletterStoreTagline')}</small></span></Link><p>{t('footerTagline')}</p><p className="footer-contact-email"><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>{socialItems.some(({ key }) => socialLinks[key]) && <div className="social-links">{socialItems.map(({ key, label, icon }) => socialLinks[key] && <a key={key} href={socialLinks[key]!} target="_blank" rel="noopener noreferrer" aria-label={label}>{icon}</a>)}</div>}</div><div><strong>{t('about')}</strong><Link to="/blog">{t('blog')}</Link>{accountEnabled && <Link to="/account">{t('account')}</Link>}<Link to="/shops/techmart">{t('partnerLink')}</Link></div><div><strong>{t('exploreMenu')}</strong><Link to="/search">{t('categories')}</Link><Link to="/compare">{t('compareProducts')}</Link>{accountEnabled && <Link to="/wishlist">{t('wishlist')}</Link>}</div><div><strong>{t('support')}</strong><Link to="/search">{t('helpCenter')}</Link><Link to="/lien-he">Liên hệ</Link><Link to="/dieu-khoan">Điều khoản</Link><Link to="/chinh-sach-bao-mat">Quyền riêng tư</Link><Link to="/chinh-sach-cookie">Cookie</Link><Link to="/khieu-nai">Khiếu nại</Link><Link to="/cong-khai-affiliate">Công bố affiliate</Link></div></div><div className="footer-bottom"><span>© 2026 SoGia. {t('allRightsReserved')}</span><span>{t('madeForSmarterShopping')} <b>♥</b></span></div></footer>;
}

function AccountFeaturesNotFound() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };
  return <div className="account-features-not-found-page">
    <p className="account-features-not-found-crumb"><Link to="/">{language === 'vi' ? 'Trang chủ' : language === 'en' ? 'Home' : 'Beranda'}</Link><span aria-hidden="true">/</span>{uiText(language, 'Không tìm thấy trang')}</p>
    <section className="account-features-not-found-hero" aria-labelledby="account-features-not-found-title">
      <div className="account-features-not-found-copy">
        <span className="account-features-not-found-eyebrow">Lỗi 404</span>
        <h1 id="account-features-not-found-title">{uiText(language, 'Không tìm thấy trang')}</h1>
        <p>{uiText(language, 'Đường dẫn này có thể đã thay đổi hoặc không còn khả dụng. Hãy tìm sản phẩm hoặc quay về trang chủ.')}</p>
        <Link className="account-features-not-found-home" to="/">{uiText(language, 'Về trang chủ')} <span aria-hidden="true">→</span></Link>
        <form className="account-features-not-found-search" role="search" onSubmit={submitSearch}>
          <span aria-hidden="true">⌕</span>
          <input type="search" aria-label={uiText(language, 'Tìm sản phẩm')} placeholder={uiText(language, 'Tìm sản phẩm, thương hiệu…')} value={query} onChange={event => setQuery(event.target.value)} />
          <button type="submit" aria-label={uiText(language, 'Tìm kiếm')}>⌕</button>
        </form>
      </div>
      <div className="account-features-not-found-illustration" role="img" aria-label="404">
        <svg viewBox="0 0 200 200" fill="none" aria-hidden="true"><circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="2" strokeDasharray="7 8" /><path d="M62 90a38 38 0 1 1 66 26l28 28" stroke="currentColor" strokeWidth="9" strokeLinecap="round" /><circle cx="99" cy="89" r="22" stroke="currentColor" strokeWidth="5" /><text x="99" y="97" textAnchor="middle" className="account-features-not-found-code">404</text></svg>
      </div>
    </section>
    <section className="account-features-not-found-suggestions" aria-labelledby="account-features-not-found-suggestions-title">
      <div className="account-features-not-found-section-head"><div><span>{uiText(language, 'Khám phá CompareShop')}</span><h2 id="account-features-not-found-suggestions-title">{uiText(language, 'Bạn có thể bắt đầu từ đây')}</h2></div><Link to="/">{uiText(language, 'Về trang chủ')} →</Link></div>
      <div className="account-features-not-found-grid">
        <Link className="account-features-not-found-card" to="/category/phone"><span className="account-features-not-found-icon" aria-hidden="true">⌘</span><span><b>{uiText(language, 'Danh mục phổ biến')}</b><small>{uiText(language, 'Khám phá sản phẩm theo danh mục')}</small></span><span className="account-features-not-found-arrow" aria-hidden="true">→</span></Link>
        <Link className="account-features-not-found-card" to="/search"><span className="account-features-not-found-icon" aria-hidden="true">★</span><span><b>{uiText(language, 'Sản phẩm nổi bật')}</b><small>{uiText(language, 'Xem các sản phẩm được giới thiệu')}</small></span><span className="account-features-not-found-arrow" aria-hidden="true">→</span></Link>
        <Link className="account-features-not-found-card" to="/blog"><span className="account-features-not-found-icon" aria-hidden="true">▤</span><span><b>{uiText(language, 'Blog')}</b><small>{uiText(language, 'Đọc tin và bài viết mới nhất')}</small></span><span className="account-features-not-found-arrow" aria-hidden="true">→</span></Link>
      </div>
    </section>
  </div>;
}
export function App() {
  const location = useLocation();
  const { language } = useLanguage();
  const accountEnabled = areAccountFeaturesEnabled();
  useEffect(() => {
    document.title = getApplicationTitle(language);
  }, [language]);
  const routeContent = <Shell><Routes><Route path="/" element={<HomePage partners={<HomePartners />} />} /><Route path="/khieu-nai" element={<ComplaintPage />} /><Route path="/lien-he" element={<ContactPage />} /><Route path="/cong-khai-affiliate" element={<AffiliateDisclosurePage />} /><Route path="/contact" element={<Navigate to="/lien-he" replace />} /><Route path="/chinh-sach-bao-mat" element={<PrivacyPage />} /><Route path="/privacy" element={<Navigate to="/chinh-sach-bao-mat" replace />} /><Route path="/dieu-khoan" element={<TermsPage />} /><Route path="/terms" element={<Navigate to="/dieu-khoan" replace />} /><Route path="/dieu-khoan-su-dung" element={<Navigate to="/dieu-khoan" replace />} /><Route path="/chinh-sach-cookie" element={<CookiePolicyPage />} /><Route path="/cookie" element={<Navigate to="/chinh-sach-cookie" replace />} /><Route path="/cookies" element={<Navigate to="/chinh-sach-cookie" replace />} /><Route path="/search" element={<SearchPage />} /><Route path="/category/:slug" element={<SearchPage />} /><Route path="/product/:slug" element={<ProductDetailPage />} /><Route path="/compare" element={<ComparePage />} /><Route path="/blog" element={<BlogPage />} /><Route path="/blog/:slug" element={<BlogDetailPage />} /><Route path="/shops/:slug" element={<ShopPage />} />{accountEnabled ? <><Route path="/wishlist" element={<WishlistPage />} /><Route path="/login" element={<AuthPages />} /><Route path="/register" element={<AuthPages />} /><Route path="/verify-email" element={<AuthPages />} /><Route path="/forgot-password" element={<AuthPages />} /><Route path="/account" element={<AccountPage />} /></> : <><Route path="/wishlist/*" element={<AccountFeaturesNotFound />} /><Route path="/login/*" element={<AccountFeaturesNotFound />} /><Route path="/register/*" element={<AccountFeaturesNotFound />} /><Route path="/verify-email/*" element={<AccountFeaturesNotFound />} /><Route path="/forgot-password/*" element={<AccountFeaturesNotFound />} /><Route path="/account/*" element={<AccountFeaturesNotFound />} /></>}<Route path="*" element={<Navigate to="/" replace />} /></Routes></Shell>;
  if (['/login', '/register', '/verify-email', '/forgot-password'].includes(location.pathname)) return routeContent;
  return <WishlistProvider>{routeContent}</WishlistProvider>;
}
