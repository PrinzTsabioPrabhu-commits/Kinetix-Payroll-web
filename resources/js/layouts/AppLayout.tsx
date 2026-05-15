import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import Sidebar from '@/components/Sidebar';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'sonner';

interface AppLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: AppLayoutProps) {
    const { url } = usePage();

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Head title={title ? `${title} — Kinetix` : 'Kinetix HRM'} />

            <Sidebar />

            <div className="pl-64 min-h-screen flex flex-col">
                {/* Topbar */}
                <header className="sticky top-0 z-30 h-16 flex items-center border-b border-border/60 bg-background/80 backdrop-blur-sm px-8">
                    <div className="flex-1" />
                    <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
                        <span className="text-xs font-medium text-muted-foreground">Sistem Online</span>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 px-8 py-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={url}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            <Toaster
                position="top-right"
                toastOptions={{
                    classNames: {
                        toast: 'rounded-xl border border-border shadow-lg',
                    }
                }}
            />
        </div>
    );
}
