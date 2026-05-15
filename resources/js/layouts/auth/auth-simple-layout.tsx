import { Link } from '@inertiajs/react';
import type { AuthLayoutProps } from '@/types';
import { motion } from 'framer-motion';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-screen bg-background">
            {/* Left Form Section */}
            <div className="flex w-full flex-col justify-center px-8 sm:px-16 lg:w-1/2 lg:px-24">
                <div className="mx-auto w-full max-w-sm">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Brand */}
                        <Link href="/" className="flex items-center gap-3 mb-12">
                            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                                <span className="text-primary-foreground font-bold text-xl">K</span>
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-foreground">Kinetix</span>
                        </Link>

                        <div className="mb-8">
                            <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
                            {description && (
                                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                            )}
                        </div>

                        {children}
                    </motion.div>
                </div>
            </div>

            {/* Right Visual Section (Hidden on Mobile) */}
            <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-primary">
                {/* Abstract Premium Shapes */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl filter"></div>
                <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl filter"></div>
                
                <div className="absolute inset-0 flex flex-col justify-center p-24 text-primary-foreground">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h2 className="text-4xl font-bold tracking-tight mb-6 leading-tight">
                            Platform Penggajian <br/>
                            <span className="text-blue-400">Presisi Tinggi.</span>
                        </h2>
                        <p className="text-lg text-primary-foreground/80 max-w-md leading-relaxed">
                            Sinkronisasi data real-time, manajemen absensi tanpa batas, dan otomatisasi slip gaji. Pusat kendali operasional yang sesungguhnya.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
