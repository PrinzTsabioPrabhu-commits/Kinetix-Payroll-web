import React, { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { usePage, Link } from '@inertiajs/react';
import { Wallet, Plus, FileText, CheckCircle2, Clock, ChevronRight, Eye, Edit, Trash2, Search, Calendar, TrendingUp, TrendingDown, AlertCircle, BarChart3, Users, DollarSign, Activity } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface PayrollPeriod {
    id: string | number;
    name: string;
    start_date: string;
    end_date: string;
    status: 'completed' | 'processing' | 'draft';
    total_amount: number;
    employees_count: number;
}

interface PayrollStats {
    periods: PayrollPeriod[];
    totalEmployees: number;
}

export default function PayrollIndex() {
    const { props } = usePage();
    const periods = (props as any).periods || [];
    const totalEmployees = (props as any).totalEmployees || 0;
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [yearFilter, setYearFilter] = useState('all');

    const filtered = periods.filter((p: any) => {
        const matchesSearch = (p.name || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
        const matchesYear = yearFilter === 'all' || (p.start_date && p.start_date.includes(yearFilter));
        return matchesSearch && matchesStatus && matchesYear;
    });

    const latestPeriod = periods.length > 0 ? periods[0] : null;
    const completedPeriods = periods.filter((p: any) => p.status === 'completed');
    const totalPayrollAmount = completedPeriods.reduce((sum: number, p: any) => sum + (p.total_amount || 0), 0);
    const averagePayroll = completedPeriods.length > 0 ? totalPayrollAmount / completedPeriods.length : 0;
    const years: string[] = [...new Set(periods.map((p: any) => p.start_date?.split('-')[0]).filter(Boolean))] as string[];

    return (
        <AppLayout title="Manajemen Payroll">
            <div className="space-y-8">
                {/* Enhanced Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Manajemen Payroll</h1>
                        <p className="text-muted-foreground mt-1">Kelola siklus penggajian bulanan dan distribusi slip gaji.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm">
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Laporan
                        </Button>
                        <Link href="/payroll/create">
                            <Button>
                                <Plus className="h-4 w-4 mr-2" />
                                Buat Periode Baru
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Payroll Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Periode</p>
                                    <p className="text-2xl font-bold">{periods.length}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{completedPeriods.length} selesai</p>
                                </div>
                                <div className="p-2 rounded-lg bg-blue-100">
                                    <Calendar className="h-5 w-5 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Payroll</p>
                                    <p className="text-2xl font-bold">{formatCurrency(totalPayrollAmount)}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Semua periode</p>
                                </div>
                                <div className="p-2 rounded-lg bg-emerald-100">
                                    <DollarSign className="h-5 w-5 text-emerald-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Rata-rata Payroll</p>
                                    <p className="text-2xl font-bold">{formatCurrency(averagePayroll)}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Per periode</p>
                                </div>
                                <div className="p-2 rounded-lg bg-amber-100">
                                    <TrendingUp className="h-5 w-5 text-amber-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Karyawan Aktif</p>
                                    <p className="text-2xl font-bold">{totalEmployees}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Terdaftar</p>
                                </div>
                                <div className="p-2 rounded-lg bg-purple-100">
                                    <Users className="h-5 w-5 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Enhanced Filters */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Cari periode payroll..."
                                    className="pl-9"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={(value: string) => setStatusFilter(value)}>
                                    <SelectTrigger className="w-full sm:w-40">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="completed">Selesai</SelectItem>
                                        <SelectItem value="processing">Proses</SelectItem>
                                        <SelectItem value="draft">Draf</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Select value={yearFilter} onValueChange={(value: string) => setYearFilter(value)}>
                                    <SelectTrigger className="w-full sm:w-32">
                                        <SelectValue placeholder="Tahun" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua</SelectItem>
                                        {years.map((year: string) => (
                                            <SelectItem key={year} value={year}>{year}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Enhanced Sidebar: Latest Period Summary */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="relative overflow-hidden">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <Wallet className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg">Periode Terbaru</CardTitle>
                                        <CardDescription>{latestPeriod?.name || 'Belum Ada'}</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {latestPeriod ? (
                                    <>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Total Gaji</span>
                                                <span className="text-xl font-bold">{formatCurrency(latestPeriod.total_amount || 0)}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Slip Dibuat</span>
                                                <Badge variant="secondary">{latestPeriod.employees_count || 0}</Badge>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Periode</span>
                                                <span className="text-xs font-medium">{latestPeriod.start_date} - {latestPeriod.end_date}</span>
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t">
                                            <div className="flex items-center justify-between">
                                                <Badge variant={latestPeriod.status === 'completed' ? 'default' : latestPeriod.status === 'processing' ? 'secondary' : 'outline'} className="text-xs">
                                                    {latestPeriod.status === 'completed' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                                                    {latestPeriod.status === 'completed' ? 'Selesai' : latestPeriod.status === 'processing' ? 'Proses' : 'Draf'}
                                                </Badge>
                                                {latestPeriod.status === 'completed' && (
                                                    <div className="flex items-center text-emerald-600">
                                                        <CheckCircle2 className="h-4 w-4 mr-1" />
                                                        <span className="text-xs font-medium">Selesai</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <Link href={`/payroll/${latestPeriod.id}`} className="w-full">
                                            <Button className="w-full">
                                                Lihat Detail Periode
                                                <ChevronRight className="h-4 w-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </>
                                ) : (
                                    <div className="text-center py-8">
                                        <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                        <p className="text-sm text-muted-foreground">Belum ada periode payroll.</p>
                                        <Link href="/payroll/create" className="mt-4 inline-block">
                                            <Button variant="outline" size="sm">
                                                <Plus className="h-4 w-4 mr-2" />
                                                Buat Periode Baru
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Enhanced Statistics */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Statistik Payroll</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="text-center p-3 rounded-lg bg-muted/50">
                                        <p className="text-2xl font-bold">{periods.length}</p>
                                        <p className="text-xs text-muted-foreground">Total Periode</p>
                                    </div>
                                    <div className="text-center p-3 rounded-lg bg-muted/50">
                                        <p className="text-2xl font-bold">{completedPeriods.length}</p>
                                        <p className="text-xs text-muted-foreground">Selesai</p>
                                    </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Karyawan Aktif</span>
                                        <span className="font-medium">{totalEmployees}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Total Dibayarkan</span>
                                        <span className="font-medium">{formatCurrency(totalPayrollAmount)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Rata-rata/Periode</span>
                                        <span className="font-medium">{formatCurrency(averagePayroll)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Enhanced Periods List */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg">Riwayat Penggajian</CardTitle>
                                    <Badge variant="secondary" className="text-xs">
                                        {filtered.length} dari {periods.length} periode
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                {filtered.length === 0 ? (
                                    <div className="text-center py-12">
                                        <Calendar className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                        <p className="text-muted-foreground">Tidak ada periode payroll ditemukan.</p>
                                        <Link href="/payroll/create" className="mt-4 inline-block">
                                            <Button variant="outline" size="sm">
                                                <Plus className="h-4 w-4 mr-2" />
                                                Buat Periode Baru
                                            </Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-border">
                                        {filtered.map((period: any) => (
                                            <div key={period.id} className="p-6 hover:bg-muted/30 transition-colors group">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                    <div className="flex items-start gap-4">
                                                        <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center shrink-0",
                                                            period.status === 'completed' ? "bg-emerald-100 text-emerald-600" :
                                                            period.status === 'processing' ? "bg-indigo-100 text-indigo-600" :
                                                            "bg-amber-100 text-amber-600"
                                                        )}>
                                                            <FileText className="h-6 w-6" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <h3 className="text-lg font-semibold">{period.name}</h3>
                                                                <Badge variant={period.status === 'completed' ? 'default' : period.status === 'processing' ? 'secondary' : 'outline'} className="text-xs">
                                                                    {period.status === 'completed' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                                                                    {period.status === 'completed' ? 'Selesai' : period.status === 'processing' ? 'Proses' : 'Draf'}
                                                                </Badge>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground mb-2">{period.start_date} s/d {period.end_date}</p>
                                                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                                <span className="flex items-center gap-1">
                                                                    <Users className="h-3 w-3" />
                                                                    {period.employees_count || 0} Slip
                                                                </span>
                                                                <span className="flex items-center gap-1">
                                                                    <Calendar className="h-3 w-3" />
                                                                    {period.start_date?.split('-')[0]}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <div className="text-right">
                                                            <p className="text-xl font-bold tracking-tight">{formatCurrency(period.total_amount || 0)}</p>
                                                            <p className="text-xs text-muted-foreground">Total Payroll</p>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <Link href={`/payroll/${period.id}`} className="p-2 hover:bg-muted rounded-lg transition-colors" title="Detail">
                                                                <Eye className="h-4 w-4" />
                                                            </Link>
                                                            <Link href={`/payroll/${period.id}/edit`} className="p-2 hover:bg-muted rounded-lg transition-colors" title="Ubah">
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                            <Link href={`/payroll/${period.id}`} method="delete" as="button" className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors" title="Hapus">
                                                                <Trash2 className="h-4 w-4" />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
