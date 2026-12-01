import { useEffect, useRef, useState } from 'react';
import { useCountry } from '../country';
import { useLanguage } from '../i18n';

const languages = [
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'en', label: 'English' },
  { code: 'id', label: 'Bahasa Indonesia' },
] as const;

function displayCountryName(code: string, apiName: string) {
  if (code === 'VN') return 'Việt Nam';
  if (code === 'ID') return 'Indonesia';
  return apiName;
}

export function CountrySelection() {
  const { country, countries, suggestion, loading, loadError, persistenceError, retry, selectCountry, dismissSuggestion } = useCountry();
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activeCountry = countries.find(item => item.code === country);
  const countryName = activeCountry ? displayCountryName(country, activeCountry.name) : country;
  const suggestedCountry = countries.find(item => item.code === suggestion);

  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!open) return;
    const dialog = wrapperRef.current?.querySelector<HTMLElement>('.market-language-dialog');
    const focusables = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not(:disabled)') ?? []);
    focusables()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); close(); return; }
      if (event.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const items = focusables().filter(item => item.dataset.marketOption === 'true');
        const index = items.indexOf(document.activeElement as HTMLElement);
        if (index >= 0) {
          event.preventDefault();
          items[(index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
        }
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !wrapperRef.current?.contains(event.target)) close(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => { document.removeEventListener('keydown', onKeyDown); document.removeEventListener('pointerdown', onPointerDown); };
  }, [open]);

  return <div className="market-language-control" ref={wrapperRef}>
    <button ref={triggerRef} className="market-language-trigger" type="button"
      aria-label={`Quốc gia ${countryName ?? country}, ngôn ngữ ${language.toUpperCase()}`}
      aria-haspopup="dialog" aria-expanded={open} aria-controls="market-language-dialog"
      onClick={() => setOpen(value => !value)}
      onKeyDown={event => { if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); setOpen(true); } }}>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>
      <b>{country} · {language.toUpperCase()}</b>
      <svg className={`market-language-chevron${open ? ' is-open' : ''}`} aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    {loadError && <span className="market-language-error" role="status">Không tải được quốc gia. <button type="button" onClick={retry}>Thử lại</button></span>}
    {loading && <span className="visually-hidden" role="status">Đang tải danh sách quốc gia…</span>}
    {persistenceError && <span className="visually-hidden" role="status" aria-live="polite">Quốc gia đã cập nhật cho phiên này nhưng không lưu được trên thiết bị.</span>}
    {suggestedCountry && <section className="market-language-suggestion" role="region" aria-label="Gợi ý quốc gia"><span>Dùng {displayCountryName(suggestedCountry.code, suggestedCountry.name)} làm quốc gia?</span><button type="button" onClick={() => selectCountry(suggestedCountry.code)}>Dùng {suggestedCountry.code}</button><button type="button" aria-label="Bỏ qua gợi ý" onClick={dismissSuggestion}>×</button></section>}
    {open && <>
      <button className="market-language-backdrop" type="button" aria-label="Đóng bộ chọn" onClick={() => close()} />
      <section className="market-language-dialog" id="market-language-dialog" role="dialog" aria-modal="true" aria-labelledby="market-language-title">
        <div className="market-language-handle" aria-hidden="true" />
        <div className="market-language-heading"><div><span className="market-language-eyebrow">Tùy chọn hiển thị</span><h2 id="market-language-title">Quốc gia &amp; Ngôn ngữ</h2></div><button type="button" className="market-language-close" aria-label="Đóng" onClick={() => close()}>×</button></div>
        <p className="market-language-hint">Hai lựa chọn được lưu riêng và không làm thay đổi lẫn nhau.</p>
        <section className="market-language-group" aria-labelledby="market-country-title"><h3 id="market-country-title">Quốc gia</h3>
          {loadError ? <p className="market-language-inline-error" role="alert">Danh sách quốc gia tạm thời không khả dụng.</p> : loading ? <p className="market-language-inline-error" role="status">Đang tải danh sách…</p> : countries.map(item => { const name = displayCountryName(item.code, item.name); return <button type="button" key={item.code} data-market-option="true" className={`market-language-option${country === item.code ? ' selected' : ''}`} aria-pressed={country === item.code} onClick={() => { selectCountry(item.code); close(); }}><span className="market-language-code">{item.code === 'VN' ? '🇻🇳 ' : item.code === 'ID' ? '🇮🇩 ' : ''}{item.code}</span><span><b>{name}</b><small>Danh mục sản phẩm tại {name}</small></span>{country === item.code && <span className="market-language-check" aria-label="Đang chọn">✓</span>}</button>; })}
        </section>
        <section className="market-language-group" aria-labelledby="market-language-group-title"><h3 id="market-language-group-title">Ngôn ngữ</h3>
          {languages.map(item => <button type="button" key={item.code} data-market-option="true" className={`market-language-option${language === item.code ? ' selected' : ''}`} aria-pressed={language === item.code} onClick={() => { setLanguage(item.code); close(); }}><span className="market-language-code">{item.code.toUpperCase()}</span><span><b>{item.label}</b></span>{language === item.code && <span className="market-language-check" aria-label="Đang chọn">✓</span>}</button>)}
        </section>
        <p className="market-language-keyboard">Bàn phím: Tab di chuyển · Enter chọn · Esc đóng · ↑ ↓ di chuyển</p>
      </section>
    </>}
  </div>;
}
