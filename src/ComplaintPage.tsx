import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, CONTACT_OPERATOR } from './contactDetails';
import { submitComplaint } from './complaintApi';

type SubmissionState = { kind: 'idle' } | { kind: 'loading' } | { kind: 'success'; referenceId: string } | { kind: 'error' };

export function ComplaintPage() {
  const [state, setState] = useState<SubmissionState>({ kind: 'idle' });
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const relatedUrl = String(values.get('relatedUrl') || '').trim();
    setState({ kind: 'loading' });
    const fullName = String(values.get('fullName')).trim();
    const email = String(values.get('email')).trim();
    const content = String(values.get('content')).trim();
    if (!fullName || !content) {
      setState({ kind: 'error' });
      return;
    }
    try {
      const referenceId = await submitComplaint({
        fullName,
        email,
        relatedUrl: relatedUrl || null,
        content,
        consent: true,
        consentPolicyVersion: '1.0',
        website: '',
      });
      setState({ kind: 'success', referenceId });
      form.reset();
    } catch {
      setState({ kind: 'error' });
    }
  };

  return <article className="complaint-page">
    <nav className="complaint-breadcrumbs" aria-label="Đường dẫn"><Link to="/">Trang chủ</Link><span aria-hidden="true">›</span><span aria-current="page">Khiếu nại và gỡ nội dung</span></nav>
    <header className="complaint-heading"><span className="complaint-eyebrow">Hỗ trợ</span><h1>Gửi khiếu nại hoặc yêu cầu gỡ nội dung</h1><p>Gửi yêu cầu liên quan đến nội dung hoặc thông tin sản phẩm trên SoGia. Các trường có dấu * là bắt buộc.</p></header>
    <div className="complaint-layout">
      <form className="complaint-form" aria-label="Biểu mẫu khiếu nại" onSubmit={event => void handleSubmit(event)}>
        <div className="complaint-field"><label htmlFor="complaint-name">Họ và tên *</label><input id="complaint-name" name="fullName" autoComplete="name" required minLength={1} maxLength={200} /></div>
        <div className="complaint-field"><label htmlFor="complaint-email">Email *</label><input id="complaint-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        <div className="complaint-field"><label htmlFor="complaint-url">URL liên quan</label><input id="complaint-url" name="relatedUrl" type="url" pattern="https?://.+" maxLength={2048} placeholder="https://" /><small>Không bắt buộc. Chỉ nhập đường dẫn bắt đầu bằng http:// hoặc https://.</small></div>
        <div className="complaint-field"><label htmlFor="complaint-content">Nội dung yêu cầu *</label><textarea id="complaint-content" name="content" required minLength={1} maxLength={10000} rows={6} /><small>Mô tả nội dung cần xem xét (tối đa 10.000 ký tự).</small></div>
        <label className="complaint-consent"><input type="checkbox" name="consent" required /><span>Tôi đồng ý để {CONTACT_OPERATOR} xử lý thông tin trên nhằm tiếp nhận và giải quyết yêu cầu của tôi. <Link to="/chinh-sach-bao-mat">Xem Chính sách quyền riêng tư</Link>.</span></label>
        <input className="complaint-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="complaint-actions"><button className="button button-primary" type="submit" disabled={state.kind === 'loading'}>{state.kind === 'loading' ? 'Đang gửi…' : 'Gửi yêu cầu'}</button><button className="button button-ghost" type="reset" disabled={state.kind === 'loading'} onClick={() => setState({ kind: 'idle' })}>Xoá nội dung</button></div>
        {state.kind === 'loading' && <p className="complaint-feedback" role="status" aria-live="polite">Đang gửi yêu cầu của bạn…</p>}
        {state.kind === 'success' && <div className="complaint-feedback complaint-success" role="status"><strong>Đã tiếp nhận yêu cầu</strong><p>Mã tham chiếu: <b>{state.referenceId}</b>. SoGia sẽ xác nhận đã nhận trong 03 ngày làm việc.</p></div>}
        {state.kind === 'error' && <div className="complaint-feedback complaint-error" role="alert"><strong>Chưa gửi được yêu cầu</strong><p>Vui lòng kiểm tra thông tin và thử lại. Nếu vẫn gặp lỗi, gửi email tới <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></div>}
      </form>
      <aside className="complaint-contact"><h2>Thông tin liên hệ</h2><p>Nếu biểu mẫu không hoạt động, bạn có thể gửi yêu cầu qua email.</p><dl><div><dt>Đơn vị vận hành</dt><dd>{CONTACT_OPERATOR}</dd></div><div><dt>Email</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div><div><dt>Thời gian tiếp nhận</dt><dd>Thứ Hai đến thứ Sáu, 9:00–17:00 (GMT+7)</dd></div><div><dt>Xác nhận tiếp nhận</dt><dd>Trong 03 ngày làm việc</dd></div></dl><p>Thông tin bạn gửi chỉ được sử dụng để tiếp nhận và giải quyết yêu cầu. Xem <Link to="/chinh-sach-bao-mat">Chính sách quyền riêng tư</Link>.</p></aside>
    </div>
  </article>;
}
