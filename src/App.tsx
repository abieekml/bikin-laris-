/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Search, 
  BarChart3, 
  Camera, 
  Settings, 
  ChevronRight, 
  ChevronLeft, 
  X,
  CheckCircle2,
  AlertCircle,
  FileText,
  Upload,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Zap,
  Award,
  Check,
  Store,
  Users,
  TrendingUp,
  Briefcase,
  Layers,
  HeartHandshake,
  Star,
  Quote,
  Plus,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import qrisImg from './assets/qris.jpeg';
import videoBayar from './assets/video-pembayaran.mp4';

// --- BRAND LOGO MONOGRAM ---
export const BikinLarisOfficialLogo = ({ 
  theme = "light", 
  size = "md" 
}: { 
  theme?: "light" | "dark"; 
  size?: "sm" | "md" | "lg";
}) => {
  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-charcoal";
  const barBg = isDark ? "bg-[#1A1A1A]" : "bg-white";
  const subtextColor = isDark ? "text-slate-400" : "text-slate-500";

  // Configure sizes dynamically
  const dimensions = {
    sm: {
      monoSize: "text-2xl",
      barPad: "py-[0.5px]",
      barText: "text-[5px] tracking-[0.16em]",
      subText: "text-[4.5px] tracking-[0.45em] pl-[0.45em]",
      subGap: "mt-[1px]",
      width: "w-10",
      letterSpacing: "-0.05em",
      barWidth: "w-[125%]"
    },
    md: {
      monoSize: "text-4xl",
      barPad: "py-[1px]",
      barText: "text-[7.5px] tracking-[0.18em]",
      subText: "text-[6px] tracking-[0.52em] pl-[0.52em]",
      subGap: "mt-[2px]",
      width: "w-16",
      letterSpacing: "-0.06em",
      barWidth: "w-[120%]"
    },
    lg: {
      monoSize: "text-6xl",
      barPad: "py-[2px]",
      barText: "text-[11px] tracking-[0.2em]",
      subText: "text-[8px] tracking-[0.55em] pl-[0.55em]",
      subGap: "mt-[4px]",
      width: "w-24",
      letterSpacing: "-0.07em",
      barWidth: "w-[115%]"
    }
  }[size];

  return (
    <div className={`inline-flex flex-col items-center justify-center select-none ${dimensions.width} shrink-0`}>
      <div className="relative flex flex-col items-center justify-center leading-none">
        {/* Giant Monogram BL */}
        <div 
          className={`font-serif font-black ${dimensions.monoSize} ${textColor} flex items-center justify-center`}
          style={{ 
            fontFamily: "'Bodoni Moda', 'Playfair Display', Georgia, serif",
            lineHeight: '0.85',
            letterSpacing: dimensions.letterSpacing,
            fontWeight: 900
          }}
        >
          <span>B</span>
          <span className="-ml-[1px]">L</span>
        </div>

        {/* Horizontal cutout bar in the middle */}
        <div 
          className={`absolute ${dimensions.barWidth} ${dimensions.barPad} ${barBg} flex items-center justify-center`}
          style={{ 
            top: '41%', 
            transform: 'translateY(-50%)',
          }}
        >
          <span 
            className={`font-black ${dimensions.barText} ${textColor} uppercase`}
            style={{ 
              fontFamily: "'Poppins', sans-serif",
              lineHeight: '1'
            }}
          >
            BIKIN LARIS
          </span>
        </div>
      </div>

      {/* Subtitle DIGITAL at the bottom */}
      <div className={dimensions.subGap}>
        <span 
          className={`font-medium ${dimensions.subText} ${subtextColor} uppercase block`}
          style={{ 
            fontFamily: "'Poppins', sans-serif",
            lineHeight: '1'
          }}
        >
          DIGITAL
        </span>
      </div>
    </div>
  );
};

// --- CONFIG & CONSTANTS ---
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz9UaSB-ae1z-94Ivt9w9ZwYyA0_pIkDmbg0arMYhGsMxSDHITjXjPNkVDIZ0D_iRgYEg/exec';
const WA_NUMBER = '6281919573190';

type SkalaUMKM = 'UMKM Mikro' | 'UMKM Kecil' | 'UMKM Menengah';

const HARGA_LAYANAN: Record<string, Record<SkalaUMKM, number>> = {
  "Pendaftaran usaha di Google Maps": { "UMKM Mikro": 150000, "UMKM Kecil": 200000, "UMKM Menengah": 300000 },
  "Optimasi profil Google Maps": { "UMKM Mikro": 200000, "UMKM Kecil": 300000, "UMKM Menengah": 500000 },
  "Upload foto bisnis": { "UMKM Mikro": 100000, "UMKM Kecil": 200000, "UMKM Menengah": 300000 },
  "Maintenance Profil Google UMKM": { "UMKM Mikro": 200000, "UMKM Kecil": 400000, "UMKM Menengah": 500000 }
};

interface FormData {
  nama: string;
  wa: string;
  usaha: string;
  jenis: string;
  jenisLain: string;
  skala: SkalaUMKM | '';
  alamat: string;
  sudahMaps: string;
  layanan: string[];
  layananLain: string;
  tujuan: string[];
  tujuanLain: string;
  jadwal: string;
  jadwalLain: string;
  bersedia: string;
  catatan: string;
}

const initialFormData: FormData = {
  nama: '',
  wa: '',
  usaha: '',
  jenis: '',
  jenisLain: '',
  skala: '',
  alamat: '',
  sudahMaps: '',
  layanan: [],
  layananLain: '',
  tujuan: [],
  tujuanLain: '',
  jadwal: '',
  jadwalLain: '',
  bersedia: '',
  catatan: '',
};

// --- HELPER FUNCTIONS ---
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string>('');

  // Custom testimonials states
  const [customTestimonials, setCustomTestimonials] = useState<Array<{
    name: string;
    role: string;
    sectors: string;
    scale: string;
    text: string;
    rating?: number;
  }>>(() => {
    try {
      const saved = localStorage.getItem('bikinlaris_custom_testimonials');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isTestiModalOpen, setIsTestiModalOpen] = useState(false);
  const [newTesti, setNewTesti] = useState({
    name: '',
    role: '',
    sectors: '',
    scale: 'Skala Mikro',
    text: '',
    rating: 5,
  });

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTesti.name || !newTesti.role || !newTesti.sectors || !newTesti.text) {
      alert('Mohon lengkapi semua data testimoni Anda.');
      return;
    }

    const updated = [{ ...newTesti }, ...customTestimonials];
    setCustomTestimonials(updated);
    try {
      localStorage.setItem('bikinlaris_custom_testimonials', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to save testimonial to localStorage', err);
    }

    // Reset and close modal
    setNewTesti({
      name: '',
      role: '',
      sectors: '',
      scale: 'Skala Mikro',
      text: '',
      rating: 5,
    });
    setIsTestiModalOpen(false);
  };

  const handleRemoveCustomTestimonial = (indexToRemove: number) => {
    const updated = customTestimonials.filter((_, idx) => idx !== indexToRemove);
    setCustomTestimonials(updated);
    try {
      localStorage.setItem('bikinlaris_custom_testimonials', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to update localStorage', err);
    }
  };

  // Landing page interactive state
  const [selectedScale, setSelectedScale] = useState<SkalaUMKM>('UMKM Mikro');
  const [selectedIndustry, setSelectedIndustry] = useState<'fnb' | 'retail' | 'jasa'>('fnb');
  const [priceSectionTab, setPriceSectionTab] = useState<'rekomendasi' | 'pricelist'>('rekomendasi');
  const [billingCycle, setBillingCycle] = useState<'satuan' | 'bundling'>('satuan');
  const [recommendationScale, setRecommendationScale] = useState<SkalaUMKM>('UMKM Mikro');

  const configuratorRef = useRef<HTMLDivElement>(null);
  const previewBoardRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const testimoniRef = useRef<HTMLDivElement>(null);

  // Auto-scrolling helper
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Maps scale configuration solutions to render dynamically
  const scaleSolutions: Record<SkalaUMKM, {
    sectors: string;
    stack: string[];
    description: string;
    benefits: string[];
    estSetup: string;
    defaultServices: string[];
  }> = {
    'UMKM Mikro': {
      sectors: 'Kelontong, Warung Makanan, Laundry, Lapak Mandiri',
      stack: ['WhatsApp Business', 'QRIS Statis', 'Google Drive (Penyimpanan Nota)'],
      description: 'Didesain khusus untuk operasional perseorangan atau keluarga. Fokus pada kemudahan bertransaksi, pencatatan pembayaran instan tanpa kertas, serta pengelolaan arsip nota digital bebas hilang.',
      benefits: [
        'Menerima pembayaran digital dari e-wallet & m-banking lewat satu kode QRIS',
        'Penyimpanan foto nota fisik otomatis terstruktur di Google Drive Cloud',
        'Profil WhatsApp Business terverifikasi untuk respon instan ke pelanggan'
      ],
      estSetup: '24 Jam',
      defaultServices: ['Pendaftaran usaha di Google Maps']
    },
    'UMKM Kecil': {
      sectors: 'Kafe Kontemporer, Bengkel, Konveksi, Butik, Apotek',
      stack: ['Odoo POS (Point of Sales)', 'Google Sheets (Inventaris Terpusat)', 'Printer Thermal Bluetooth'],
      description: 'Langkah akselerasi untuk tim berukuran 1-5 karyawan. Mengintegrasikan mesin kasir POS modern, printer thermal fisik, dan master stock otomatis menggunakan Google Sheets agar persediaan barang selalu terpantau.',
      benefits: [
        'Sistem kasir digital (POS) handal dengan struk thermal fisik profesional',
        'Database inventaris barang sinkron otomatis ke spreadsheet Google Sheets',
        'Manajemen kas harian yang mudah divalidasi oleh pemilik usaha kapan saja'
      ],
      estSetup: '2-3 Hari Kerja',
      defaultServices: ['Pendaftaran usaha di Google Maps', 'Optimasi profil Google Maps']
    },
    'UMKM Menengah': {
      sectors: 'Manufaktur Lokal, Distributor, Retail Multi-cabang, Toko Grosir',
      stack: ['Odoo ERP (Purchase, Sales, Inventory)', 'Google Workspace Terintegrasi', 'Sistem Laporan Otomatis'],
      description: 'Sistem komprehensif bagi bisnis berkembang dengan 5+ karyawan. ERP Odoo yang dioptimasi penuh mengontrol siklus pengadaan (Purchasing), penjualan (Sales), persediaan gudang (Inventory), hingga kolaborasi tim via Google Workspace.',
      benefits: [
        'Kontrol multi-gudang dan otomatisasi purchase order ke penyuplai',
        'Laporan laba rugi bulanan dan rekonsiliasi stok real-time',
        'Dokumen kolaboratif terlindungi dengan email bisnis Google Workspace profesional (@usahaanda.com)'
      ],
      estSetup: '5-7 Hari Kerja',
      defaultServices: ['Pendaftaran usaha di Google Maps', 'Optimasi profil Google Maps', 'Upload foto bisnis', 'Maintenance Profil Google UMKM']
    }
  };

  const handleOpenForm = (jasa?: string) => {
    setFormData({
      ...initialFormData,
      layanan: jasa ? [jasa] : [],
    });
    setFile(null);
    setFileBase64('');
    setCurrentStep(1);
    setSubmitStatus('idle');
    setIsModalOpen(true);
  };

  // Launch pre-configured package based on configurator selection
  const handleApplyConfiguredSolution = (scale: SkalaUMKM) => {
    const solution = scaleSolutions[scale];
    setFormData({
      ...initialFormData,
      skala: scale,
      layanan: solution.defaultServices,
      tujuan: ['Mudah Ditemukan Pelanggan', 'Meningkatkan Penjualan']
    });
    setFile(null);
    setFileBase64('');
    setCurrentStep(1);
    setSubmitStatus('idle');
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        alert('File terlalu besar! Maksimal 10MB.');
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setFileBase64(base64);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    setIsSubmitting(true);
    
    try {
      const payload = {
        ...formData,
        timestamp: new Date().toLocaleString('id-ID'),
        fileBase64,
        fileName: file.name,
        fileType: file.type,
        layanan: formData.layanan.join(', ') + (formData.layananLain ? `, ${formData.layananLain}` : ''),
        tujuan: formData.tujuan.join(', ') + (formData.tujuanLain ? `, ${formData.tujuanLain}` : ''),
        jenis: formData.jenis === 'Lainnya' ? formData.jenisLain : formData.jenis,
        jadwal: formData.jadwal === 'Lainnya' ? formData.jadwalLain : formData.jadwal,
        status: 'Menunggu Konfirmasi',
        wa: `+62${formData.wa.replace(/^0/, '')}`,
        totalHarga: formData.layanan.reduce((acc, curr) => {
          if (formData.skala && HARGA_LAYANAN[curr]) {
            return acc + HARGA_LAYANAN[curr][formData.skala as SkalaUMKM];
          }
          return acc;
        }, 0)
      };

      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.status === 'ok') {
        setSubmitStatus('success');
        setCurrentStep(5);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateTotal = () => {
    return formData.layanan.reduce((acc, curr) => {
      if (formData.skala && HARGA_LAYANAN[curr]) {
        return acc + HARGA_LAYANAN[curr][formData.skala as SkalaUMKM];
      }
      return acc;
    }, 0);
  };

  return (
    <div className="min-h-screen bg-white text-charcoal font-sans selection:bg-accent/30 overflow-x-hidden">
      
      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-slate-100 px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 lg:gap-10 xl:gap-14">
            <div className="flex items-center gap-3">
              <BikinLarisOfficialLogo theme="light" size="sm" />
              <div>
                <span className="font-display font-black text-lg tracking-tight text-charcoal">BikinLaris</span>
                <span className="text-accent font-black text-lg">.</span>
                <span className="text-xs uppercase tracking-widest font-black text-slate-400 block -mt-1.5">Digital</span>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-3 lg:gap-6 xl:gap-8 text-sm font-bold text-slate-600">
              <button onClick={() => scrollToSection(aboutRef)} className="hover:text-charcoal transition-colors cursor-pointer">Tentang Kami</button>
              <button onClick={() => scrollToSection(configuratorRef)} className="hover:text-charcoal transition-colors cursor-pointer">Teknologi Pendukung</button>
              <a href="#mengapa-kami" className="hover:text-charcoal transition-colors text-nowrap">Keunggulan</a>
              <a href="#solusi-industri" className="hover:text-charcoal transition-colors text-nowrap">Solusi Industri</a>

              <button onClick={() => scrollToSection(testimoniRef)} className="hover:text-charcoal transition-colors cursor-pointer text-nowrap">Testimoni</button>
            </nav>
          </div>

          <button 
            onClick={() => scrollToSection(configuratorRef)} 
            className="bg-accent hover:bg-accent-hover active:scale-95 text-charcoal text-xs font-black px-6 py-3 rounded-xl transition-all shadow-md shadow-accent/10 flex items-center gap-2 shrink-0"
          >
            Cek Solusi Anda <ArrowRight size={14} className="stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative bg-white pt-16 pb-24 px-6 overflow-hidden border-b border-slate-50">
        {/* Subtle gray network graphic pattern overlays */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#1A1A1A 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* SVG thin lines bridge graphics */}
        <svg className="absolute right-0 top-1/4 w-1/3 h-1/2 text-slate-100 stroke-current opacity-60 hidden lg:block pointer-events-none" viewBox="0 0 400 400" fill="none">
          <path d="M50,100 Q150,50 250,150 T350,300" strokeWidth="1.5" strokeDasharray="5,5" />
          <path d="M10,200 Q180,120 280,280 T390,100" strokeWidth="1" />
          <circle cx="250" cy="150" r="4" fill="#FFCC00" />
          <circle cx="150" cy="50" r="3" fill="#1A1A1A" />
        </svg>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full text-xs font-bold text-slate-600">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>Mitra Transformasi Digital UMKM #1</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.1] tracking-tight">
              Teknologi Tepat Guna untuk Tarik Kendali <span className="bg-gradient-to-r from-charcoal via-slate-800 to-slate-900 bg-clip-text text-transparent">Operasional Usaha Anda.</span>
            </h1>

            <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-2xl">
              Kami mengurasi dan menyederhanakan perangkat lunak kelas dunia (<strong>Odoo, Google Workspace, QRIS</strong>) agar pas dengan skala dan anggaran bisnis Anda. Tanpa ribet, langsung pakai.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button 
                onClick={() => scrollToSection(configuratorRef)}
                className="bg-accent hover:bg-accent-hover text-charcoal font-black text-sm px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 transition-all text-center flex items-center justify-center gap-3 cursor-pointer"
              >
                Cek Kebutuhan Teknologi Anda
                <ArrowRight size={18} className="stroke-[2.5]" />
              </button>
              
              <a 
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo BikinLaris! 👋 Saya membaca web Anda tentang teknologi tepat guna Odoo/Google untuk UMKM. Boleh tanya-tanya?')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-slate-200 hover:border-charcoal hover:bg-slate-50 text-charcoal font-bold text-sm px-8 py-5 rounded-2xl transition-all text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} className="text-green-500" />
                Hubungi Pamong Asuh
              </a>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-slate-100">
              <div>
                <p className="font-display font-black text-2xl text-charcoal">500+</p>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">UMKM Terbantu</p>
              </div>
              <div>
                <p className="font-display font-black text-2xl text-charcoal">99.4%</p>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Tingkat Kepuasan</p>
              </div>
              <div>
                <p className="font-display font-black text-2xl text-charcoal">0 Rupiah</p>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Biaya Dev Ops</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Decorative yellow backplate shape */}
              <div className="absolute inset-0 bg-accent rounded-[32px] rotate-3 transform translate-x-3 translate-y-3 pointer-events-none" />
              
              {/* Main image of smiling business owners */}
              <div className="relative rounded-[32px] overflow-hidden border-4 border-charcoal bg-slate-100 shadow-2xl aspect-[4/5] object-cover">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800" 
                  alt="Pelaku UMKM Tersenyum" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
                
                {/* Floating tags */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 shadow-xl flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-green-500 flex items-center justify-center text-white">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Sertifikat GBP</p>
                    <p className="text-xs font-black text-charcoal">Verified Google Maps</p>
                  </div>
                </div>

                <div className="absolute bottom-6 right-6 bg-charcoal/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 shadow-xl flex items-center gap-3 text-white">
                  <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-charcoal">
                    <Zap size={16} className="fill-charcoal" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Sistem POS</p>
                    <p className="text-xs font-black text-white">Odoo & Sheets Ready</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILIHAN LAYANAN TERPISAH */}
      <section id="layanan" className="py-24 px-6 bg-slate-50 relative border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[3px] font-black text-slate-400 block mb-3">REKOMENDASI LAYANAN</span>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-charcoal mb-4">Rekomendasi Layanan Berdasarkan Skala Usaha</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Daftar 4 layanan utama kami dengan detail rekomendasi kesesuaian dan tarif untuk setiap skala bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Pembuatan Google Maps',
                desc: 'Daftarkan bisnis agar mudah ditemukan di Google pencarian & Maps secara instan.',
                icon: <MapPin size={22} className="stroke-[2.5]" />,
                key: 'Pendaftaran usaha di Google Maps',
                badge: 'MAPS',
              },
              {
                title: 'Optimasi Google Business',
                desc: 'Profil bisnis tampil profesional, bersaing teratas di pencarian lokal, & dipercaya.',
                icon: <BarChart3 size={22} className="stroke-[2.5]" />,
                key: 'Optimasi profil Google Maps',
                badge: 'GBP OPTIMASI',
              },
              {
                title: 'Foto & Konten Bisnis',
                desc: 'Pengambilan dokumentasi produk bermutu tinggi untuk galeri profil usaha.',
                icon: <Camera size={22} className="stroke-[2.5]" />,
                key: 'Upload foto bisnis',
                badge: 'VISUAL KONTEN',
              },
              {
                title: 'Maintenance Profil Digital',
                desc: 'Pengelolaan ulasan pelanggan harian, update event promo, menjaga skor rating.',
                icon: <Settings size={22} className="stroke-[2.5]" />,
                key: 'Maintenance Profil Google UMKM',
                badge: 'DIGITAL CARE',
              }
            ].map((serv) => {
              let assocScale: SkalaUMKM = 'UMKM Mikro';
              if (serv.key === 'Pendaftaran usaha di Google Maps') assocScale = 'UMKM Mikro';
              else if (serv.key === 'Optimasi profil Google Maps') assocScale = 'UMKM Kecil';
              else assocScale = 'UMKM Menengah';

              const isRecommended = selectedScale === assocScale;

              return (
                <div
                  key={serv.key}
                  onClick={() => {
                    setSelectedScale(assocScale);
                  }}
                  className={`bg-white rounded-[24px] p-6 transition-all flex flex-col justify-between group hover:shadow-lg hover:-translate-y-0.5 relative border-[3px] cursor-pointer ${
                    isRecommended 
                      ? 'border-accent shadow-md shadow-accent/5' 
                      : 'border-charcoal/10 hover:border-charcoal/30'
                  }`}
                >
                  {isRecommended && (
                    <div className="absolute top-0 right-0 bg-[#FFCC00] text-charcoal font-black text-[9px] uppercase tracking-widest px-4 py-1.5 rounded-tr-[21px] rounded-bl-2xl shadow-sm z-10 animate-fade-in">
                      Rekomendasi
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="bg-slate-50 border border-slate-100 px-3 py-1 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-wider">{serv.badge}</span>
                    </div>

                    <div className="text-charcoal mt-3 shrink-0">{serv.icon}</div>

                    <div className="space-y-2">
                      <h4 className="font-display font-black text-sm sm:text-base text-charcoal leading-snug">{serv.title}</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed min-h-[44px]">{serv.desc}</p>
                    </div>

                    {/* KESESUAIAN & TARIF JASA BLOCK FROM SCREENSHOT */}
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      <p className="text-[9px] uppercase font-black text-slate-400 tracking-wider">KESESUAIAN & TARIF JASA:</p>
                      
                      <div className="space-y-1.5">
                        {[
                          { scale: 'UMKM Mikro' as SkalaUMKM, label: 'Mikro (Gerobak/Lapak)', price: HARGA_LAYANAN[serv.key]['UMKM Mikro'] },
                          { scale: 'UMKM Kecil' as SkalaUMKM, label: 'Kecil (Kedai/Kafe)', price: HARGA_LAYANAN[serv.key]['UMKM Kecil'] },
                          { scale: 'UMKM Menengah' as SkalaUMKM, label: 'Menengah (Perusahaan)', price: HARGA_LAYANAN[serv.key]['UMKM Menengah'] },
                        ].map((item) => {
                          const isItemRec = selectedScale === item.scale;
                          return (
                            <div 
                              key={item.scale}
                              className={`flex items-center justify-between p-2 rounded-xl border text-[10px] transition-all ${
                                isItemRec 
                                  ? 'bg-amber-50/50 border-amber-300 text-charcoal font-bold' 
                                  : 'border-slate-100 text-slate-500'
                              }`}
                            >
                              <div className="flex items-center gap-1.5">
                                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${isItemRec ? 'bg-amber-400 text-charcoal' : 'bg-slate-100 text-slate-300'}`}>
                                  <Check size={8} className="stroke-[4]" />
                                </div>
                                <span className="font-medium text-[9px]">{item.label}</span>
                              </div>
                              <div className="text-right">
                                <span className="font-black text-charcoal">{formatRupiah(item.price)}</span>
                                {isItemRec && (
                                  <span className="block text-[6px] text-amber-600 font-black tracking-widest uppercase -mt-0.5">DIREKOMENDASIKAN</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-50">
                    <span className="text-[10px] text-slate-400 font-bold">PILIH TARIF DI ATAS</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormData({
                          ...formData,
                          layanan: [serv.key]
                        });
                        handleOpenForm(serv.key);
                      }}
                      className="text-xs font-black text-charcoal hover:translate-x-1 transition-all flex items-center gap-1 group-hover:text-accent-hover"
                    >
                      Pesan Jasa <ChevronRight size={12} className="stroke-[3]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teknologi Pendukung UMKM (SKALA USAHA) */}
      <section id="skala-usaha" className="py-24 px-6 bg-white relative border-b border-slate-100">
        <div ref={configuratorRef} className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[3px] font-black text-slate-400 block mb-3 underline decoration-accent decoration-2 underline-offset-8">Unique Selling Point</span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-charcoal mb-4">Teknologi Pendukung UMKM (Skala Usaha)</h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Daripada menampilkan katalog produk yang membingungkan, rancang langsung teknologi ideal Anda. Pilih skala usaha Anda di bawah, dan lihat sistem kurasi yang dirancang presisi sesuai anggaran.
            </p>
          </div>

          {/* Interactive Scale Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {(Object.keys(scaleSolutions) as SkalaUMKM[]).map((sk) => {
              const sol = scaleSolutions[sk];
              const isSelected = selectedScale === sk;
              return (
                <div 
                  key={sk}
                  onClick={() => {
                    setSelectedScale(sk);
                    // Smoothly scroll down to detailed preview board
                    setTimeout(() => {
                      previewBoardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 80);
                  }}
                  className={`border-4 rounded-[28px] p-8 cursor-pointer transition-all flex flex-col relative overflow-hidden bg-white ${
                    isSelected 
                    ? 'border-accent shadow-2xl shadow-accent/5 translate-y-[-4px] scale-[1.02]' 
                    : 'border-slate-100 hover:border-slate-300 hover:shadow-lg hover:translate-y-[-2px]'
                  }`}
                >
                  <div className="mb-6">
                    <span className="text-xs uppercase tracking-widest font-black text-slate-400 block mb-1">Skala Usaha</span>
                    <h3 className="font-display font-black text-xl text-charcoal">{sk}</h3>
                    <p className="text-slate-400 text-xs font-bold mt-1.5 min-h-[32px]">{sol.sectors}</p>
                  </div>

                  <div className="h-0.5 bg-slate-50 w-full mb-6" />

                  <div className="space-y-4 flex-1">
                    <p className="text-[11px] uppercase tracking-wider font-black text-slate-400">Teknologi Terkurasi:</p>
                    <div className="space-y-2">
                      {sol.stack.map((st, idx) => (
                        <div key={idx} className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-charcoal shrink-0">
                            <Check size={12} className="stroke-[3]" />
                          </div>
                          <span className="text-xs font-bold text-slate-700">{st}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Estimasi Setup</p>
                      <p className="text-sm font-black text-charcoal">{sol.estSetup}</p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); // Stop click from propagating to parent card
                        handleApplyConfiguredSolution(sk);
                      }}
                      title="Pesan Solusi Ini Sekarang"
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer hover:scale-110 active:scale-95 ${
                        isSelected 
                        ? 'bg-accent text-charcoal shadow-md shadow-accent/20' 
                        : 'bg-slate-100 hover:bg-accent text-slate-400 hover:text-charcoal'
                      }`}
                    >
                      <ChevronRight size={20} className="stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* DYNAMIC SOLUSI PREVIEW BOARD */}
          <motion.div 
            ref={previewBoardRef}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={selectedScale}
            className="bg-white border-2 border-charcoal/5 rounded-[32px] p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden"
          >
            {/* Visual accent blocks */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-accent/15 border border-accent/20 px-4 py-1.5 rounded-full text-[11px] font-black text-charcoal tracking-wide uppercase">
                ⚙️ Solusi Curated Scale: {selectedScale}
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl text-charcoal leading-snug">
                Integrasi {scaleSolutions[selectedScale].stack.join(' + ')}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed">
                {scaleSolutions[selectedScale].description}
              </p>

              <div className="h-0.5 bg-slate-100 w-full" />

              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-wider font-black text-slate-400">Keuntungan yang Anda dapatkan:</p>
                {scaleSolutions[selectedScale].benefits.map((ben, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-charcoal text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} className="stroke-[3]" />
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">{ben}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button 
                  onClick={() => handleApplyConfiguredSolution(selectedScale)}
                  className="bg-accent hover:bg-accent-hover text-charcoal font-black text-sm px-8 py-4.5 rounded-2xl shadow-lg shadow-accent/15 transition-all text-center flex items-center justify-center gap-2"
                >
                  Ajukan Solusi Ini <ArrowRight size={16} className="stroke-[2.5]" />
                </button>
                <button 
                  onClick={() => handleOpenForm()}
                  className="bg-white border border-slate-200 hover:border-charcoal text-charcoal font-bold text-sm px-8 py-4.5 rounded-2xl transition-all"
                >
                  Pilih Layanan Kustom
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-100 self-stretch flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Fitur Utama Tambahan</h4>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-accent shadow-sm shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-charcoal">Google Maps Verified</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Setup & optimasi lokasi GBP agar langsung muncul di halaman 1 pencarian teratas.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-accent shadow-sm shrink-0">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-charcoal">Pamong Asuh Training</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Pelatihan tatap muka langsung di tempat Anda sampai tim paham 100% cara pakainya.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/60 bg-white -mx-6 -mb-6 p-6 rounded-b-2xl">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Mulai Dari</p>
                    <p className="text-xl font-display font-black text-charcoal">Rp 100.000<span className="text-xs font-normal text-slate-400"> /layanan</span></p>
                  </div>
                  <div className="px-3 py-1 bg-green-50 text-green-700 font-bold text-[10px] rounded-full">
                    Sistem Hak Milik Permanen
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VALUE PROPOSITION: MENGAPA BERMITRA DENGAN KAMI */}
      <section id="mengapa-kami" className="py-24 px-6 bg-white border-b border-slate-50">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[3px] font-black text-slate-400 block mb-3">Value Proposition</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal mb-4">Mengapa Bermitra dengan Kami?</h2>
            <p className="text-slate-500 text-sm">Kolaborasi taktis untuk digitalisasi yang efektif, efisien, dan berdampak nyata bagi keuntungan kas UMKM Indonesia.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Harga Grosir (Wholesale Pricing)',
                desc: 'Kami memotong biaya lisensi mahal karena bermitra langsung dengan penyedia teknologi utama.',
                icon: <Award className="w-8 h-8 text-charcoal stroke-[2]" />
              },
              {
                title: 'Sistem Siap Pakai (Zero Development)',
                desc: 'Semua modul (seperti Odoo) sudah kami buatkan template khusus siap pakai untuk UMKM Indonesia.',
                icon: <Zap className="w-8 h-8 text-charcoal stroke-[2] fill-accent" />
              },
              {
                title: 'Pendampingan Pamong Asuh',
                desc: 'Kami tidak melepas Anda begitu saja. Kami bimbing secara tatap muka langsung hingga tim Anda mahir.',
                icon: <HeartHandshake className="w-8 h-8 text-charcoal stroke-[2]" />
              }
            ].map((prop, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 rounded-[28px] p-8 text-left space-y-4 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center shadow-lg shadow-accent/10 group-hover:scale-110 transition-transform">
                  {prop.icon}
                </div>
                <h3 className="font-display font-black text-lg text-charcoal pt-2">{prop.title}</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{prop.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TENTANG KAMI (ABOUT ME) SECTION */}
      <section id="tentang-kami" ref={aboutRef} className="py-20 px-6 bg-white relative border-b border-slate-100 overflow-hidden">
        {/* Decorative background blurs */}
        <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            
            {/* Visual Column */}
            <div className="md:col-span-5 relative">
              <div className="relative mx-auto max-w-[320px] md:max-w-none">
                <div className="absolute inset-0 bg-charcoal rounded-[24px] -rotate-2 transform -translate-x-2 -translate-y-2 pointer-events-none" />
                
                <div className="relative rounded-[24px] overflow-hidden border-[3px] border-accent bg-slate-100 shadow-xl aspect-[4/5]">
                  <img 
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" 
                    alt="BikinLaris Team" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[3px] font-black text-slate-400 block">TENTANG KAMI</span>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-charcoal leading-tight">
                  Mitra Gotong Royong Digitalisasi UMKM Indonesia
                </h2>
                <div className="w-12 h-1 bg-accent rounded-full" />
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                <strong>BikinLaris Digital</strong> hadir untuk membebaskan UMKM dari ketergantungan biaya langganan bulanan yang menjebak. Kami merakit & menyederhanakan sistem kelas dunia (seperti <em>Odoo POS, QRIS, & Google Sheets Automation</em>) agar langsung siap pakai dan pas dengan anggaran riil usaha Anda.
              </p>

              {/* Core Values List */}
              <div className="space-y-4 pt-2">
                {[
                  {
                    title: 'Hak Milik Permanen (No PPN & No Bulanan)',
                    desc: 'Sistem terpasang 100% atas nama akun bisnis Anda tanpa biaya perpanjangan.',
                    icon: <ShieldCheck size={16} className="text-emerald-600" />
                  },
                  {
                    title: 'Pendampingan Pamong Asuh',
                    desc: 'Kami mendampingi langsung ke lapangan hingga tim Anda benar-benar mahir.',
                    icon: <HeartHandshake size={16} className="text-amber-500" />
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-charcoal leading-snug">{item.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SOLUSI INDUSTRI (VERTICAL PAGES INTERACTIVE SECTION) */}
      <section id="solusi-industri" className="py-24 px-6 bg-slate-50 relative border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[3px] font-black text-slate-400 block mb-3">Solusi Industri</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal mb-4">Penerapan Akurat Secara Industri</h2>
            <p className="text-slate-500 text-sm">Lihat bagaimana teknologi kurasi kami membedah operasional spesifik bidang bisnis Anda untuk memotong inefisiensi.</p>
          </div>

          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {[
              { id: 'fnb', label: '🍳 Food & Beverages (F&B)', desc: 'Kafe, Resto, Catering' },
              { id: 'retail', label: '🛒 Retail & Toko', desc: 'Kelontong, Butik, Minimarket' },
              { id: 'jasa', label: '🫧 Jasa & Servis', desc: 'Laundry, Bengkel, Salon' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedIndustry(tab.id as any)}
                className={`px-6 py-4.5 rounded-2xl font-black text-xs sm:text-sm tracking-tight transition-all cursor-pointer flex flex-col items-center gap-1 border ${
                  selectedIndustry === tab.id
                  ? 'bg-charcoal text-white border-charcoal shadow-lg'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] font-normal ${selectedIndustry === tab.id ? 'text-accent/80' : 'text-slate-400'}`}>{tab.desc}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndustry}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="bg-white border border-slate-100 rounded-[32px] p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-charcoal">
                  <Store size={24} />
                </div>

                <h3 className="font-display font-black text-2xl text-charcoal">
                  {selectedIndustry === 'fnb' && 'Optimalisasi Kasir, Resep, & Pesanan Meja'}
                  {selectedIndustry === 'retail' && 'Kontrol Stok, Barcode Scan, & Multi-gudang'}
                  {selectedIndustry === 'jasa' && 'Manajemen Antrian Layanan, Estimasi, & Nota Digital'}
                </h3>

                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {selectedIndustry === 'fnb' && 'Kasir F&B seringkali pusing mencocokkan stok bahan baku dengan menu terjual. Dengan Odoo POS terintegrasi Printer Thermal Bluetooth dan Google Sheets Resep Costing, setiap pesanan kopi susu atau makanan yang terjual akan otomatis memotong sisa stok susu dan kopi Anda di dapur secara real-time.'}
                  {selectedIndustry === 'retail' && 'Stok barang hilang atau habis tanpa disadari adalah musuh utama retail. Kami menyusun master database barang di Google Sheets yang terhubung ke mesin scanner kasir Odoo. Saat stok di bawah batas minimal, Anda mendapat notifikasi otomatis untuk melakukan pengadaan ke supplier.'}
                  {selectedIndustry === 'jasa' && 'Di industri jasa (seperti laundry kiloan atau bengkel), kepastian jadwal pengerjaan sangat krusial. Sistem kami menyusun antrian pesanan jasa secara rapi di database digital. Pelanggan otomatis dikirimi nota estimasi harga dan notifikasi penyelesaian via WhatsApp beserta link arsip di Google Drive.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="border border-slate-100 p-4 rounded-xl bg-slate-50">
                    <p className="font-bold text-xs text-charcoal mb-1">🎯 Dampak Utama</p>
                    <p className="text-[11px] text-slate-500">
                      {selectedIndustry === 'fnb' && 'Pemberantasan kebocoran bahan baku hingga 98%.'}
                      {selectedIndustry === 'retail' && 'Akurasi kecocokan stok fisik & sistem mencapai 100%.'}
                      {selectedIndustry === 'jasa' && 'Peningkatan repeat order pelanggan hingga 35%.'}
                    </p>
                  </div>
                  <div className="border border-slate-100 p-4 rounded-xl bg-slate-50">
                    <p className="font-bold text-xs text-charcoal mb-1">🛠️ Alat yang Digunakan</p>
                    <p className="text-[11px] text-slate-500">
                      {selectedIndustry === 'fnb' && 'Odoo Kasir POS + Google Sheets Costing + Printer Thermal'}
                      {selectedIndustry === 'retail' && 'Odoo Inventory + Spreadsheet Stock Rules + Scanner'}
                      {selectedIndustry === 'jasa' && 'WhatsApp Queue + Google Sheets Order Management'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Alur Kerja Sistem</p>
                <div className="space-y-6 relative pl-6 border-l-2 border-accent">
                  {[
                    {
                      step: '01',
                      title: selectedIndustry === 'fnb' ? 'Input Pesanan Kasir' : selectedIndustry === 'retail' ? 'Scan Barcode Barang' : 'Terima Unit Layanan',
                      desc: selectedIndustry === 'fnb' ? 'Kasir mengetik menu di layar Odoo POS' : selectedIndustry === 'retail' ? 'Kasir scan barang, Odoo membaca database' : 'Petugas input jenis laundry/kendaraan di spreadsheet'
                    },
                    {
                      step: '02',
                      title: selectedIndustry === 'fnb' ? 'Print Kertas Dapur' : selectedIndustry === 'retail' ? 'Update Otomatis Stok' : 'WhatsApp Nota Instan',
                      desc: selectedIndustry === 'fnb' ? 'Printer kasir mencetak lembar pesanan untuk koki' : selectedIndustry === 'retail' ? 'Spreadsheet mengurangi jumlah barang real-time' : 'Arsip link PDF nota dikirim ke nomor WA pelanggan'
                    },
                    {
                      step: '03',
                      title: selectedIndustry === 'fnb' ? 'Rekonsiliasi Bahan' : selectedIndustry === 'retail' ? 'Notifikasi Re-order' : 'Rekap Keuangan Bulanan',
                      desc: selectedIndustry === 'fnb' ? 'Susu/kopi terpotong otomatis di lembar stok Sheets' : selectedIndustry === 'retail' ? 'Alert re-order dikirim jika stok di bawah batas aman' : 'Laporan laba bersih siap ditinjau pemilik usaha'
                    }
                  ].map((flow, index) => (
                    <div key={index} className="relative">
                      <div className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-accent border-2 border-charcoal flex items-center justify-center text-[10px] font-black text-charcoal">
                        {flow.step}
                      </div>
                      <h4 className="text-xs font-bold text-charcoal leading-none">{flow.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 leading-normal">{flow.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>



      {/* TESTIMONIALS (TESTIMONI MITRA) SECTION */}
      <section id="testimoni" ref={testimoniRef} className="py-24 px-6 bg-white relative border-b border-slate-100 overflow-hidden">
        {/* Decorative background blurs */}
        <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute left-0 top-0 w-[200px] h-[200px] bg-accent/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[3px] font-black text-slate-400 block mb-3 underline decoration-accent decoration-2 underline-offset-8">TESTIMONI MITRA</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal mb-4">Kepuasan Nyata Rekan UMKM Binaan</h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Dengarkan kisah sukses langsung dari rekan-rekan UMKM yang telah memotong inefisiensi biaya operasional dan melipatgandakan kecepatan pelayanan bersama kami.
            </p>
            <button
              onClick={() => setIsTestiModalOpen(true)}
              className="inline-flex items-center gap-2 bg-charcoal hover:bg-charcoal/90 active:scale-95 text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-2xl shadow-xl transition-all cursor-pointer border border-white/10"
            >
              <MessageSquare size={16} className="text-accent" />
              Tulis Testimoni Anda
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ibu Lia',
                role: 'Pemilik Distributor Drw Skincare',
                sectors: 'Cosmetics & Personal Care',
                scale: 'Skala Mikro',
                text: 'Terima kasih tim BikinLaris sudah bantu kelola Google Maps usaha skincare saya. Sekarang kalau orang nyari produk DRW di area sini, toko saya yang muncul paling atas. Pelanggan baru jadi gampang cari alamat rutenya. Sangat direkomendasikan'
              },
              {
                name: 'Siti Aminah',
                role: 'Pemilik Kafe Selaras',
                sectors: 'F&B (Kafe & Resto)',
                scale: 'Skala Kecil',
                text: 'Dulu kafe kami sering luput dari pencarian meski lokasinya strategis. Setelah profil Google Maps dibenahi tim BikinLaris, Kafe Selaras jadi lebih sering muncul saat orang cari tempat nongkrong di sekitar sini, dan reservasi dari pelanggan baru pun ikut bertambah.'
              },
              {
                name: 'Hendra Wijaya',
                role: 'Pemilik Bengkel Lancar Jaya',
                sectors: 'Jasa & Bengkel',
                scale: 'Skala Menengah',
                text: 'Awalnya saya tidak paham pentingnya Google Maps untuk bengkel. Setelah dibantu tim BikinLaris, ternyata dampaknya besar pelanggan yang cari bengkel motor terdekat sekarang gampang menemukan kami, lengkap dengan rute dan jam bukanya. Hasilnya terasa banget di jumlah pelanggan baru.'
              },
              ...(Array.isArray(customTestimonials) ? customTestimonials : [])
            ].map((testi, idx) => {
              if (!testi) return null;
              const isCustom = idx >= 3;
              const name = testi.name || 'Anonim';
              const role = testi.role || 'Rekan UMKM';
              const sectors = testi.sectors || 'Lainnya';
              const scale = testi.scale || 'Skala Mikro';
              const text = testi.text || '';
              const starRating = testi.rating ?? 5;

              return (
                <div 
                  key={idx}
                  className="border-4 border-slate-100 rounded-[28px] p-8 transition-all flex flex-col relative overflow-hidden bg-white hover:border-accent hover:shadow-2xl hover:shadow-accent/5 hover:translate-y-[-4px]"
              >
           {/* Action / Quote Icon Background Decor */}
           {isCustom ? (
                    <button
                      onClick={() => handleRemoveCustomTestimonial(idx - 3)}
                      className="absolute right-6 top-6 w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center border border-red-100 shadow-sm z-10 cursor-pointer"
                      title="Hapus Testimoni Anda"
                    >
                      <X size={14} className="stroke-[2.5]" />
                    </button>
                  ) : (
                    <div className="absolute right-6 top-6 text-slate-100 pointer-events-none">
                      <Quote size={40} className="stroke-[1.5]" />
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="font-display font-black text-lg text-charcoal leading-tight flex items-center gap-2">
                      {name}
                      {isCustom && (
                        <span className="px-2 py-0.5 bg-accent text-charcoal text-[8px] font-black rounded-full uppercase tracking-widest">
                          Milik Anda
                        </span>
                      )}
                    </h3>
                    <p className="text-slate-400 text-xs font-bold mt-1">{role}</p>
                  </div>

                  <div className="h-0.5 bg-slate-50 w-full mb-6" />

                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => {
                        return (
                          <Star 
                          key={i} 
                          size={14} 
                          style={{
                            color: i < starRating ? '#FFCC00' : '#E2E8F0',
                            fill: i < starRating ? '#FFCC00' : '#F1F5F9'
                          }}
                          className="stroke-[1.5]" 
                          />
                        );
                      })}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium italic">
                      "{text}"
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between text-xs">
                    <div>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Sektor Bisnis</p>
                      <p className="font-black text-charcoal mt-0.5">{sectors}</p>
                    </div>
                    <span className="px-3 py-1 bg-slate-50 border border-slate-100 text-slate-500 font-black text-[9px] rounded-xl uppercase tracking-wider">
                      {scale}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* FINAL CALL TO ACTION */}
      <section className="py-24 px-6 bg-charcoal text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(white 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
        <div className="absolute bottom-[-100px] left-[-100px] w-72 h-72 bg-accent/10 rounded-full blur-[80px]" />

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-black text-accent tracking-wider uppercase">
            🚀 Ambil Kendali Sekarang
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Siap Mengakselerasi Keuntungan Bisnis Anda?
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Jangan biarkan operasional manual yang berantakan memakan laba bersih usaha Anda setiap bulannya. Mulai kurasi sistem Anda bersama tim Pamong Asuh BikinLaris secara gratis hari ini.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <button 
              onClick={() => scrollToSection(configuratorRef)}
              className="bg-accent hover:bg-accent-hover active:scale-95 text-charcoal font-black text-sm px-8 py-4.5 rounded-2xl shadow-xl shadow-accent/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Coba Teknologi Pendukung UMKM
            </button>
            <a 
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Admin BikinLaris! 👋 Saya tertarik mengajukan konsultasi gratis untuk optimasi digital operasional UMKM saya.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-bold text-sm px-8 py-4.5 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} className="text-green-400" /> Konsultasi Gratis
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal border-t border-white/5 py-12 px-6 text-center text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <BikinLarisOfficialLogo theme="dark" size="sm" />
            <span className="font-display font-black text-sm text-white tracking-tight">BikinLaris Digital</span>
          </div>

          <p className="text-[10px] sm:text-xs">
            © 2026 BikinLaris Digital · Solusi Digital &amp; Odoo Integrasi UMKM Indonesia.
          </p>

          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/bikinlaris.digital/" target="_blank" rel="noopener" className="hover:text-white transition-colors"><Instagram size={18} /></a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener" className="hover:text-white transition-colors"><MessageCircle size={18} /></a>
          </div>
        </div>
      </footer>

      {/* MULTI-STEP ORDERING & CONFIGURATION FORM MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex items-end justify-center md:items-center">
            {/* Modal backdrop closer */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsModalOpen(false)} />

            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-lg bg-white rounded-t-[32px] md:rounded-[32px] max-h-[95vh] overflow-hidden flex flex-col relative shadow-2xl z-10 border border-slate-100"
            >
              {/* Modal Control Header */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                {currentStep > 1 && currentStep < 5 && (
                  <button 
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors shadow-sm cursor-pointer border border-slate-100"
                  >
                    <ChevronLeft size={20} className="stroke-[2.5]" />
                  </button>
                )}
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="ml-auto w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors shadow-sm cursor-pointer border border-slate-100"
                >
                  <X size={20} className="stroke-[2.5]" />
                </button>
              </div>

              {/* Progress Line */}
              <div className="h-1.5 w-full bg-slate-100 absolute top-0 flex overflow-hidden">
                <motion.div 
                  animate={{ width: `${(currentStep / 5) * 100}%` }}
                  className="h-full bg-accent"
                />
              </div>

              <div className="flex-1 overflow-y-auto px-6 pt-16 pb-8">
                
                {/* STEP 1: INFORMASI USAHA */}
                {currentStep === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="text-center mb-8">
                      <span className="text-4xl mb-2 block">🏪</span>
                      <h2 className="font-display font-black text-2xl text-charcoal">Informasi Usaha</h2>
                      <p className="text-slate-400 text-xs mt-1">Perkenalkan bisnis Anda kepada pamong asuh kami</p>
                    </div>
                    
                    <div className="space-y-5">
                      <InputGroup label="Nama Lengkap Pemilik" required>
                        <input 
                          type="text" 
                          className="input-field" 
                          placeholder="Contoh: Budi Santoso"
                          value={formData.nama}
                          onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                        />
                      </InputGroup>
                      
                      <InputGroup label="Nomor WhatsApp Aktif" required>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">+62</span>
                          <input 
                            type="tel" 
                            className="input-field pl-14" 
                            placeholder="812xxxxxxxx"
                            value={formData.wa}
                            onChange={(e) => setFormData({ ...formData, wa: e.target.value.replace(/[^0-9]/g, '') })}
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 pl-1">Digunakan untuk konfirmasi jadwal dan koordinasi pengiriman berkas.</p>
                      </InputGroup>

                      <InputGroup label="Nama Usaha / Toko / Brand" required>
                        <input 
                          type="text" 
                          className="input-field" 
                          placeholder="Contoh: Warung Makan Bu Sari"
                          value={formData.usaha}
                          onChange={(e) => setFormData({ ...formData, usaha: e.target.value })}
                        />
                      </InputGroup>

                      <InputGroup label="Jenis Sektor Usaha" required>
                        <div className="grid grid-cols-2 gap-2">
                          {['Kuliner', 'Toko Kelontong', 'Jasa', 'Fashion', 'Laundry', 'Lainnya'].map(type => (
                            <label key={type} className={`option-card py-3.5 ${formData.jenis === type ? 'selected' : ''}`}>
                              <input 
                                type="radio" 
                                className="hidden" 
                                name="jenis" 
                                onChange={() => setFormData({ ...formData, jenis: type })}
                              />
                              <span className="text-[11px] font-bold">{type}</span>
                            </label>
                          ))}
                        </div>
                        {formData.jenis === 'Lainnya' && (
                          <input 
                            type="text" 
                            className="input-field mt-2" 
                            placeholder="Sebutkan jenis usaha..."
                            value={formData.jenisLain}
                            onChange={(e) => setFormData({ ...formData, jenisLain: e.target.value })}
                          />
                        )}
                      </InputGroup>

                      <InputGroup label="Skala UMKM (Untuk Penyesuaian Harga)" required>
                        <div className="space-y-2">
                          {['UMKM Mikro', 'UMKM Kecil', 'UMKM Menengah'].map((sk) => (
                            <label key={sk} className={`option-card flex-row justify-between h-auto py-3 px-4 ${formData.skala === sk ? 'selected' : ''}`}>
                              <input 
                                type="radio" 
                                className="hidden" 
                                name="skala" 
                                onChange={() => setFormData({ ...formData, skala: sk as SkalaUMKM })}
                              />
                              <div className="text-left">
                                <p className="text-xs font-bold text-charcoal">{sk}</p>
                                <p className="text-[10px] text-slate-400 font-normal">
                                  {sk === 'UMKM Mikro' ? 'Gerobakan / Lapak Kecil' : sk === 'UMKM Kecil' ? 'Ruko / Kedai / Kafe' : 'Perusahaan / Retail / Gudang'}
                                </p>
                              </div>
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.skala === sk ? 'border-accent bg-accent' : 'border-slate-200'}`}>
                                {formData.skala === sk && <div className="w-1.5 h-1.5 rounded-full bg-charcoal" />}
                              </div>
                            </label>
                          ))}
                        </div>
                      </InputGroup>

                      <InputGroup label="Alamat Usaha Lengkap" required>
                        <textarea 
                          className="input-field min-h-[70px]" 
                          placeholder="Contoh: Jl. Merdeka No. 5, Kel. Gambir, Kec. Gambir, Jakarta Pusat"
                          value={formData.alamat}
                          onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                        />
                      </InputGroup>

                      <InputGroup label="Sudah terdaftar di Google Maps?" required>
                        <div className="grid grid-cols-3 gap-2">
                          {['Sudah', 'Belum', 'Tidak Tahu'].map(ans => (
                            <label key={ans} className={`option-card py-3.5 ${formData.sudahMaps === ans ? 'selected' : ''}`}>
                              <input 
                                type="radio" 
                                className="hidden" 
                                name="sudahMaps" 
                                onChange={() => setFormData({ ...formData, sudahMaps: ans })}
                              />
                              <span className="text-[11px] font-bold">{ans}</span>
                            </label>
                          ))}
                        </div>
                      </InputGroup>

                      <button 
                        disabled={!formData.nama || !formData.wa || !formData.usaha || !formData.skala || !formData.sudahMaps || !formData.alamat}
                        onClick={() => setCurrentStep(2)}
                        className="btn-main mt-4"
                      >
                        Lanjut: Pilih Layanan <ChevronRight size={18} className="stroke-[2.5]" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: PILIH LAYANAN */}
                {currentStep === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="text-center mb-8">
                      <span className="text-4xl mb-2 block">💡</span>
                      <h2 className="font-display font-black text-2xl text-charcoal">Pilih Layanan</h2>
                      <p className="text-slate-400 text-xs mt-1">Tentukan modul digital yang ingin dipasang</p>
                    </div>

                    <div className="space-y-5">
                      <InputGroup label="Layanan yang Anda butuhkan (Bisa pilih multi)" required>
                        <div className="space-y-2">
                          {Object.keys(HARGA_LAYANAN).map(lay => (
                            <label key={lay} className={`option-card flex-row justify-between h-auto py-3.5 px-4 ${formData.layanan.includes(lay) ? 'selected' : ''}`}>
                              <input 
                                type="checkbox" 
                                className="hidden" 
                                checked={formData.layanan.includes(lay)}
                                onChange={(e) => {
                                  if (e.target.checked) setFormData({ ...formData, layanan: [...formData.layanan, lay] });
                                  else setFormData({ ...formData, layanan: formData.layanan.filter(l => l !== lay) });
                                }}
                              />
                              <div className="text-left flex-1 mr-4">
                                <p className="text-xs font-bold text-charcoal">{lay}</p>
                                {formData.skala && HARGA_LAYANAN[lay] && (
                                  <p className="text-[11px] text-teal-brand font-black mt-0.5">
                                    + {formatRupiah(HARGA_LAYANAN[lay][formData.skala as SkalaUMKM])}
                                  </p>
                                )}
                              </div>
                              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${formData.layanan.includes(lay) ? 'border-accent bg-accent text-charcoal' : 'border-slate-200'}`}>
                                {formData.layanan.includes(lay) && <CheckCircle2 size={14} className="text-charcoal" />}
                              </div>
                            </label>
                          ))}
                        </div>
                      </InputGroup>

                      <InputGroup label="Tujuan menggunakan jasa ini" required>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            'Meningkatkan Penjualan', 
                            'Mudah Ditemukan Pelanggan', 
                            'Memperluas Jangkauan', 
                            'Update Informasi', 
                            'Lainnya'
                          ].map(t => (
                            <label key={t} className={`option-card flex-row justify-between h-auto py-3 ${formData.tujuan.includes(t) ? 'selected' : ''}`}>
                              <input 
                                type="checkbox" 
                                className="hidden" 
                                checked={formData.tujuan.includes(t)}
                                onChange={(e) => {
                                  if (e.target.checked) setFormData({ ...formData, tujuan: [...formData.tujuan, t] });
                                  else setFormData({ ...formData, tujuan: formData.tujuan.filter(x => x !== t) });
                                }}
                              />
                              <span className="text-[11px] font-bold text-left">{t}</span>
                              <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${formData.tujuan.includes(t) ? 'border-accent bg-accent text-charcoal' : 'border-slate-200'}`}>
                                {formData.tujuan.includes(t) && <CheckCircle2 size={10} className="text-charcoal" />}
                              </div>
                            </label>
                          ))}
                        </div>
                        {formData.tujuan.includes('Lainnya') && (
                          <input 
                            type="text" 
                            className="input-field mt-2" 
                            placeholder="Sebutkan tujuan lainnya..."
                            value={formData.tujuanLain}
                            onChange={(e) => setFormData({ ...formData, tujuanLain: e.target.value })}
                          />
                        )}
                      </InputGroup>

                      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Estimasi Tagihan</span>
                          <span className="text-charcoal font-black text-lg">{formatRupiah(calculateTotal())}</span>
                        </div>
                        <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">Harga final diskon paket &amp; penyesuaian akan disahkan pamong asuh saat tinjauan.</p>
                      </div>

                      <button 
                        disabled={formData.layanan.length === 0 || formData.tujuan.length === 0}
                        onClick={() => setCurrentStep(3)}
                        className="btn-main mt-4"
                      >
                        Lanjut: Jadwal Kerja <ChevronRight size={18} className="stroke-[2.5]" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: JADWAL & PERSETUJUAN */}
                {currentStep === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="text-center mb-8">
                      <span className="text-4xl mb-2 block">📅</span>
                      <h2 className="font-display font-black text-2xl text-charcoal">Jadwal Pelaksanaan</h2>
                      <p className="text-slate-400 text-xs mt-1">Kapan layanan kurasi ini ingin dimulai?</p>
                    </div>

                    <div className="space-y-5">
                      <InputGroup label="Pilihan Waktu Pelaksanaan" required>
                        <div className="grid grid-cols-2 gap-2">
                          {['Secepatnya', 'Minggu Ini', 'Minggu Depan', 'Lainnya'].map(j => (
                            <label key={j} className={`option-card py-3.5 ${formData.jadwal === j ? 'selected' : ''}`}>
                              <input 
                                type="radio" 
                                className="hidden" 
                                name="jadwal" 
                                onChange={() => setFormData({ ...formData, jadwal: j })}
                              />
                              <span className="text-[11px] font-bold">{j}</span>
                            </label>
                          ))}
                        </div>
                        {formData.jadwal === 'Lainnya' && (
                          <input 
                            type="text" 
                            className="input-field mt-2" 
                            placeholder="Sebutkan tanggal/waktu..."
                            value={formData.jadwalLain}
                            onChange={(e) => setFormData({ ...formData, jadwalLain: e.target.value })}
                          />
                        )}
                      </InputGroup>

                      <InputGroup label="Apakah bersedia dihubungi via WhatsApp?" required>
                        <div className="grid grid-cols-2 gap-2">
                          {['Ya', 'Tidak'].map(ans => (
                            <label key={ans} className={`option-card py-3.5 ${formData.bersedia === ans ? 'selected' : ''}`}>
                              <input 
                                type="radio" 
                                className="hidden" 
                                name="bersedia" 
                                onChange={() => setFormData({ ...formData, bersedia: ans })}
                              />
                              <span className="text-[11px] font-bold">{ans === 'Ya' ? '✅ Ya, Bersedia' : '❌ Tidak'}</span>
                            </label>
                          ))}
                        </div>
                      </InputGroup>

                      <InputGroup label="Catatan Tambahan Khusus (Opsional)">
                        <textarea 
                          className="input-field min-h-[70px]" 
                          placeholder="Tulis instruksi tambahan, jenis printer, merk tablet, atau keluhan lainnya di sini..."
                          value={formData.catatan}
                          onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                        />
                      </InputGroup>

                      <button 
                        disabled={!formData.jadwal || !formData.bersedia}
                        onClick={() => setCurrentStep(4)}
                        className="btn-main mt-4"
                      >
                        Lanjut: Konfirmasi Pembayaran <ChevronRight size={18} className="stroke-[2.5]" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: PEMBAYARAN & UPLOAD */}
                {currentStep === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="text-center mb-6">
                      <span className="text-4xl mb-2 block">💳</span>
                      <h2 className="font-display font-black text-2xl text-charcoal">Pembayaran </h2>
                      <p className="text-slate-400 text-xs mt-1">Scan QRIS BikinLaris untuk amankan slot Anda</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mb-6 text-center">
                      
                      <div className="bg-white p-3 rounded-xl shadow-md inline-block mb-3 border border-slate-100 ring-4 ring-accent/5">
                        <img 
                          src={qrisImg}
                          alt="QRIS Pembayaran" 
                          className="w-64 h-auto mx-auto" 
                        />
                      </div>
                      <p className="text-[10px] text-slate-500 font-bold">Pindai QR menggunakan GoPay, DANA, OVO, ShopeePay atau M-Banking</p>
                    </div>

                      <div className="mt-4 text-center">
                      <p className="text-xs text-slate-500 mb-2 font-medium">📋 Tonton Video Panduan Pembayaran Di Bawah Ini:</p>
                      <div className="bg-black rounded-xl overflow-hidden shadow-lg border border-slate-200 max-w-xs mx-auto">
                        <video 
                            src={videoBayar} 
                            controls
                            loop 
                            className="w-full h-auto"
                          />
                      </div>
                    </div>

                    <div className="space-y-5">
                      <InputGroup label="Upload Bukti Pembayaran" required>
                        <label className={`w-full group cursor-pointer border-2 border-dashed rounded-2xl p-6 transition-all flex flex-col items-center gap-2 bg-slate-50 ${file ? 'border-accent bg-accent/5' : 'border-slate-200 hover:border-accent'}`}>
                          <input type="file" className="hidden" accept="image/*,.pdf" onChange={handleFileChange} />
                          {file ? (
                            <>
                              <CheckCircle2 size={24} className="text-accent" />
                              <div className="text-center">
                                <p className="text-xs font-bold text-charcoal">{file.name}</p>
                                <p className="text-[10px] text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                              </div>
                              <span className="text-[9px] text-charcoal font-black uppercase tracking-widest mt-1 bg-white px-3 py-1 rounded-full shadow-sm">Ganti Berkas</span>
                            </>
                          ) : (
                            <>
                              <div className="w-12 h-12 bg-white rounded-xl shadow-md group-hover:scale-105 transition-transform flex items-center justify-center text-charcoal border border-slate-50">
                                <Upload size={20} />
                              </div>
                              <div className="text-center">
                                <p className="text-xs font-black text-charcoal">Klik untuk Upload Bukti</p>
                                <p className="text-[9px] text-slate-400">JPEG, PNG, PDF (Maks 10MB)</p>
                              </div>
                            </>
                          )}
                        </label>
                      </InputGroup>

                      <div className="bg-charcoal rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-accent mb-3">Ringkasan Permohonan</h4>
                        
                        <div className="space-y-2">
                          <SummaryRow label="Nama Pemilik" value={formData.nama} />
                          <SummaryRow label="WhatsApp" value={`+62${formData.wa}`} />
                          <SummaryRow label="Usaha / Sektor" value={`${formData.usaha} (${formData.jenis})`} />
                          <SummaryRow label="Skala Usaha" value={formData.skala} />
                          <SummaryRow label="Jadwal Mulai" value={formData.jadwal === 'Lainnya' ? formData.jadwalLain : formData.jadwal} />
                          <SummaryRow label="Layanan Terpilih" value={formData.layanan.join(', ')} />
                          
                          <div className="pt-3 border-t border-white/10 mt-2 flex justify-between items-center">
                            <span className="text-[9px] text-white/50 uppercase font-bold">Estimasi Total</span>
                            <span className="text-base font-display font-black text-accent">{formatRupiah(calculateTotal())}</span>
                          </div>
                        </div>
                      </div>

                      <button 
                        disabled={!file || isSubmitting}
                        onClick={handleSubmit}
                        className="btn-main mt-2 relative overflow-hidden group"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Mengirim Data...
                          </div>
                        ) : (
                          <>Kirim Form &amp; Bukti Pembayaran</>
                        )}
                      </button>
                      
                      {submitStatus === 'error' && (
                        <div className="flex items-center gap-2 p-3.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-100">
                          <AlertCircle size={14} />
                          <span>Gagal terhubung ke server. Hubungi pamong asuh langsung di WA.</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: SUCCESS PAGE */}
                {currentStep === 5 && (
                  <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <div className="text-center py-6">
                      <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <CheckCircle2 size={44} />
                      </div>
                      <h2 className="font-display font-black text-2xl text-charcoal mb-2">Pendaftaran Berhasil!</h2>
                      <p className="text-slate-500 text-xs sm:text-sm mb-8 leading-relaxed px-2">
                        Selamat <span className="font-bold text-slate-800">{formData.nama}</span>! Data usaha &amp; bukti pembayaran telah terarsip di Google Sheets &amp; Drive. Tim Pamong Asuh BikinLaris akan menghubungi Anda di nomor <span className="font-bold text-teal-brand">{`+62${formData.wa}`}</span> segera.
                      </p>
                      
                      <div className="space-y-3">
                        <button 
                          onClick={() => {
                            const text = encodeURIComponent(
                              `Halo Pamong Asuh BikinLaris! 👋\n\n` +
                              `SAYA TELAH MENGIRIM FORMULIR ORDER USAHA\n` +
                              `============================\n` +
                              `👤 Pemilik: ${formData.nama}\n` +
                              `🏪 Nama Usaha: ${formData.usaha}\n` +
                              `💼 Sektor Usaha: ${formData.jenis === 'Lainnya' ? formData.jenisLain : formData.jenis}\n` +
                              `📍 Skala Binaan: ${formData.skala}\n` +
                              `🛠️ Modul Layanan: ${formData.layanan.join(', ')}\n` +
                              `📅 Rencana Pelaksanaan: ${formData.jadwal === 'Lainnya' ? formData.jadwalLain : formData.jadwal}\n` +
                              `💵 Total Estimasi: *${formatRupiah(calculateTotal())}*\n` +
                              `============================\n\n` +
                              `Saya sudah mengunggah struk bukti Pembayaran ke sistem web. Mohon verifikasi slot jadwal saya. Terimakasih banyak! 🙏`
                            );
                            window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank');
                          }}
                          className="btn-main bg-green-500 hover:bg-green-600 shadow-green-500/10 flex items-center justify-center gap-2 text-white"
                        >
                          <MessageCircle size={18} /> Konfirmasi via WhatsApp
                        </button>
                        
                        <button 
                          onClick={() => {
                            setIsModalOpen(false);
                            setFormData(initialFormData);
                            setCurrentStep(1);
                          }}
                          className="w-full py-3 text-slate-400 font-bold text-xs hover:text-charcoal transition-colors cursor-pointer"
                        >
                          Tutup Formulir
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

 {/* TESTIMONIAL SUBMISSION MODAL */}
 <AnimatePresence>
        {isTestiModalOpen && (
          <div className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex items-end justify-center md:items-center">
            {/* Modal backdrop closer */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsTestiModalOpen(false)} />

            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-lg bg-white rounded-t-[32px] md:rounded-[32px] max-h-[95vh] overflow-hidden flex flex-col relative shadow-2xl z-10 border border-slate-100"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                <div>
                  <h3 className="font-display font-black text-xl text-charcoal">Tulis Testimoni Anda</h3>
                  <p className="text-slate-400 text-xs mt-0.5 font-bold">Bagikan pengalaman sukses Anda bersama BikinLaris</p>
                </div>
                <button 
                  onClick={() => setIsTestiModalOpen(false)}
                  className="w-10 h-10 bg-slate-50 hover:bg-slate-100 rounded-full flex items-center justify-center text-slate-500 transition-colors shadow-sm cursor-pointer border border-slate-100"
                >
                  <X size={20} className="stroke-[2.5]" />
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleAddTestimonial} className="p-6 overflow-y-auto space-y-4 max-h-[70vh]">
                <InputGroup label="Nama Lengkap" required>
                  <input
                    type="text"
                    required
                    value={newTesti.name}
                    onChange={(e) => setNewTesti({ ...newTesti, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-accent focus:bg-white rounded-2xl px-5 py-3.5 text-xs font-semibold text-charcoal transition-all placeholder:text-slate-400 focus:outline-none"
                    placeholder="Contoh: Budi Santoso"
                  />
                </InputGroup>

                <InputGroup label="Nama Usaha / Peran Jabatan" required>
                  <input
                    type="text"
                    required
                    value={newTesti.role}
                    onChange={(e) => setNewTesti({ ...newTesti, role: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-accent focus:bg-white rounded-2xl px-5 py-3.5 text-xs font-semibold text-charcoal transition-all placeholder:text-slate-400 focus:outline-none"
                    placeholder="Contoh: Pemilik Toko Kelontong Berkah"
                  />
                </InputGroup>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputGroup label="Sektor Bisnis" required>
                    <input
                      type="text"
                      required
                      value={newTesti.sectors}
                      onChange={(e) => setNewTesti({ ...newTesti, sectors: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-accent focus:bg-white rounded-2xl px-5 py-3.5 text-xs font-semibold text-charcoal transition-all placeholder:text-slate-400 focus:outline-none"
                      placeholder="Contoh: Retail & Kelontong"
                    />
                  </InputGroup>

                  <InputGroup label="Skala Usaha" required>
                    <select
                      value={newTesti.scale}
                      onChange={(e) => setNewTesti({ ...newTesti, scale: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-accent focus:bg-white rounded-2xl px-5 py-3.5 text-xs font-semibold text-charcoal transition-all focus:outline-none cursor-pointer"
                    >
                      <option value="Skala Mikro">Skala Mikro</option>
                      <option value="Skala Kecil">Skala Kecil</option>
                      <option value="Skala Menengah">Skala Menengah</option>
                    </select>
                  </InputGroup>
                </div>

                <InputGroup label="Rating Kepuasan Anda" required>
                  <div className="flex items-center gap-2 py-1">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setNewTesti({ ...newTesti, rating: starVal })}
                        className="p-1 hover:scale-125 active:scale-95 transition-all cursor-pointer focus:outline-none"
                        title={`${starVal} Bintang`}
                      >
                        <Star
                          size={28}
                          style={{
                            color: starVal <= newTesti.rating ? '#FFCC00' : '#E2E8F0',
                            fill: starVal <= newTesti.rating ? '#FFCC00' : '#F1F5F9'
                          }}
                          className="transition-all stroke-[1.5]"
                        />
                      </button>
                    ))}
                    <span className="text-slate-500 text-xs font-black ml-2 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
                      {newTesti.rating} / 5 Bintang
                    </span>
                  </div>
                </InputGroup>

                <InputGroup label="Isi Testimoni" required>
                  <textarea
                    required
                    rows={4}
                    value={newTesti.text}
                    onChange={(e) => setNewTesti({ ...newTesti, text: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-accent focus:bg-white rounded-2xl px-5 py-3.5 text-xs font-semibold text-charcoal transition-all placeholder:text-slate-400 focus:outline-none resize-none"
                    placeholder="Tuliskan pengalaman positif Anda..."
                  />
                </InputGroup>

                <button 
                  type="submit"
                  className="btn-main mt-4 relative overflow-hidden group w-full"
                >
                  Simpan Testimoni
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION WHATSAPP FLOATER */}
      <motion.a
        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Pamong Asuh BikinLaris! 👋 Saya ingin bertanya mengenai jasa digitalisasi dan Odoo POS untuk usaha saya.')}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ y: -4, scale: 1.05 }}
        className="fixed bottom-6 right-6 h-14 bg-green-500 hover:bg-green-600 text-white px-6 rounded-full flex items-center justify-center gap-3 shadow-2xl z-40 ring-4 ring-green-500/15 transition-all text-sm font-bold"
      >
        <MessageCircle size={22} className="stroke-[2.5]" />
        <span>Chat Admin</span>
      </motion.a>

    </div>
  );
}

// --- SUB-COMPONENTS ---

const InputGroup = ({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean }) => (
  <div className="space-y-1.5 text-left">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
      {label} {required && <span className="text-coral">*</span>}
    </label>
    {children}
  </div>
);

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-start gap-4">
    <span className="text-white/40 text-[9px] font-black uppercase shrink-0 mt-0.5">{label}</span>
    <span className="text-xs font-semibold text-right text-white/90 leading-tight">{value || '—'}</span>
  </div>
);
