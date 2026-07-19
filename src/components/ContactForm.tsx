'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Terjadi kesalahan saat mengirim pesan.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message || 'Koneksi gagal. Silakan coba lagi.');
    }
  };

  return (
    <section id="kontak" className="py-24 bg-charcoal-900/30 border-t border-charcoal-900 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-4xl font-bold text-sand-100 mb-4">
            Hubungi Kami
          </h2>
          <p className="text-charcoal-200">
            Punya pertanyaan mengenai produk, ukuran, atau pemesanan khusus? Tim kami siap membantu Anda mewujudkan langkah terbaik Anda.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-8 md:p-12 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-charcoal-200 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                minLength={2}
                value={formData.name}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap Anda"
                className="w-full px-4 py-3 bg-charcoal-950 border border-charcoal-800 rounded-lg text-charcoal-100 placeholder-charcoal-400 focus:border-sand-400 focus:ring-1 focus:ring-sand-400 transition-all text-sm"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-charcoal-200 mb-2">
                Alamat Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                className="w-full px-4 py-3 bg-charcoal-950 border border-charcoal-800 rounded-lg text-charcoal-100 placeholder-charcoal-400 focus:border-sand-400 focus:ring-1 focus:ring-sand-400 transition-all text-sm"
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-charcoal-200 mb-2">
                Pesan Anda
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                minLength={10}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tuliskan pesan atau pertanyaan Anda secara detail..."
                className="w-full px-4 py-3 bg-charcoal-950 border border-charcoal-800 rounded-lg text-charcoal-100 placeholder-charcoal-400 focus:border-sand-400 focus:ring-1 focus:ring-sand-400 transition-all text-sm resize-none"
              />
            </div>

            {/* Status Notifications */}
            {status === 'success' && (
              <div className="flex items-center gap-3 p-4 bg-emerald-950/40 border border-emerald-800/60 rounded-lg text-emerald-200 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda melalui email.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="flex items-center gap-3 p-4 bg-rose-950/40 border border-rose-800/60 rounded-lg text-rose-200 text-sm">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-sand-400 hover:bg-sand-500 disabled:bg-charcoal-800 disabled:text-charcoal-400 text-charcoal-950 font-bold rounded-lg transition-all text-sm"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Mengirim Pesan...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Kirim Pesan
                </>
              )}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}