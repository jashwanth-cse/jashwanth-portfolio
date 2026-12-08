import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, LockKeyhole, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Permission Denied | Jashwanth J',
  description: 'This portfolio route is unavailable.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <main className="permission-screen">
    <section className="permission-screen__panel" aria-labelledby="permission-title">
      <div className="permission-screen__icon" aria-hidden="true"><LockKeyhole size={34} strokeWidth={1.4} /></div>
      <p className="permission-screen__eyebrow">PORTFOLIO / ACCESS CONTROL</p>
      <h1 id="permission-title">Permission denied</h1>
      <p className="permission-screen__message">This destination is not available. Return to the portfolio to continue exploring.</p>
      <Link className="permission-screen__home" href="/"><ArrowLeft size={17} /> Return to portfolio</Link>
      <a className="permission-screen__contact" href="mailto:26jashwanth@gmail.com"><Mail size={13} /> Contact administrator</a>
    </section>
  </main>;
}
