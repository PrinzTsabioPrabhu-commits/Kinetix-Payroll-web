import React, { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import { 
    FileText, 
    Download,
    Eye,
    Calendar,
    Search,
    Plus,
    Edit,
    Trash2,
    Filter,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Users,
    CheckCircle2,
    Clock,
    AlertCircle,
    BarChart3,
    Receipt
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function PayslipsIndex() {
    const { props } = usePage();
    const payslips = (props as any).payslips || [];
    const user = (props as any).auth?.user || { role: 'admin' };
    const isAdmin = true;
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [periodFilter, setPeriodFilter] = useState('all');

    const filteredPayslips = payslips.filter((slip: any) => {
        const matchesSearch = isAdmin ? 
            ((slip.employee?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
             (slip.payroll_period?.name || '').toLowerCase().includes(searchTerm.toLowerCase())) :
            (slip.payroll_period?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || slip.status === statusFilter;
        const matchesPeriod = periodFilter === 'all' || (slip.payroll_period?.name === periodFilter);
        return matchesSearch && matchesStatus && matchesPeriod;
    });

    const totalNetSalary = filteredPayslips.reduce((sum: number, slip: any) => sum + (slip.net_salary || 0), 0);
    const totalBasicSalary = filteredPayslips.reduce((sum: number, slip: any) => sum + (slip.basic_salary || 0), 0);
    const totalAllowances = filteredPayslips.reduce((sum: number, slip: any) => sum + (slip.total_allowance || 0), 0);
    const totalDeductions = filteredPayslips.reduce((sum: number, slip: any) => sum + (slip.total_deduction || 0), 0);
    const paidPayslips = filteredPayslips.filter((slip: any) => slip.status === 'paid').length;
    const periods = [...new Set(payslips.map((slip: any) => slip.payroll_period?.name).filter(Boolean))];

    return (
        <AppLayout title="Slip Gaji">
            <div className="space-y-8">
                {/* Enhanced Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Slip Gaji</h1>
                        <p className="text-muted-foreground mt-1">
                            {isAdmin ? 'Kelola dan distribusikan slip gaji karyawan.' : 'Akses riwayat slip gaji bulanan Anda.'}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Export
                        </Button>
                        {isAdmin && (
                            <Link href="/payslips/create">
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Buat Slip Gaji
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Slip Gaji</p>
                                    <p className="text-2xl font-bold">{filteredPayslips.length}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{paidPayslips} dibayar</p>
                                </div>
                                <div className="p-2 rounded-lg bg-blue-100">
                                    <Receipt className="h-5 w-5 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Gaji Bersih</p>
                                    <p className="text-2xl font-bold">{formatCurrency(totalNetSalary)}</p>
                                    <p className="text-xs text-muted-foreground mt-1">THP keseluruhan</p>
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
                                    <p className="text-sm font-medium text-muted-foreground">Total Tunjangan</p>
                                    <p className="text-2xl font-bold">{formatCurrency(totalAllowances)}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Keseluruhan</p>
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
                                    <p className="text-sm font-medium text-muted-foreground">Total Potongan</p>
                                    <p className="text-2xl font-bold">{formatCurrency(totalDeductions)}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Keseluruhan</p>
                                </div>
                                <div className="p-2 rounded-lg bg-rose-100">
                                    <TrendingDown className="h-5 w-5 text-rose-600" />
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
                                    placeholder={isAdmin ? "Cari karyawan atau periode..." : "Cari periode..."}
                                    className="pl-9"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger className="w-full sm:w-40">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="paid">Dibayar</SelectItem>
                                        <SelectItem value="generated">Terbuat</SelectItem>
                                        <SelectItem value="draft">Draf</SelectItem>
                                    </SelectContent>
                                </Select>
                                {periods.length > 0 && (
                                    <Select value={periodFilter} onValueChange={setPeriodFilter}>
                                        <SelectTrigger className="w-full sm:w-40">
                                            <SelectValue placeholder="Periode" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua Periode</SelectItem>
                                            {periods.map((period: any) => (
                                                <SelectItem key={period} value={period}>{period}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                                <Button variant="outline" size="icon">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                {/* Enhanced Table */}
                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Data Slip Gaji</CardTitle>
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs">
                                    {filteredPayslips.length} slip gaji
                                </Badge>
                                {isAdmin && (
                                    <Badge variant="outline" className="text-xs">
                                        {paidPayslips} dibayar
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="bg-muted/30 border-b border-border">
                                    <tr>
                                        {isAdmin && <th className="h-12 px-6 font-medium text-muted-foreground">Karyawan</th>}
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Periode</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Gaji Pokok</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Tunjangan</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Potongan</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Gaji Bersih (THP)</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-6 font-medium text-right text-muted-foreground">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {filteredPayslips.length === 0 ? (
                                        <tr>
                                            <td colSpan={isAdmin ? 8 : 7} className="text-center py-12">
                                                <div className="flex flex-col items-center gap-2">
                                                    <AlertCircle className="h-8 w-8 text-muted-foreground" />
                                                    <p className="text-muted-foreground">Belum ada slip gaji tercatat.</p>
                                                    {isAdmin && (
                                                        <Link href="/payslips/create" className="mt-2">
                                                            <Button variant="outline" size="sm">
                                                                <Plus className="h-4 w-4 mr-2" />
                                                                Buat Slip Gaji
                                                            </Button>
                                                        </Link>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ) : filteredPayslips.map((slip: any) => (
                                        <tr key={slip.id} className="hover:bg-muted/30 transition-colors">
                                            {isAdmin && (
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs">
                                                            {(slip.employee?.name || 'K').charAt(0)}
                                                        </div>
                                                        <div className="font-medium text-foreground">{slip.employee?.name || '-'}</div>
                                                    </div>
                                                </td>
                                            )}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                                    <span className="font-medium text-foreground">{slip.payroll_period?.name || 'Manual'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground">{formatCurrency(slip.basic_salary)}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1 text-emerald-600 font-medium">
                                                    <TrendingUp className="h-3 w-3" />
                                                    +{formatCurrency(slip.total_allowance)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1 text-rose-600 font-medium">
                                                    <TrendingDown className="h-3 w-3" />
                                                    -{formatCurrency(slip.total_deduction)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1">
                                                    <DollarSign className="h-4 w-4 text-emerald-600" />
                                                    <span className="font-bold text-foreground">{formatCurrency(slip.net_salary)}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={slip.status === 'paid' ? 'default' : slip.status === 'generated' ? 'secondary' : 'outline'} className="text-xs">
                                                    {slip.status === 'paid' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : slip.status === 'generated' ? <FileText className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                                                    {slip.status === 'paid' ? 'Dibayar' : slip.status === 'generated' ? 'Terbuat' : 'Draf'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link 
                                                        href={`/payslips/${slip.id}`}
                                                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                        title="Lihat Detail"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                    {isAdmin && (
                                                        <Link 
                                                            href={`/payslips/${slip.id}/edit`}
                                                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                            title="Ubah Slip"
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Link>
                                                    )}
                                                    {isAdmin && (
                                                        <Link 
                                                            href={`/payslips/${slip.id}`}
                                                            method="delete"
                                                            as="button"
                                                            className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
                                                            title="Hapus"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Link>
                                                    )}
                                                    <Link 
                                                        href={`/payslips/${slip.id}/download`}
                                                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                        title="Download PDF"
                                                    >
                                                        <Download className="h-4 w-4" />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

