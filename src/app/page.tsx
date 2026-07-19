'use client';

import { ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductShowcase from '@/components/ProductShowcase';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <div id="beranda" className="pt-20 overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-charcoal-950 py-20">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sand-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-charcoal-800/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charcoal-900 border border-charcoal-800 text-sand-400 text-xs font-semibold tracking-wider uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" /> 100% Produk Lokal Premium
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl font-bold text-sand-100 leading-tight"
            >
              Langkah Nyata, <br />
              <span className="text-sand-400">Karya Lokal</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-charcoal-200 text-lg md:text-xl max-w-xl leading-relaxed"
            >
              Menghadirkan kenyamanan premium dalam setiap langkah Anda. Dibuat oleh pengrajin lokal terbaik dengan material pilihan dan desain minimalis modern.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#koleksi"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-sand-400 hover:bg-sand-500 text-charcoal-950 font-bold rounded-lg transition-colors text-base shadow-lg shadow-sand-400/10"
              >
                Lihat Koleksi <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#tentang"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent hover:bg-charcoal-900 text-sand-200 hover:text-sand-100 border border-charcoal-800 hover:border-charcoal-700 font-bold rounded-lg transition-colors text-base"
              >
                Tentang Kami
              </a>
            </motion.div>
          </div>

          {/* Hero Visual (Minimalist Geometric Design representing a shoe box or premium packaging) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[380px] aspect-square bg-charcoal-900 border border-charcoal-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-sand-400/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-sand-400/20 transition-all duration-500" />
              
              <div className="flex justify-between items-start">
                <span className="font-serif text-lg font-bold text-sand-300">LK</span>
                <span className="text-[10px] tracking-widest uppercase text-sand-400">Edisi Terbatas</span>
              </div>

              {/* Minimalist Shoe SVG Graphic */}
              <div className="my-auto flex justify-center items-center">
                <svg viewBox="0 0 200 120" className="w-full max-w-[240px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 80 C40 80, 60 40, 100 40 C140 40, 160 65, 180 65 C190 65, 192 75, 188 82 C184 88, 170 90, 150 90 C110 90, 50 90, 20 90 C15 90, 12 85, 15 82 C17 80, 18 80, 20 80 Z" fill="#DBCFBC" opacity="0.9" />
                  <path d="M18 85 L182 85 C185 85, 185 90, 182 90 L18 90 C15 90, 15 85, 18 85 Z" fill="#F3EFEA" />
                </svg>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-charcoal-300">Nama Model</p>
                  <p className="text-sm font-bold text-sand-100">Langkah Klasik</p>
                </div>
                <p className="text-sm font-bold text-sand-300">Rp 389.000</p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ABOUT / FEATURES SECTION */}
      <section id="tentang" className="py-24 bg-charcoal-900/20 border-t border-charcoal-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Text */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-sand-100 leading-tight">
                Mengapa Memilih Langkah Kaki?
              </h2>
              <p className="text-charcoal-200 text-lg leading-relaxed">
                Kami percaya bahwa sepatu yang baik tidak hanya menunjang penampilan, tetapi juga menjaga kesehatan kaki Anda. Setiap pasang sepatu Langkah Kaki dibuat dengan penuh dedikasi oleh pengrajin lokal berpengalaman.
              </p>
              <p className="text-charcoal-200 text-lg leading-relaxed">
                Dengan memadukan material berkualitas tinggi dan riset ergonomis mendalam, kami menghadirkan alas kaki yang ringan, empuk, dan tahan lama untuk menemani setiap petualangan Anda.
              </p>
            </div>

            {/* Right Column: Features Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 bg-charcoal-900 border border-charcoal-800 rounded-2xl space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sand-400/10 flex items-center justify-center text-sand-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-sand-100">Garansi Kualitas</h3>
                <p className="text-charcoal-200 text-sm leading-relaxed">
                  Setiap pasang sepatu melewati proses kontrol kualitas yang ketat untuk memastikan kesempurnaan jahitan dan ketahanan sol.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 bg-charcoal-900 border border-charcoal-800 rounded-2xl space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sand-400/10 flex items-center justify-center text-sand-400">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-sand-100">Kenyamanan Maksimal</h3>
                <p className="text-charcoal-200 text-sm leading-relaxed">
                  Insole khusus yang dirancang mengikuti kontur kaki Anda, memberikan kenyamanan ekstra meskipun digunakan seharian penuh.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <ProductShowcase />

      {/* CONTACT FORM */}
      <ContactForm />

    </div>
  );
}