import { useEffect, useRef, useState } from 'react';
import { useLanguage, type Language } from './i18n';
import { categoryName } from './categoryNames';
import { uiText } from './uiCopy';
import { Link, useParams } from 'react-router-dom';
import { getApiBaseUrl } from './auth/runtimeConfig';
import { getProductDetail, type DetailOffer, type ProductDetail, type RelatedProduct } from './productApi';
import { SafeImage } from './components/SafeImage';
import { WishlistHeart } from './wishlist/WishlistHeart';
import { useCountry } from './country';
import { parseOfferUpdatedAt } from './offerDate';
import { affiliateCtaDisclosure } from './content/affiliateDisclosure';

const money = (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value);
const age = (value: string, language: Language) => {
  const hours = Math.max(0, Math.round((Date.now() - parseOfferUpdatedAt(value).getTime()) / 3600000));
  return hours < 2 ? uiText(language, 'Vừa cập nhật') : `${hours} ${uiText(language, 'giờ trước')}`;
};

interface DetailData {
  product: ProductDetail;
  offers: DetailOffer[];
  related: RelatedProduct[];
}

function OfferRow({ offer }: { offer: DetailOffer }) {
  const { language } = useLanguage();
  return <div className="offer-row">
    <div className="shop-avatar" aria-hidden="true">{offer.shopName.slice(0, 2).toUpperCase()}</div>
    <div className="offer-shop"><strong>{offer.shopName}</strong><span>{age(offer.updatedAt, language)}</span></div>
    <div className="offer-price"><strong>{money(offer.price)}</strong></div>
    <div className="offer-status"><span className="muted">{uiText(language, 'Giá tham khảo')}</span><small>{parseOfferUpdatedAt(offer.updatedAt).toLocaleDateString(language === 'en' ? 'en-US' : language === 'id' ? 'id-ID' : 'vi-VN')}</small></div>
    <div className="offer-action"><a className="button button-primary" href={`${getApiBaseUrl()}/go/${offer.id}`} target="_blank" rel="noreferrer" aria-describedby={`affiliate-disclosure-${offer.id}`}>{uiText(language, 'Xem ngay')} ↗</a><span className="offer-affiliate-disclosure" id={`affiliate-disclosure-${offer.id}`}>{affiliateCtaDisclosure}</span></div>
  </div>;
}

function ProductDetailContent({ data }: { data: DetailData }) {
  const { language } = useLanguage();
  const { product, offers, related } = data;
  const translatedCategoryName = categoryName(product.category.slug, language, product.category.name);
  const images = product.images ?? [];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  useEffect(() => setSelectedImageIndex(0), [product.id]);
  const activeImageIndex = Math.min(selectedImageIndex, Math.max(images.length - 1, 0));
  const selectedImage = images[activeImageIndex];
  const selectedImageUrl = selectedImage
    ? selectedImage.url1000 || selectedImage.imageUrl || product.imageUrl
    : product.images == null ? product.imageUrl : null;
  const minPrice = product.offerSummary.minPrice;
  const sortedOffers = [...offers].sort((a, b) => a.price - b.price);
  return <>
    <div className="breadcrumbs"><Link to="/">{uiText(language, 'Trang chủ')}</Link><span>/</span><Link to={`/category/${product.category.slug}`}>{translatedCategoryName}</Link><span>/</span><strong>{product.name}</strong></div>
    <section className="product-detail">
      <div className={`detail-gallery${images.length ? '' : ' is-empty'}`}>
        {images.length > 0 && <div className="gallery-thumbs" aria-label={uiText(language, 'Ảnh sản phẩm')}>
          {images.map((image, index) => <button
            className={`gallery-thumb${index === activeImageIndex ? ' is-selected' : ''}`}
            type="button"
            key={`${image.url1000 ?? image.imageUrl ?? index}-${index}`}
            aria-label={image.alt || `${uiText(language, 'Ảnh sản phẩm')} ${index + 1}`}
            aria-pressed={index === activeImageIndex}
            onClick={() => setSelectedImageIndex(index)}
          >
            {(image.url1000 || image.url600 || image.imageUrl) ? <SafeImage src={image.url1000 || image.url600 || image.imageUrl!} alt="" /> : <span className="product-image-placeholder" aria-hidden="true">{uiText(language, 'Ảnh sản phẩm')}</span>}
          </button>)}
        </div>}
        {selectedImageUrl ? <SafeImage className="product-image-placeholder detail-image-placeholder" src={selectedImageUrl} alt={selectedImage?.alt || product.name} fallbackLabel={uiText(language, 'Chưa có hình ảnh')} /> : <div className="product-image-placeholder detail-image-placeholder" role="img" aria-label={uiText(language, 'Chưa có hình ảnh')}>{uiText(language, 'Chưa có hình ảnh')}</div>}
        <WishlistHeart productId={product.id} className="button button-ghost detail-wishlist-heart" />
        <span className="gallery-count">{images.length ? `${activeImageIndex + 1}/${images.length}` : uiText(language, 'Ảnh chưa có')}</span>
      </div>
      <div className="detail-copy"><span className="eyebrow">{product.brand || translatedCategoryName}</span><h1>{product.name}</h1><p>{product.description || uiText(language, 'Thông tin mô tả chưa được cung cấp.')}</p><div className="detail-price"><small>{uiText(language, 'Giá tham khảo từ')}</small>{minPrice !== null ? <strong>{money(minPrice)}</strong> : <strong>{uiText(language, 'Chưa có giá')}</strong>}<span>· {product.offerSummary.offerCount} {uiText(language, 'cửa hàng')}</span></div><div className="detail-actions"><button className="button button-primary button-large" onClick={() => document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })}>{uiText(language, 'Xem giá tốt nhất ↓')}</button></div></div>
    </section>
    <div className="detail-tabs"><a className="active" href="#offers">{uiText(language, 'So sánh giá')} ({product.offerSummary.offerCount})</a><a href="#specs">{uiText(language, 'Thông số kỹ thuật')}</a><a href="#reviews">{uiText(language, 'Đánh giá')}</a><a href="#questions">{uiText(language, 'Hỏi đáp')}</a></div>
    <section id="offers" className="detail-section"><div className="section-heading"><div><span className="eyebrow">{uiText(language, 'So sánh giá')}</span><h2>{uiText(language, 'Giá từ các cửa hàng')}</h2></div><span className="muted">{uiText(language, 'Cập nhật theo thời gian thực')}</span></div>{sortedOffers.length ? <div className="offer-list">{sortedOffers.map(offer => <OfferRow key={offer.id} offer={offer} />)}</div> : <div className="empty-state"><h3>{uiText(language, 'Chưa có cửa hàng niêm yết giá')}</h3><p>{uiText(language, 'Thông tin giá sẽ xuất hiện khi có ưu đãi.')}</p></div>}</section>
    <section id="specs" className="detail-section spec-layout"><div><span className="eyebrow">{uiText(language, 'Chi tiết')}</span><h2>{uiText(language, 'Thông số sản phẩm')}</h2>{product.specificationGroups.length ? product.specificationGroups.map(group => <div className="spec-table" key={group.name}>{group.items.map(item => <div key={`${group.name}-${item.name}`}><span>{item.name}</span><strong>{item.value}</strong></div>)}</div>) : <p className="muted">{uiText(language, 'Chưa có thông số kỹ thuật cho sản phẩm này.')}</p>}</div><aside className="info-card"><strong>{uiText(language, 'Giá được cập nhật')}</strong><p>{uiText(language, 'Giá có thể thay đổi theo từng cửa hàng. Hãy kiểm tra lại giá cuối cùng trước khi mua.')}</p><span>{uiText(language, '🛡️ Minh bạch & an toàn')}</span></aside></section>
    <section id="reviews" className="detail-section"><div className="section-heading"><div><span className="eyebrow">{uiText(language, 'Đánh giá')}</span><h2>{uiText(language, 'Đánh giá sản phẩm')}</h2></div></div><div className="empty-state"><h3>{uiText(language, 'Chưa có dữ liệu đánh giá')}</h3></div></section>
    <section className="detail-section related-section"><div className="section-heading"><div><span className="eyebrow">{uiText(language, 'Có thể bạn quan tâm')}</span><h2>{uiText(language, 'Sản phẩm liên quan')}</h2></div></div>{related.length ? <div className="product-grid">{related.map(item => <article className="product-card" key={item.id}><div className="product-image">{item.imageUrl ? <SafeImage src={item.imageUrl} alt={item.name} fallbackLabel={uiText(language, 'Chưa có hình ảnh')} /> : <span className="muted">{uiText(language, 'Chưa có hình ảnh')}</span>}<WishlistHeart productId={item.id} /></div><div className="product-card-body"><Link to={`/product/${item.slug}`} className="product-name">{item.name}</Link>{item.brand && <span className="muted">{item.brand}</span>}{item.offerSummary.minPrice !== null && <strong className="price">{uiText(language, 'Từ')} {money(item.offerSummary.minPrice)}</strong>}<span className="offer-count">{item.offerSummary.offerCount} {uiText(language, 'cửa hàng đang bán')}</span><Link className="button button-primary" to={`/product/${item.slug}`}>{uiText(language, 'Xem giá')}</Link></div></article>)}</div> : <div className="empty-state"><h3>{uiText(language, 'Chưa có sản phẩm liên quan')}</h3></div>}</section>
    {minPrice !== null && <div className="mobile-sticky-cta"><span>{uiText(language, 'Từ')}<b>{money(minPrice)}</b></span><button className="button button-primary" onClick={() => document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })}>{uiText(language, 'Xem giá tốt nhất')}</button></div>}
  </>;
}

export function ProductDetailPage() {
  const { language } = useLanguage();
  const { country } = useCountry();
  const { slug = '' } = useParams();
  const [data, setData] = useState<DetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const requestId = useRef(0);
  const load = () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(false);
    getProductDetail(slug, country).then(result => {
      if (currentRequestId === requestId.current) setData(result);
    }).catch(() => {
      if (currentRequestId === requestId.current) { setData(null); setError(true); }
    }).finally(() => {
      if (currentRequestId === requestId.current) setLoading(false);
    });
  };
  useEffect(() => { load(); }, [slug, country]);

  if (loading) return <p className="detail-state" role="status">{uiText(language, 'Đang tải thông tin sản phẩm...')}</p>;
  if (error || !data) return <div className="empty-state product-error-state" role="alert"><h2>{uiText(language, error ? 'Không thể tải thông tin sản phẩm' : 'Không tìm thấy sản phẩm')}</h2><p>{uiText(language, 'Vui lòng thử lại sau.')}</p><button className="button button-primary" onClick={load}>{uiText(language, 'Thử lại')}</button><Link to="/search">{uiText(language, 'Quay lại tìm kiếm')}</Link></div>;
  return <ProductDetailContent data={data} />;
}
