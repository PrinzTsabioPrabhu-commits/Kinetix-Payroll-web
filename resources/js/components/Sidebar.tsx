import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Users, 
    Wallet, 
    CalendarCheck, 
    FileText, 
    LogOut,
    Clock,
    ChevronRight,
    Settings,
    Activity,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Karyawan', href: '/employees', icon: Users },
    { name: 'Payroll', href: '/payroll', icon: Wallet },
    { name: 'Kehadiran', href: '/attendance', icon: Clock },
    { name: 'Cuti & Izin', href: '/leave', icon: CalendarCheck },
    { name: 'Slip Gaji', href: '/payslips', icon: FileText },
];

export default function Sidebar() {
    const { url, props } = usePage();
    const user = (props as any).auth?.user || { name: 'Admin Kinetix', email: 'admin@kinetix.id' };

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 flex flex-col border-r border-border/60 bg-card">
            {/* Brand */}
            <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border/60 px-5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/25">
                    <Activity className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
                </div>
                <div>
                    <span className="text-sm font-bold tracking-tight text-foreground">Kinetix</span>
                    <p className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">HRM Platform</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
                <p className="px-3 pb-2 text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">Menu Utama</p>
                {navigation.map((item) => {
                    const isActive = url === item.href || url.startsWith(item.href + '/');
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className={cn(
                                "h-4 w-4 shrink-0 transition-colors",
                                isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                            )} />
                            <span className="flex-1">{item.name}</span>
                            {isActive && <ChevronRight className="h-3.5 w-3.5 text-primary-foreground/70" />}
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            <div className="shrink-0 border-t border-border/60 p-3 space-y-1">
                <Link
                    href="/settings/profile"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted transition-colors group"
                >
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-primary">
                            {(user.name || 'A').charAt(0).toUpperCase()}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate leading-none">{user.name}</p>
                        <p className="text-[11px] text-muted-foreground truncate mt-0.5">{user.email || 'Administrator'}</p>
                    </div>
                    <Settings className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </Link>
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                >
                    <LogOut className="h-4 w-4" />
                    Keluar
                </Link>
            </div>
        </aside>
    );
}
