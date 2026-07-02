'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const upd = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://formspree.io/f/mojopqpw', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm({ name: '', email: '', phone: '', message: '' });
        setSent(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data?.errors?.[0]?.message ?? 'A apărut o eroare. Vă rugăm încercați din nou.');
      }
    } catch {
      setError('A apărut o eroare. Vă rugăm încercați din nou.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-6">
        <div className="w-14 h-14 flex items-center justify-center" style={{ border: '1px solid rgba(201,162,86,0.4)' }}>
          <span style={{ color: '#C9A256', fontSize: '1.2rem' }}>✓</span>
        </div>
        <div>
          <p className="text-2xl mb-2" style={{ fontFamily: 'var(--font-playfair), serif', color: '#ECE7DF' }}>
            Your message has been sent successfully.
          </p>
          <p style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', color: '#8A7A6A', fontSize: '1.05rem' }}>
            We'll get back to you as soon as possible.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        <F label="Nume *" id="name" name="name" value={form.name} onChange={upd} ph="Numele dvs." required />
        <F label="Telefon" id="phone" name="phone" type="tel" value={form.phone} onChange={upd} ph="+40 xxx xxx xxx" />
      </div>
      <F label="Email *" id="email" name="email" type="email" value={form.email} onChange={upd} ph="email@exemplu.ro" required />

      <div>
        <label
          htmlFor="message"
          className="block tracking-[0.2em] uppercase mb-3"
          style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.7)' }}
        >
          Mesaj *
        </label>
        <textarea
          id="message" name="message" required rows={5}
          value={form.message} onChange={upd}
          placeholder="Solicitare rezervare sau mesaj..."
          className="inp resize-none"
          style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '1rem' }}
        />
      </div>

      {error && (
        <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '0.95rem', color: '#C17A6A' }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-gold self-start text-[11px] tracking-[0.22em] uppercase px-10 py-4 font-semibold"
        style={{ fontFamily: 'var(--font-lato), sans-serif', opacity: loading ? 0.7 : 1 }}
      >
        {loading ? 'Se trimite...' : 'Trimite Mesajul'}
      </button>
    </form>
  );
}

function F({ label, id, name, type = 'text', value, onChange, ph, required = false }: {
  label: string; id: string; name: string; type?: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ph: string; required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block tracking-[0.2em] uppercase mb-3"
        style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.7)' }}
      >
        {label}
      </label>
      <input
        id={id} name={name} type={type} required={required}
        value={value} onChange={onChange} placeholder={ph}
        className="inp"
        style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '1rem' }}
      />
    </div>
  );
}
