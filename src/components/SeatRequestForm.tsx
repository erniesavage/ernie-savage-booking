'use client';
// src/components/SeatRequestForm.tsx — presenters/agents ask for a seat at the Jan 15 show (celebratenilsson.com/presenters)
import { useState } from 'react';

const SHOW_LABEL = 'Friday, January 15, 2027 · Michiko Studios';

export default function SeatRequestForm() {
  const [f, setF] = useState({ name: '', email: '', organization: '', seats: '1', note: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [msg, setMsg] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    if (!f.name.trim()) return fail('Enter your name.');
    if (!f.email.trim()) return fail('Enter an email address so we can confirm your seat.');
    setStatus('sending');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'seat',
          name: f.name,
          email: f.email,
          organization: f.organization,
          format: 'Seat request — Jan 15',
          dateWindow: SHOW_LABEL,
          message: `Seats: ${f.seats}${f.note.trim() ? `\n\n${f.note.trim()}` : ''}`,
          source: typeof window !== 'undefined' ? window.location.hostname : 'unknown',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Something went wrong.');
      setStatus('ok');
      setMsg('Got it. Your seat is held; a confirmation is on its way to your inbox. See you January 15.');
    } catch (err: any) {
      fail(err?.message || 'Something went wrong. Try again in a moment.');
    }
  }
  function fail(m: string) { setStatus('err'); setMsg(m); }

  if (status === 'ok') return <p className="cn-msg ok" role="status">{msg}</p>;

  return (
    <form className="cn-form" onSubmit={submit} noValidate>
      <div className="cn-field"><label htmlFor="st-name">Name</label>
        <input id="st-name" type="text" autoComplete="name" value={f.name} onChange={set('name')} /></div>
      <div className="cn-field"><label htmlFor="st-email">Email</label>
        <input id="st-email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set('email')} /></div>
      <div className="cn-field"><label htmlFor="st-org">Organization</label>
        <input id="st-org" type="text" autoComplete="organization" value={f.organization} onChange={set('organization')} /></div>
      <div className="cn-field"><label htmlFor="st-seats">Seats</label>
        <select id="st-seats" value={f.seats} onChange={set('seats')}>
          {['1', '2', '3', '4'].map((n) => <option key={n} value={n}>{n}</option>)}
        </select></div>
      <div className="cn-field"><label htmlFor="st-note">Anything else (optional)</label>
        <textarea id="st-note" rows={3} value={f.note} onChange={set('note')} placeholder="Who you're bringing, or what you're looking for." /></div>
      <button className="cn-btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request a seat'}
      </button>
      {msg && <p className={`cn-msg ${status === 'err' ? 'err' : 'ok'}`} role="status">{msg}</p>}
    </form>
  );
}
