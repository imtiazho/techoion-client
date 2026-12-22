import { useState } from 'react';
import { Mail } from 'lucide-react';
import { api } from '../services/api';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function subscribe(event) {
    event.preventDefault();
    setBusy(true); setMessage('');
    try {
      await api.post('/newsletter', { email });
      setMessage('Your subscription has been recorded.');
      setEmail('');
    } catch {
      setMessage('Could not subscribe. Please check your email and try again.');
    } finally { setBusy(false); }
  }
  return <section className="newsletter">
    <div className="newsletter-copy"><span className="newsletter-icon"><Mail size={22} /></span><div><span className="eyebrow">TECHORION NEWSLETTER</span><h2>Get store updates</h2><p>Subscribe for product news and offers.</p></div></div>
    <form onSubmit={subscribe}><label className="sr-only" htmlFor="newsletter-email">Email address</label><div className="newsletter-input"><input id="newsletter-email" type="email" required value={email} placeholder="Your email address" onChange={event => setEmail(event.target.value)} /><button className="primary-button" disabled={busy}>{busy ? 'Subscribing…' : 'Subscribe'}</button></div><p role="status">{message}</p></form>
  </section>;
}
