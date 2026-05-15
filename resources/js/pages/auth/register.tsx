import React from 'react';
import { Link, Head, useForm } from '@inertiajs/react';
import { ArrowRight, Mail, Lock, User, Building } from 'lucide-react';


export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Head title="Buat Akun Perusahaan" />
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="name">
                    Nama Lengkap
                </label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="name"
                        type="text"
                        required
                        placeholder="Budi Santoso"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="flex h-11 w-full rounded-xl border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-muted-foreground/30"
                    />
                </div>
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="email">
                    Email Kerja
                </label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="email"
                        type="email"
                        required
                        placeholder="budi@perusahaan.com"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="flex h-11 w-full rounded-xl border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-muted-foreground/30"
                    />
                </div>
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="password">
                    Kata Sandi
                </label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="password"
                        type="password"
                        required
                        placeholder="Minimal 8 karakter"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="flex h-11 w-full rounded-xl border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-muted-foreground/30"
                    />
                </div>
                {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="password_confirmation">
                    Konfirmasi Sandi
                </label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="password_confirmation"
                        type="password"
                        required
                        placeholder="Minimal 8 karakter"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className="flex h-11 w-full rounded-xl border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-muted-foreground/30"
                    />
                </div>
            </div>

            <div className="pt-4">
                <button 
                    type="submit" 
                    disabled={processing}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 active:scale-[0.98]"
                >
                    {processing ? 'Mendaftarkan...' : 'Daftar Sekarang'}
                    {!processing && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                </button>
            </div>

            <div className="mt-6 text-center text-sm text-muted-foreground">
                Sudah memiliki akun?{' '}
                <Link href="/login" className="font-medium text-primary hover:underline">
                    Masuk di sini
                </Link>
            </div>
        </form>
    );
}

Register.layout = {
    title: 'Buat Akun Perusahaan',
    description: 'Mulai kelola operasional SDM Anda dengan efisiensi maksimal.',
};
