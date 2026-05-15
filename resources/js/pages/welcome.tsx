import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    CheckCircle2,
    BarChart3,
    Globe,
    Database,
    Workflow,
    ShieldCheck,
    Zap,
    Cpu,
    ArrowRight,
    Lock,
} from 'lucide-react';

export default function Welcome() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: (i = 0) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.1,
            },
        }),
    };

    const Logo = () => (
        <div className="flex items-center gap-2.5">
            <div className="relative flex h-8 w-8 items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-blue-600/10" />
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="relative z-10"
                >
                    <path
                        d="M12 2L2 7L12 12L22 7L12 2Z"
                        className="stroke-blue-500"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M2 17L12 22L22 17"
                        className="stroke-blue-400"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M2 12L12 17L22 12"
                        className="stroke-blue-600"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            <span className="text-base font-semibold tracking-tight text-white uppercase">
                KINETIX
            </span>
        </div>
    );

    return (
        <div
            className="min-h-screen bg-[#020204] text-[#F0F0F0] selection:bg-blue-500/20"
            style={{
                fontFamily: '"Inter", sans-serif',
                letterSpacing: '-0.01em',
            }}
        >
            <Head title="Kinetix - Enterprise Precision" />

            {/* Navigation */}
            <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <Logo />
                    <div className="hidden items-center gap-8 text-[12px] font-medium text-gray-400 md:flex">
                        <a
                            href="#features"
                            className="transition-colors hover:text-blue-400"
                        >
                            Fitur
                        </a>
                        <a
                            href="#infrastructure"
                            className="transition-colors hover:text-blue-400"
                        >
                            Infrastruktur
                        </a>
                        <a
                            href="#security"
                            className="transition-colors hover:text-blue-400"
                        >
                            Keamanan
                        </a>
                        <a
                            href="#pricing"
                            className="transition-colors hover:text-blue-400"
                        >
                            Harga
                        </a>
                    </div>
                    <div className="flex items-center gap-5">
                        <Link
                            href="/login"
                            className="text-[12px] font-medium text-gray-400 transition-colors hover:text-white"
                        >
                            Portal
                        </Link>
                        <Link
                            href="/register"
                            className="group flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-[12px] font-semibold text-white transition-all hover:bg-blue-500"
                        >
                            Mulai Sekarang{' '}
                            <ArrowRight
                                size={14}
                                className="transition-transform group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                </div>
            </nav>

            <main>
                {/* Hero Section */}
                <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-32 pb-20">
                    {/* 1. Background Elements - Lebih Dinamis */}
                    <div className="absolute inset-0 -z-10">
                        {/* Radial Gradient Utama */}
                        <div className="absolute top-0 left-1/2 h-[800px] w-full -translate-x-1/2 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.12)_0%,_transparent_70%)]" />

                        {/* Animated Mesh Glow - Bikin visual gak boring */}
                        <div className="absolute top-20 left-1/4 h-64 w-64 animate-pulse bg-blue-600/10 blur-[120px]" />
                        <div
                            className="absolute right-1/4 bottom-20 h-96 w-96 animate-pulse bg-indigo-600/5 blur-[140px]"
                            style={{ animationDelay: '2s' }}
                        />

                        {/* Grid Pattern Subtle - Efek Engineer/SaaS Modern */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
                    </div>

                    <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                        >
                            {/* 2. Badge Status - Biar kelihatan 'Live' & Pro */}
                            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 backdrop-blur-md">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                                </span>
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-400/90 uppercase">
                                    Enterprise Edition 2026
                                </span>
                            </div>

                            {/* 3. Main Title - Semibold & Tighter Tracking */}
                            <h1 className="mb-8 text-5xl leading-[1.05] font-semibold tracking-tighter text-white sm:text-6xl lg:text-7xl">
                                Mengoptimalkan Efisiensi <br />
                                <span className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
                                    Operasional Bisnis Anda.
                                </span>
                            </h1>

                            {/* 4. Subtitle - More space, better readability */}
                            <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed font-normal text-gray-400 md:text-lg">
                                Platform manajemen SDM dan payroll terpadu yang
                                dirancang dengan presisi tinggi untuk mendukung
                                skalabilitas tim di era digital.
                            </p>

                            {/* 5. Interactive Buttons */}
                            <div className="mt-14 flex flex-wrap items-center justify-center gap-5">
                                <Link
                                    href="/register"
                                    className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-blue-600 px-10 py-4 text-sm font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_40px_rgba(37,99,235,0.3)] active:scale-95"
                                >
                                    <span className="relative z-10">
                                        Mulai Deployment
                                    </span>
                                    <ArrowRight
                                        size={16}
                                        className="relative z-10 transition-transform group-hover:translate-x-1"
                                    />
                                    {/* Hover Shimmer Effect */}
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                                </Link>

                                <button className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-10 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10 active:scale-95">
                                    <Zap
                                        size={16}
                                        className="text-blue-400 transition-transform group-hover:scale-125"
                                    />
                                    Lihat Demo Produk
                                </button>
                            </div>

                            {/* 6. Visual Hint - Scroll/Mouse Pointer */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1, duration: 1 }}
                                className="mt-24 flex flex-col items-center gap-3 text-gray-600"
                            >
                                <div className="h-10 w-[1px] bg-gradient-to-b from-blue-500/50 to-transparent" />
                                <span className="text-[10px] font-bold tracking-[0.3em] uppercase">
                                    System Ready
                                </span>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
                {/* Trusted By Section */}
                <section className="border-y border-white/5 bg-black/20 py-12">
                    <div className="mx-auto max-w-7xl px-6">
                        <p className="mb-8 text-center text-[11px] font-semibold tracking-[0.2em] text-gray-500 uppercase">
                            Dipercaya oleh industri terkemuka
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-12 opacity-30 contrast-125 grayscale">
                            {[
                                'ACME CORP',
                                'GLOBAL TECH',
                                'QUANTUM',
                                'NEXUS',
                                'APEX',
                            ].map((brand) => (
                                <span
                                    key={brand}
                                    className="text-xl font-bold tracking-tighter text-white"
                                >
                                    {brand}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Dashboard Preview Section */}
                <section id="control-center" className="px-6 py-24">
                    <div className="mx-auto max-w-7xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="rounded-[2.5rem] border border-white/5 bg-[#050508] p-3 shadow-2xl"
                        >
                            <div className="relative aspect-video overflow-hidden rounded-[2rem] bg-black lg:aspect-[21/9]">
                                <img
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070"
                                    alt="Dashboard"
                                    className="h-full w-full object-cover opacity-40"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />
                                <div className="absolute bottom-12 left-12">
                                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-[10px] font-bold tracking-widest text-blue-500 uppercase">
                                        Interface
                                    </div>
                                    <h2 className="mb-3 text-3xl font-bold text-white">
                                        Pusat Kendali Utama
                                    </h2>
                                    <p className="max-w-md font-normal text-gray-400">
                                        Antarmuka intuitif untuk monitoring KPI
                                        tim secara real-time tanpa latensi.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="px-6 py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-16 text-center">
                            <h2 className="mb-4 text-3xl font-bold text-white">
                                Fitur Inti Perusahaan
                            </h2>
                            <p className="mx-auto max-w-xl text-gray-500">
                                Solusi lengkap yang dirancang untuk efisiensi
                                maksimal.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {[
                                {
                                    icon: <Workflow size={22} />,
                                    title: 'Otomatisasi Alur Kerja',
                                    desc: 'Sederhanakan proses administratif rutin dengan logika otomatisasi yang cerdas.',
                                },
                                {
                                    icon: <Database size={22} />,
                                    title: 'Keamanan Data Utama',
                                    desc: 'Penyimpanan informasi karyawan terpusat dengan protokol keamanan tingkat tinggi.',
                                },
                                {
                                    icon: <BarChart3 size={22} />,
                                    title: 'Analitik Mendalam',
                                    desc: 'Dapatkan wawasan berbasis data untuk mendukung keputusan strategis bisnis Anda.',
                                },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="group rounded-3xl border border-white/5 bg-[#08080A] p-10 transition-all duration-300 hover:border-blue-500/30 hover:bg-[#0c0c0e]"
                                >
                                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/5 text-blue-500 transition-all group-hover:bg-blue-600 group-hover:text-white">
                                        {item.icon}
                                    </div>
                                    <h3 className="mb-4 text-xl font-bold text-white">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed font-normal text-gray-500">
                                        {item.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Security Section (NEW) */}
                <section
                    id="security"
                    className="border-y border-white/5 bg-[#050508] py-24"
                >
                    <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 md:grid-cols-2 lg:px-8">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold tracking-widest text-emerald-500 uppercase">
                                <ShieldCheck size={12} /> Security First
                            </div>
                            <h2 className="mb-6 text-4xl leading-tight font-bold text-white">
                                Keamanan Data Tanpa Kompromi.
                            </h2>
                            <p className="mb-10 text-lg leading-relaxed text-gray-400">
                                Kami memahami pentingnya privasi. Kinetix
                                menggunakan standar enkripsi AES-256 untuk
                                memastikan data perusahaan Anda tetap aman.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <div className="text-lg font-bold text-white">
                                        Enkripsi End-to-End
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Data hanya bisa diakses oleh pihak yang
                                        berwenang.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-lg font-bold text-white">
                                        Audit Berkala
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Pemindaian keamanan rutin untuk mencegah
                                        celah sistem.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 rounded-full bg-blue-600/10 blur-[100px]" />
                            <div className="relative rounded-3xl border border-white/10 bg-black p-8 shadow-2xl">
                                <div className="mb-8 flex items-center justify-between">
                                    <div className="flex gap-2">
                                        <div className="h-3 w-3 rounded-full bg-red-500/20" />
                                        <div className="h-3 w-3 rounded-full bg-yellow-500/20" />
                                        <div className="h-3 w-3 rounded-full bg-green-500/20" />
                                    </div>
                                    <Lock size={16} className="text-gray-600" />
                                </div>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className="h-4 w-full rounded bg-white/5"
                                            style={{
                                                width: `${100 - i * 15}%`,
                                            }}
                                        />
                                    ))}
                                    <div className="my-6 border-y border-white/5 py-4">
                                        <div className="flex items-center gap-3 text-sm font-bold tracking-widest text-emerald-500 uppercase">
                                            <ShieldCheck size={16} /> Encryption
                                            Verified
                                        </div>
                                    </div>
                                    {[1, 2].map((i) => (
                                        <div
                                            key={i}
                                            className="h-4 w-full rounded bg-white/5"
                                            style={{ width: `${80 + i * 5}%` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Infrastructure Section */}
                <section id="infrastructure" className="bg-black py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 lg:px-8">
                        <div className="group relative order-2 md:order-1">
                            <div className="absolute -inset-1 rounded-[2.5rem] bg-blue-600/20 opacity-0 blur transition duration-500 group-hover:opacity-100" />
                            <img
                                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
                                alt="Infrastructure"
                                className="relative rounded-[2rem] border border-white/10 opacity-80 shadow-xl transition-opacity group-hover:opacity-100"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500">
                                <Globe size={20} />
                            </div>
                            <h2 className="mb-6 text-4xl font-bold tracking-tight text-white">
                                Konektivitas Global.
                            </h2>
                            <p className="mb-8 text-lg leading-relaxed font-normal text-gray-400">
                                Deploy Kinetix di mana saja. Infrastruktur kami
                                tersebar di berbagai region untuk menjamin
                                stabilitas akses tim Anda.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'Latensi rendah di seluruh region',
                                    'Kepatuhan standar data internasional',
                                    'Uptime sistem mencapai 99.9%',
                                ].map((text, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center gap-3 text-sm font-medium text-gray-400"
                                    >
                                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/10">
                                            <CheckCircle2
                                                size={14}
                                                className="text-blue-500"
                                            />
                                        </div>
                                        {text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Final Call to Action (NEW) */}
                <section className="px-6 py-32">
                    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-blue-600 p-16 text-center shadow-2xl shadow-blue-500/20 md:p-24">
                        <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[100px]" />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="relative z-10"
                        >
                            <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">
                                Siap untuk Mentransformasi <br /> Operasional
                                Anda?
                            </h2>
                            <p className="mx-auto mb-12 max-w-2xl text-lg font-medium text-blue-100">
                                Gabung dengan ratusan perusahaan yang telah
                                beralih ke efisiensi maksimal bersama Kinetix.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link
                                    href="/register"
                                    className="rounded-xl bg-white px-10 py-5 text-[15px] font-bold text-blue-600 transition-all hover:bg-gray-100"
                                >
                                    Mulai Sekarang
                                </Link>
                                <button className="rounded-xl border border-white/20 bg-white/10 px-10 py-5 text-[15px] font-bold text-white transition-all hover:bg-white/20">
                                    Hubungi Tim Sales
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-[#020204] py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-16 flex flex-col items-start justify-between gap-12 md:flex-row">
                        <div className="space-y-6">
                            <Logo />
                            <p className="max-w-xs text-sm leading-relaxed text-gray-500">
                                Platform operasional masa depan untuk tim yang
                                mengutamakan kecepatan dan presisi.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-12 md:grid-cols-3">
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                                    Produk
                                </h4>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li>
                                        <a
                                            href="#"
                                            className="transition-colors hover:text-blue-500"
                                        >
                                            Fitur
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="transition-colors hover:text-blue-500"
                                        >
                                            Integrasi
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="transition-colors hover:text-blue-500"
                                        >
                                            Harga
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                                    Perusahaan
                                </h4>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li>
                                        <a
                                            href="#"
                                            className="transition-colors hover:text-blue-500"
                                        >
                                            Tentang Kami
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="transition-colors hover:text-blue-500"
                                        >
                                            Karir
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="transition-colors hover:text-blue-500"
                                        >
                                            Kontak
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row">
                        <div className="text-[11px] font-medium tracking-wide text-gray-600">
                            &copy; 2026 Kinetix Labs. Seluruh hak cipta
                            dilindungi. Built with precision.
                        </div>
                        <div className="flex gap-6 text-[11px] font-bold tracking-widest text-gray-600 uppercase">
                            <a href="#" className="hover:text-white">
                                Privacy Policy
                            </a>
                            <a href="#" className="hover:text-white">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
