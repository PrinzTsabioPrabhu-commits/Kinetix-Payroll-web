import React from 'react';
import { Link, Head, useForm } from '@inertiajs/react';
import { ArrowRight, Mail, Lock } from 'lucide-react';


export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <Head title="Selamat Datang Kembali" />
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                    Email
                </label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="email"
                        type="email"
                        required
                        placeholder="admin@kinetix.com"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="flex h-12 w-full rounded-xl border border-input bg-background px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all hover:border-muted-foreground/30"
                    />
                </div>
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                        Kata Sandi
                    </label>
                    <Link href="/forgot-password" className="text-xs font-medium text-primary hover:underline">
                        Lupa sandi?
                    </Link>
                </div>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="password"
                        type="password"
                        required
                        placeholder="••••••••"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="flex h-12 w-full rounded-xl border border-input bg-background px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all hover:border-muted-foreground/30"
                    />
                </div>
                {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>
            
            <div className="flex items-center space-x-3">
                <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    checked={data.remember}
                    onChange={(e) => setData('remember', e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="remember" className="text-sm">Ingat saya</label>
            </div>

            <div className="pt-2">
                <button 
                    type="submit" 
                    disabled={processing}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]"
                >
                    {processing ? 'Memproses...' : 'Masuk ke Dashboard'}
                    {!processing && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                </button>
            </div>

            <div className="mt-8 text-center text-sm text-muted-foreground">
                Belum memiliki akun?{' '}
                <Link href="/register" className="font-medium text-primary hover:underline">
                    Daftar sekarang
                </Link>
            </div>
        </form>
    );
}

Login.layout = {
    title: 'Selamat Datang Kembali',
    description: 'Masukkan kredensial Anda untuk mengakses pusat kendali Kinetix.',
};
