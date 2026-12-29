'use client';
import { useEffect, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from 'react';
import { checkInquiry, inquirySubject, inquiryText, projectTypes, readInquiry, type Inquiry, type InquiryErrors } from '@/lib/inquiry';
import { site } from '@/lib/site';

type State = 'editing' | 'sending' | 'sent' | 'mail-opened' | 'failed';

/**
 * `delivery` is "server" when the site can send email itself. Otherwise the form prepares the message
 * and hands it to the visitor's own email application. It never claims that something was sent when it was not.
 */
export default function InquiryForm({ delivery }: { delivery: 'server' | 'email' }) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [state, setState] = useState<State>('editing');
  const [problem, setProblem] = useState('');
  const [draft, setDraft] = useState<Inquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const outcome = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
    const type = new URLSearchParams(window.location.search).get('type');
    const select = form.current?.elements.namedItem('type');
    if (type && select instanceof HTMLSelectElement && projectTypes.some((item) => item.value === type)) select.value = type;
  }, []);
  useEffect(() => { if (state !== 'editing' && state !== 'sending') outcome.current?.focus(); }, [state]);

  const read = () => readInquiry(Object.fromEntries(new FormData(form.current!)));
  const mailto = (inquiry: Inquiry) => `mailto:${site.email}?subject=${encodeURIComponent(inquirySubject(inquiry))}&body=${encodeURIComponent(inquiryText(inquiry))}`;

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const { name, value } = event.target as unknown as HTMLInputElement;
    const field = name as keyof Inquiry;
    if (!field || !value) return;
    setErrors((current) => ({ ...current, [field]: checkInquiry(read())[field] }));
  };
  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const field = (event.target as HTMLInputElement).name as keyof Inquiry;
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (state === 'sending') return;
    const inquiry = read();
    const found = checkInquiry(inquiry);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setDraft(inquiry);
    setCopied(false);
    if (delivery === 'email') {
      window.location.href = mailto(inquiry);
      setState('mail-opened');
      return;
    }
    setState('sending');
    try {
      const trap = (form.current?.elements.namedItem('fax') as HTMLInputElement).value;
      const response = await fetch('/api/inquiry/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...inquiry, fax: trap, elapsed: Date.now() - openedAt.current }),
      });
      if (response.ok) {
        form.current?.reset();
        setState('sent');
        return;
      }
      const answer = await response.json().catch(() => ({}));
      if (response.status === 422 && answer.errors) {
        setErrors(answer.errors);
        setState('editing');
        return;
      }
      setProblem(response.status === 429 ? 'Several messages arrived from your connection in a short time.' : 'The server could not deliver your message.');
      setState('failed');
    } catch {
      setProblem('The connection was interrupted.');
      setState('failed');
    }
  };

  const copy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`${inquirySubject(draft)}\n\n${inquiryText(draft)}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const field = (name: keyof Inquiry, label: string, control: (props: { id: string; name: string; 'aria-invalid'?: true; 'aria-describedby'?: string }) => ReactNode, optional = false) => (
    <div className="field">
      <label htmlFor={`inquiry-${name}`}>{label}{optional && <span> (optional)</span>}</label>
      {control({ id: `inquiry-${name}`, name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `inquiry-${name}-error` : undefined })}
      {errors[name] && <p className="field-error" id={`inquiry-${name}-error`}>{errors[name]}</p>}
    </div>
  );

  if (state === 'sent') {
    return (
      <div className="outcome" ref={outcome} tabIndex={-1} role="status">
        <h2>Your message was sent.</h2>
        <p>Thank you. I will reply to {draft?.email}.</p>
        <button type="button" className="action action-line" onClick={() => setState('editing')}>Write another message</button>
      </div>
    );
  }

  return (
    <form ref={form} className="inquiry" onSubmit={onSubmit} onBlur={onBlur} onInput={onInput} noValidate action={`mailto:${site.email}`} method="post" encType="text/plain" aria-label="Project inquiry">
      <div className="field-pair">
        {field('name', 'Full name', (props) => <input {...props} type="text" autoComplete="name" required maxLength={100} />)}
        {field('email', 'Email', (props) => <input {...props} type="email" autoComplete="email" required maxLength={200} />)}
      </div>
      <div className="field-pair">
        {field('type', 'Project type', (props) => (
          <select {...props} required defaultValue="">
            <option value="" disabled>Choose one</option>
            {projectTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
          </select>
        ))}
        {field('company', 'Company or organisation', (props) => <input {...props} type="text" autoComplete="organization" maxLength={120} />, true)}
      </div>
      {field('message', 'What do you need, and why now?', (props) => <textarea {...props} rows={7} required maxLength={5000} />)}
      <div className="field-pair">
        {field('budget', 'Budget range', (props) => <input {...props} type="text" maxLength={80} />, true)}
        {field('timeline', 'Desired timeline', (props) => <input {...props} type="text" maxLength={80} />, true)}
      </div>
      {field('website', 'Existing website', (props) => <input {...props} type="url" inputMode="url" autoComplete="url" maxLength={300} />, true)}
      <div className="trap" aria-hidden="true"><label>Fax<input type="text" name="fax" tabIndex={-1} autoComplete="off" /></label></div>

      <div className="inquiry-end">
        <button type="submit" className="action action-solid" aria-disabled={state === 'sending'}>
          {delivery === 'email' ? 'Prepare my email' : state === 'sending' ? 'Sending' : 'Send my message'}
        </button>
        <p>{delivery === 'email'
          ? 'This opens your email application with the message written out. You send it yourself, and nothing is stored here.'
          : 'Your details are used to answer you. They go to my mailbox and are not stored on this website.'}</p>
      </div>

      {(state === 'mail-opened' || state === 'failed') && draft && (
        <div className="outcome" ref={outcome} tabIndex={-1} role={state === 'failed' ? 'alert' : 'status'}>
          <h2>{state === 'failed' ? 'Your message was not sent.' : 'One step left: press send in your email application.'}</h2>
          <p>{state === 'failed' ? `${problem} Your text is still here. You can try again, or send it by email.` : 'If no window opened, copy the message and send it to me from any mailbox.'}</p>
          <p><strong>{site.email}</strong></p>
          <div className="actions">
            <a className="action action-line" href={mailto(draft)}>Open my email application</a>
            <button type="button" className="action action-line" onClick={copy}>{copied ? 'Message copied' : 'Copy the message'}</button>
          </div>
        </div>
      )}
    </form>
  );
}
