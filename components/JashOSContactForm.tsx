'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolio } from '@/content/portfolio';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.length < 2) { setErrorMessage('Name must be at least 2 characters long.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErrorMessage('Please enter a valid email address.'); return; }
    if (!message.trim()) { setErrorMessage('Please enter a message.'); return; }
    setErrorMessage('');
    setStatus('submitting');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: '7c06c093-a854-4550-b053-b0f2580019e8', name, email, message }),
      });
      const result = await response.json();
      if (!mounted.current) return;
      if (result.success) {
        setStatus('success'); setName(''); setEmail(''); setMessage('');
      } else {
        setStatus('error'); setErrorMessage(result.message || 'Something went wrong.');
      }
    } catch {
      if (!mounted.current) return;
      setStatus('error'); setErrorMessage('Failed to send message. Please try again.');
    }
  };

  return <form className="os-form" onSubmit={submit}>
    <div className="os-form__row">
      <label>Your Name<input required type="text" autoComplete="name" value={name} onChange={event => setName(event.target.value)} placeholder="John Doe" /></label>
      <label>Your Email<input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="john@example.com" /></label>
    </div>
    <label>Your Message<textarea required rows={6} value={message} onChange={event => setMessage(event.target.value)} placeholder="How can I help you?" /></label>
    <div className="os-form__actions">
      <button type="button" className="os-chip" onClick={() => setMessage(portfolio.contact.autofill)}>Interested In Hiring!</button>
      {message.length > 0 && <button type="button" className="os-chip" onClick={() => setMessage('')}>Clear Message</button>}
    </div>
    {errorMessage && <p className="os-form__error" role="alert">{errorMessage}</p>}
    {status === 'success' && <p className="os-form__success" role="status">Message sent successfully! I will get back to you soon.</p>}
    <button className="os-primary" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending...' : 'Send Message'}</button>
  </form>;
}
