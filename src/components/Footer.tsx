import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '628123456789';

  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-900 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="flex flex-col space-y-4">
            <span className="font-serif text-xl font-bold text-sand-100">Langkah Kaki</span>
            <p className="text-charcoal-200 text-sm max-w-xs leading-relaxed">
              Merek sepatu lokal premium yang menggabungkan kenyamanan maksimal dengan desain minimalis modern.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-sand-400">Navigasi</span>
            <a href="#beranda" className="text-sm text-charcoal-200 hover:text-sand-300 transition-colors w-fit">Beranda</a>
            <a href="#tentang" className="text-sm text-charcoal-200 hover:text-sand-300 transition-colors w-fit">Tentang Kami</a>
            <a href="#koleksi" className="text-sm text-charcoal-200 hover:text-sand-300 transition-colors w-fit">Koleksi</a>
            <a href="#kontak" className="text-sm text-charcoal-200 hover:text-sand-300 transition-colors w-fit">Hubungi Kami</a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-sand-400">Hubungi Kami</span>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-charcoal-200 hover:text-sand-300 transition-colors w-fit"
            >
              WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-sm text-charcoal-200">Email: info@langkahkaki.id</span>
            <span className="text-sm text-charcoal-200">Bandung, Jawa Barat, Indonesia</span>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-charcoal-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-charcoal-300 text-center md:text-left">
            © {currentYear} Langkah Kaki. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <p className="text-xs text-charcoal-300 text-center md:text-right">
            Dibuat dengan bangga di Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}