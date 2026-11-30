import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHomeData, type HomeCategory, type HomeProduct } from './homeApi';
import { useLanguage } from './i18n';
import { categoryName } from './categoryNames';
import { SafeImage } from './components/SafeImage';
import { ProductCardImage } from './components/ProductCardImage';
import { WishlistHeart } from './wishlist/WishlistHeart';
import { useCountry } from './country';

const money = (value: number) => new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
}).format(value);

function HomeProductCard({ product }: { product: HomeProduct }) {
  const { t } = useLanguage();
  const { minPrice } = product.offerSummary;

  return <article className="product-card">
    <div className="product-image"><ProductCardImage imageUrl={product.imageUrl} productName={product.name} noImageLabel={t('noImage')} placeholderTextClassName="muted" /><WishlistHeart productId={product.id} /></div>
    <div className="product-card-body">
      <Link to={`/product/${product.slug}`} className="product-name">{product.name}</Link>
      {minPrice > 0 && <strong className="price">{t('from')} {money(minPrice)}</strong>}
      <Link className="button button-primary product-cta" to={`/product/${product.slug}`}>{t('viewPrice')}</Link>
    </div>
  </article>;
}

function HeroFeaturedProduct({ product }: { product: HomeProduct }) {
  const { t } = useLanguage();
  const { minPrice } = product.offerSummary;

  return <div className="hero-featured-product">
    {product.imageUrl ? <SafeImage className="hero-featured-image" src={product.imageUrl} alt={product.name} fallbackLabel={t('noImage')} /> : <span className="hero-featured-image" role="img" aria-label={t('noImage')}><span>{t('noImage')}</span></span>}
    <span className="hero-featured-name">{product.name}</span>
    {minPrice > 0 && <strong className="hero-featured-price">{money(minPrice)}</strong>}
    <WishlistHeart productId={product.id} className="hero-featured-heart" />
  </div>;
}

function CategoryIcon({ slug }: { slug: string }) {
  const normalizedSlug = slug.toLowerCase();
  const icon = /audio|headphone|sound|speaker/.test(normalizedSlug)
    ? 'audio'
    : /computer|laptop|desktop|pc/.test(normalizedSlug)
      ? 'computer'
      : /phone|mobile/.test(normalizedSlug)
        ? 'phone'
        : 'category';

  return <svg data-category-icon={icon} aria-hidden="true" viewBox="0 0 24 24">
    {icon === 'audio' ? <>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M3 18a2 2 0 0 0 2 2h1v-7H3v5Zm18 0a2 2 0 0 1-2 2h-1v-7h3v5Z" />
    </> : icon === 'computer' ? <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </> : icon === 'phone' ? <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </> : <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>}
  </svg>;
}

function getPreviewToken(hash: string): string | null {
  const fragment = hash.replace(/^#/, '');
  if (!fragment) return null;
  const values = new URLSearchParams(fragment);
  const token = values.get('homeShowcasePreview') ?? values.get('token') ?? values.get('previewToken') ?? values.get('preview');
  if (token?.trim()) return token.trim();
  if (fragment.includes('=')) return null;
  try { return decodeURIComponent(fragment).trim() || null; } catch { return null; }
}

export function HomePage({ partners, footer }: { partners: React.ReactNode; footer: React.ReactNode }) {
  const { t, language } = useLanguage();
  const { country } = useCountry();
  const [categories, setCategories] = useState<HomeCategory[]>([]);
  const [products, setProducts] = useState<HomeProduct[]>([]);
  const [computerProducts, setComputerProducts] = useState<HomeProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const previewToken = useRef<string | null>(null);
  const catalogRequestId = useRef(0);
  const previewRobots = useRef<{ element: HTMLMetaElement; created: boolean; previousContent: string | null } | null>(null);

  const markPreviewNoindex = () => {
    if (previewRobots.current) return;
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !robots;
    const previousContent = robots?.getAttribute('content') ?? null;
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.append(robots);
    }
    robots.content = 'noindex, nofollow';
    previewRobots.current = { element: robots, created, previousContent };
  };

  const load = (selectedCountry = country) => {
    const currentRequestId = ++catalogRequestId.current;
    setLoading(true);
    setError(false);
    setCategories([]);
    setProducts([]);
    setComputerProducts([]);
    getHomeData(previewToken.current ?? undefined, selectedCountry)
      .then(data => {
        if (currentRequestId === catalogRequestId.current) {
          setCategories(data.categories);
          setProducts(data.products);
          setComputerProducts(data.computerProducts);
        }
      })
      .catch(() => { if (currentRequestId === catalogRequestId.current) setError(true); })
      .finally(() => { if (currentRequestId === catalogRequestId.current) setLoading(false); });
  };

  useLayoutEffect(() => {
    if (previewToken.current) return;
    previewToken.current = getPreviewToken(window.location.hash);
    if (!previewToken.current) return;
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}`);
    markPreviewNoindex();
    setPreviewMode(true);
  }, []);

  useEffect(() => {
    load(country);
    return () => { catalogRequestId.current += 1; };
  }, [country]);

  useEffect(() => {
    if (!previewMode) return;
    markPreviewNoindex();
    return () => {
      const previous = previewRobots.current;
      if (!previous) return;
      if (previous.created) previous.element.remove();
      else if (previous.previousContent === null) previous.element.removeAttribute('content');
      else {
        previous.element.content = previous.previousContent;
      }
      previewRobots.current = null;
    };
  }, [previewMode]);

  const heroProducts = products.slice(0, 3);
  const submitHeroSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = (event.currentTarget.elements.namedItem('q') as HTMLInputElement).value;
    if (value) window.location.href = `/search?q=${encodeURIComponent(value)}`;
  };

  return <>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="hero-eyebrow-rule" aria-hidden="true" />{t('smartShopping')}</span>
        <h1>{t('heroTitle')}<br /><em>{t('heroAccent')}</em></h1>
        <p>{t('heroDescription')}</p>
        <form className="hero-search" onSubmit={submitHeroSearch}>
          <input name="q" placeholder={t('searchPlaceholder')} aria-label={t('homeSearchPlaceholder')} />
          <button aria-label={t('search')}>⌕</button>
        </form>
        <div className="popular-searches">
          <span>{t('popularSearch')}</span>
          {categories.slice(0, 3).map(category => <Link to={`/category/${category.slug}`} key={category.id}>{categoryName(category.slug, language, category.name)}</Link>)}
        </div>
      </div>

      <div className="hero-featured-card">
        <h2>🔥 {t('featuredProducts')}</h2>
        {loading ? <p role="status">{t('loadingProducts')}</p> : !error && (heroProducts.length
          ? heroProducts.map(product => <HeroFeaturedProduct key={product.id} product={product} />)
          : <p className="hero-featured-empty">{t('noFeaturedProducts')}</p>)}
      </div>
    </section>

    <section className="section">
      <div className="section-heading">
        <div>
          <span className="eyebrow"><span className="hero-eyebrow-rule" aria-hidden="true" />{t('discover')}</span>
          <h2>{t('popularCategories')}</h2>
        </div>
        <Link to="/search">{t('viewAll')} →</Link>
      </div>
      {loading ? <p role="status">{t('loadingCategories')}</p> : error ? null : categories.length ? <div className="category-grid">
        {categories.map(category => <Link className="category-card" to={`/category/${category.slug}`} key={category.id}>
          <span className="category-icon"><CategoryIcon slug={category.slug} /></span>
          <span className="category-copy"><strong>{categoryName(category.slug, language, category.name)}</strong></span>
        </Link>)}
      </div> : <div className="empty-state"><span>◇</span><h3>{t('noCategories')}</h3></div>}
    </section>

    <section className="section">
      <div className="section-heading">
        <div><h2>{t('featuredProducts')}</h2></div>
        <Link to="/search">{t('viewAll')} →</Link>
      </div>
      {loading ? <p role="status">{t('loadingProducts')}</p> : error ? null : products.length ? <div className="product-grid">
        {products.slice(0, 15).map(product => <HomeProductCard key={product.id} product={product} />)}
      </div> : <div className="empty-state"><span>⌕</span><h3>{t('noFeaturedProducts')}</h3></div>}
    </section>

    <section className="promo-banner">
      <div>
        <span className="eyebrow">{t('promoEyebrow')}</span>
        <h2>{t('promoTitle')}</h2>
        <p>{t('promoDescription')}</p>
        <Link className="button button-primary" to="/search">{t('exploreNow')} →</Link>
      </div>
      <div className="promo-bag">%</div>
    </section>

    <section className="section">
      <div className="section-heading">
        <div><span className="eyebrow">{t('forYou')}</span><h2>{t('featuredComputers')}</h2></div>
        <Link to="/category/computers">{t('viewAll')} →</Link>
      </div>
      {loading ? <p role="status">{t('loadingProducts')}</p> : error ? null : computerProducts.length ? <div className="product-grid">
        {computerProducts.map(product => <HomeProductCard key={product.id} product={product} />)}
      </div> : <div className="empty-state"><span>⌕</span><h3>{t('noCategoryProducts')}</h3></div>}
    </section>

    {error && <div className="empty-state" role="alert">
      <h3>{t('homeLoadError')}</h3>
      <p>{t('tryAgain')}.</p>
      <button className="button button-primary" onClick={() => load()}>{t('tryAgain')}</button>
    </div>}
    {partners}
    {footer}
  </>;
}
