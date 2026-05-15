import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { usePage, Link } from '@inertiajs/react';
import { 
    Users, Wallet, Clock, CalendarCheck, 
    ArrowUpRight, ArrowDownRight, TrendingUp,
    ChevronRight, Activity, Plus, BarChart3,
    FileText, AlertCircle, CheckCircle2, TrendingDown
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const statusConfig = {
    pending:  { label: 'Menunggu', cls: 'bg-amber-500/10 text-amber-600' },
    approved: { label: 'Disetujui', cls: 'bg-emerald-500/10 text-emerald-600' },
    rejected: { label: 'Ditolak', cls: 'bg-rose-500/10 text-rose-600' },
};

export default function Dashboard() {
    const { props } = usePage();
    const { stats, recentLeaves, recentEmployees } = props as any;
    const user = (props as any).auth?.user || { name: 'Admin' };

    const statCards = [
        {
            label: 'Karyawan Aktif',
            value: stats?.totalEmployees ?? 0,
            change: stats?.employeeGrowth ? `${stats.employeeGrowth > 0 ? '+' : ''}${stats.employeeGrowth}% dari bulan lalu` : 'Total terdaftar',
            icon: Users,
            color: 'text-blue-600',
            bg: 'bg-blue-500/10',
            href: '/employees',
            trend: stats?.employeeGrowth ? (stats.employeeGrowth > 0 ? 'up' : 'down') : null,
        },
        {
            label: 'Total Payroll Bulan Ini',
            value: formatCurrency(stats?.totalPayroll ?? 0),
            change: stats?.payrollGrowth ? `${stats.payrollGrowth > 0 ? '+' : ''}${stats.payrollGrowth}% dari bulan lalu` : stats?.latestPeriod ?? '-',
            icon: Wallet,
            color: 'text-emerald-600',
            bg: 'bg-emerald-500/10',
            href: '/payroll',
            trend: stats?.payrollGrowth ? (stats.payrollGrowth > 0 ? 'up' : 'down') : null,
        },
        {
            label: 'Tingkat Kehadiran',
            value: `${stats?.attendanceRate ?? 0}%`,
            change: stats?.attendanceTrend ? `${stats.attendanceTrend > 0 ? '+' : ''}${stats.attendanceTrend}% dari minggu lalu` : 'Dari total aktif',
            icon: Clock,
            color: 'text-amber-600',
            bg: 'bg-amber-500/10',
            href: '/attendance',
            trend: stats?.attendanceTrend ? (stats.attendanceTrend > 0 ? 'up' : 'down') : null,
        },
        {
            label: 'Pengajuan Cuti Menunggu',
            value: stats?.pendingLeaves ?? 0,
            change: stats?.urgentLeaves ? `${stats.urgentLeaves} mendesak` : 'Perlu persetujuan',
            icon: CalendarCheck,
            color: 'text-indigo-600',
            bg: 'bg-indigo-500/10',
            href: '/leave',
            urgent: stats?.urgentLeaves > 0,
        },
    ];

    return (
        <AppLayout title="Dashboard">
            <div className="space-y-8 max-w-7xl">
                {/* Greeting */}
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Selamat Datang, {user.name} 👋</h1>
                        <p className="text-sm text-muted-foreground mt-1">Berikut ringkasan operasional Kinetix hari ini.</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-3">
                        <Link href="/employees/create"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                            <Plus className="h-4 w-4" /> Tambah Karyawan
                        </Link>
                        <Link href="/payroll/create"
                            className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">
                            <Wallet className="h-4 w-4" /> Buat Periode
                        </Link>
                    </div>
                </div>

                {/* Enhanced Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {statCards.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07, duration: 0.3 }}
                        >
                            <Link href={stat.href} className="block group">
                                <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border/50">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={cn("p-3 rounded-xl", stat.bg)}>
                                                <stat.icon className={cn("h-6 w-6", stat.color)} />
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {stat.trend && (
                                                    <div className={cn(
                                                        "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
                                                        stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                                                    )}>
                                                        {stat.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                                    </div>
                                                )}
                                                {stat.urgent && (
                                                    <div className="relative">
                                                        <AlertCircle className="h-4 w-4 text-rose-500 animate-pulse" />
                                                    </div>
                                                )}
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                                            <p className="text-sm font-medium text-foreground">{stat.label}</p>
                                            <p className="text-xs text-muted-foreground">{stat.change}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Enhanced Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Recent Leave Requests */}
                    <Card className="lg:col-span-3">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <div className="flex items-center gap-2">
                                <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                                <CardTitle className="text-sm font-semibold">Pengajuan Cuti Terbaru</CardTitle>
                            </div>
                            <Link href="/leave">
                                <Button variant="ghost" size="sm" className="text-xs">
                                    Lihat Semua
                                    <ChevronRight className="h-3 w-3 ml-1" />
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {!recentLeaves || recentLeaves.length === 0 ? (
                                <div className="py-8 text-center text-sm text-muted-foreground">
                                    <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    Tidak ada pengajuan cuti.
                                </div>
                            ) : recentLeaves.map((item: any) => {
                                const cfg = statusConfig[item.status as keyof typeof statusConfig] ?? statusConfig.pending;
                                return (
                                    <div key={item.id} className="flex items-center justify-between py-3.5 hover:bg-muted/30 transition-colors rounded-lg px-2">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0">
                                                {(item.name || 'K').charAt(0)}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium leading-none truncate">{item.name}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[200px]">{item.reason}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 shrink-0">
                                            <span className="text-xs text-muted-foreground hidden sm:block">{item.date}</span>
                                            <Badge variant={item.status === 'approved' ? 'default' : item.status === 'rejected' ? 'destructive' : 'secondary'} className="text-[10px] px-2 py-1">
                                                {cfg.label}
                                            </Badge>
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>

                    {/* Recent Employees */}
                    <Card className="lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <CardTitle className="text-sm font-semibold">Karyawan Terbaru</CardTitle>
                            </div>
                            <Link href="/employees">
                                <Button variant="ghost" size="sm" className="text-xs">
                                    Lihat Semua
                                    <ChevronRight className="h-3 w-3 ml-1" />
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {!recentEmployees || recentEmployees.length === 0 ? (
                                <div className="py-8 text-center text-sm text-muted-foreground">
                                    <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    Belum ada karyawan.
                                </div>
                            ) : recentEmployees.map((emp: any) => (
                                <Link key={emp.id} href={`/employees/${emp.id}`} className="flex items-center gap-3 py-3.5 hover:bg-muted/30 transition-colors rounded-lg px-2">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0">
                                        {(emp.name || 'K').charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{emp.name}</p>
                                        <p className="text-xs text-muted-foreground">{emp.emp_id}</p>
                                    </div>
                                    <Badge variant={emp.status === 'active' ? 'default' : 'secondary'} className="text-[10px]">
                                        {emp.status === 'active' ? 'Aktif' : 'Nonaktif'}
                                    </Badge>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Enhanced Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-semibold">Aksi Cepat</CardTitle>
                        <CardDescription className="text-xs">Tugas yang sering dilakukan</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { label: 'Tambah Karyawan', icon: Users, href: '/employees/create', color: 'text-blue-600 bg-blue-500/10 border-blue-200' },
                                { label: 'Buat Slip Gaji', icon: Wallet, href: '/payslips/create', color: 'text-emerald-600 bg-emerald-500/10 border-emerald-200' },
                                { label: 'Catat Kehadiran', icon: Clock, href: '/attendance/create', color: 'text-amber-600 bg-amber-500/10 border-amber-200' },
                                { label: 'Ajukan Cuti', icon: CalendarCheck, href: '/leave-requests/create', color: 'text-indigo-600 bg-indigo-500/10 border-indigo-200' },
                            ].map(action => (
                                <Link key={action.label} href={action.href}
                                    className="group">
                                    <div className="flex flex-col items-center gap-3 rounded-xl border p-4 text-center hover:bg-muted transition-all hover:-translate-y-1 duration-300">
                                        <div className={cn("p-3 rounded-xl border", action.color)}>
                                            <action.icon className={cn("h-6 w-6", action.color.split(' ')[0])} />
                                        </div>
                                        <span className="text-xs font-medium">{action.label}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
