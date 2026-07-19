'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'react-transition-group'; // Using Framer Motion instead for premium experience
import { motion as motionFramer } from 'framer-motion';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { Skeleton } from './ui/Skeleton';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  details: string[];
  svgPath: React.ReactNode;
}

const products: Product[] = [
  {
    id: '1',
    name: 'Langkah Klasik',
    category: 'Canvas Sneaker',
    price: 'Rp 389.000',
    description: 'Sneaker kanvas minimalis yang dirancang untuk kenyamanan aktivitas harian Anda dengan siluet klasik yang tak lekang oleh waktu.',
    details: [
      'Bahan kanvas premium 12oz tahan lama',
      'Insole ultra-empuk dengan teknologi Arch Support',
      'Outsole karet vulkanisir anti-slip',
      'Tersedia ukuran 38 - 44'
    ],
    svgPath: (
      <svg viewBox="0 0 400 250" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" rx="12" fill="#18181B" />
        {/* Shoe Silhouette */}
        <path d="M80 160 C120 160, 140 110, 180 110 C220 110, 260 140, 320 140 C340 140, 345 155, 340 165 C335 175, 310 180, 280 180 C220 180, 120 180, 80 180 C70 180, 65 170, 70 165 C73 160, 76 160, 80 160 Z" fill="#DBCFBC" opacity="0.85" />
        <path d="M80 170 L330 170 C335 170, 335 180, 330 180 L80 180 C75 180, 75 170, 80 170 Z" fill="#F3EFEA" />
        <circle cx="180" cy="125" r="4" fill="#121214" />
        <circle cx="200" cy="130" r="4" fill="#121214" />
        <circle cx="220" cy="135" r="4" fill="#121214" />
        <path d="M180 125 Q200 110 220 135" stroke="#121214" strokeWidth="2" strokeLinecap="round" />
        <path d="M120 140 L160 140" stroke="#121214" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    )
  },
  {
    id: '2',
    name: 'Langkah Urban',
    category: 'Streetwear Trainer',
    price: 'Rp 459.000',
    description: 'Perpaduan estetika modern perkotaan dengan kenyamanan maksimal. Sempurna untuk Anda yang dinamis dan berani tampil beda.',
    details: [
      'Kombinasi mesh bernapas & suede sintetis premium',
      'Midsole Phylon ringan dengan peredam kejut',
      'Sistem tali cepat (Quick-lace system)',
      'Tersedia ukuran 39 - 45'
    ],
    svgPath: (
      <svg viewBox="0 0 400 250" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" rx="12" fill="#18181B" />
        {/* Shoe Silhouette */}
        <path d="M90 155 C110 130, 150 90, 190 100 C230 110, 250 125, 310 125 C330 125, 335 140, 330 155 C320 170, 290 175, 260 175 C200 175, 130 175, 90 175 C80 175, 80 165, 90 155 Z" fill="#71717A" opacity="0.9" />
        <path d="M85 165 C120 165, 280 165, 325 165 C330 165, 330 175, 325 175 C280 175, 120 175, 85 175 C80 175, 80 165, 85 165 Z" fill="#C0B099" />
        <path d="M150 115 L170 145 M170 110 L190 140 M190 115 L210 135" stroke="#FAF8F5" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: '3',
    name: 'Langkah Senja',
    category: 'Daily Loafer',
    price: 'Rp 429.000',
    description: 'Kemudahan slip-on berbalut desain elegan. Cocok untuk acara semi-formal maupun santai di sore hari yang hangat.',
    details: [
      'Kulit sintetis microfiber berkualitas tinggi (Water-resistant)',
      'Konstruksi moccasin yang fleksibel',
      'Lapisan dalam lembut mencegah lecet',
      'Tersedia ukuran 38 - 44'
    ],
    svgPath: (
      <svg viewBox="0 0 400 250" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="250" rx="12" fill="#18181B" />
        {/* Shoe Silhouette */}
        <path d="M100 160 C120 155, 150 125, 180 125 C210 125, 270 140, 320 140 C335 140, 340 150, 335 160 C330 170, 310 172, 280 172 C220 172, 140 172, 100 172 C90 172, 90 165, 100 160 Z" fill="#42392E" opacity="0.95" />
        <path d="M95 168 L325 168 C330 168, 330 174, 325 174 L95 174 C90 174, 90 168, 95 168 Z" fill="#121214" />
        <path d="M170 128 C185 128, 195 135, 195 142" stroke="#DBCFBC" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
];

export default function ProductShowcase() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loadingImages, setLoadingImages] = useState<Record<string, boolean>>({
    '1': true,
    '2': true,
    '3': true,
  });

  const modalRef = useRef<HTMLDivElement>(null);

  // Focus Trap for Accessibility
  useEffect(() => {
    if (!selectedProduct) return;

    const modalElement = modalRef.current;
    if (!modalElement) return;

    const focusableElements = modalElement.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    // Store the element that had focus before opening the modal
    const previousFocusedElement = document.activeElement as HTMLElement;
    
    // Focus the first element (usually the close button)
    firstElement?.focus();

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      // Restore focus when modal closes
      previousFocusedElement?.focus();
    };
  }, [selectedProduct]);

  // Simulate image skeleton loading
  useEffect(() => {
    const timers = products.map(p => 
      setTimeout(() => {
        setLoadingImages(prev => ({ ...prev, [p.id]: false }));
      }, 600)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section id="koleksi" className="py-24 bg-charcoal-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charcoal-900 border border-charcoal-800 text-sand-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Koleksi Pilihan
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-sand-100 mb-6 leading-tight">
            Melangkah dengan Percaya Diri
          </h2>
          <p className="text-charcoal-200 text-lg leading-relaxed">
            Setiap pasang sepatu dirancang dengan ketelitian tinggi, menggabungkan kenyamanan ergonomis dengan estetika minimalis modern.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <motionFramer.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: parseInt(product.id) * 0.1 }}
              className="group bg-charcoal-900/40 border border-charcoal-800/60 rounded-2xl overflow-hidden hover:border-sand-400/30 transition-all duration-300 flex flex-col h-full"
            >
              {/* Product Image Container */}
              <div className="relative aspect-[4/3] bg-charcoal-900 flex items-center justify-center overflow-hidden p-6">
                {loadingImages[product.id] ? (
                  <Skeleton className="absolute inset-0 w-full h-full" />
                ) : (
                  <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                    {product.svgPath}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-semibold uppercase tracking-wider text-sand-400 mb-2">
                  {product.category}
                </span>
                <h3 className="font-serif text-2xl font-bold text-sand-100 mb-2">
                  {product.name}
                </h3>
                <p className="text-charcoal-200 text-sm mb-6 line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-charcoal-800/50">
                  <span className="font-sans font-bold text-lg text-sand-300">
                    {product.price}
                  </span>
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sand-400 hover:text-sand-200 transition-colors focus:outline-none focus:underline"
                    aria-label={`Lihat detail ${product.name}`}
                  >
                    Detail <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motionFramer.div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motionFramer.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-charcoal-950/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motionFramer.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className="relative w-full max-w-2xl bg-charcoal-900 border border-charcoal-800 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-charcoal-950/50 text-charcoal-200 hover:text-sand-300 hover:bg-charcoal-800/50 transition-all z-20"
                aria-label="Tutup detail produk"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* SVG Image */}
                <div className="bg-charcoal-950 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-charcoal-800">
                  <div className="w-full max-w-[280px]">
                    {selectedProduct.svgPath}
                  </div>
                </div>

                {/* Details */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-sand-400">
                      {selectedProduct.category}
                    </span>
                    <h3 id="modal-title" className="font-serif text-3xl font-bold text-sand-100 mt-1 mb-3">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-charcoal-200 text-sm leading-relaxed mb-6">
                      {selectedProduct.description}
                    </p>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-sand-300 mb-3">
                      Spesifikasi Produk:
                    </h4>
                    <ul className="space-y-2 mb-6">
                      {selectedProduct.details.map((detail, index) => (
                        <li key={index} className="text-xs text-charcoal-200 flex items-start gap-2">
                          <span className="text-sand-400 mt-0.5">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-charcoal-800">
                    <span className="font-sans font-bold text-xl text-sand-300">
                      {selectedProduct.price}
                    </span>
                    <a
                      href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '628123456789'}?text=Halo%20Langkah%20Kaki,%20saya%20tertarik%20dengan%20produk%20${encodeURIComponent(selectedProduct.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-2.5 bg-sand-400 hover:bg-sand-500 text-charcoal-950 font-semibold rounded-lg transition-colors text-sm"
                    >
                      Pesan Sekarang
                    </a>
                  </div>
                </div>
              </div>
            </motionFramer.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}