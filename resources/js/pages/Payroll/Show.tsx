import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, CheckCircle2, Clock, DollarSign, Users, Calendar, Eye } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

export default function PayrollShow() {
    const { props } = usePage();
    const period: any = props.period;
    const payslips: any[] = (props.payslips as any[]) || [];

    return (
        <AppLayout title={`Payroll - ${period.name}`}>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/payroll" className="p-2 hover:bg-muted rounded-xl transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">{period.name}</h1>
                            <p className="text-muted-foreground mt-1">{period.start_date} s/d {period.end_date}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href={`/payroll/${period.id}/edit`}
                            className="inline-flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">
                            <Edit className="h-4 w-4" /> Ubah Periode
                        </Link>
                        <Link href={`/payroll/${period.id}`} method="delete" as="button"
                            className="inline-flex items-center gap-2 rounded-xl bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive/90 transition-colors">
                            <Trash2 className="h-4 w-4" /> Hapus
                        </Link>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary"><DollarSign className="h-5 w-5" /></div>
                            <span className="text-sm text-muted-foreground font-medium">Total Gaji</span>
                        </div>
                        <p className="text-2xl font-bold">{formatCurrency(period.total_amount || 0)}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600"><Users className="h-5 w-5" /></div>
                            <span className="text-sm text-muted-foreground font-medium">Jumlah Slip</span>
                        </div>
                        <p className="text-2xl font-bold">{period.employees_count || 0} Slip</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className={cn("p-2 rounded-lg",
                                period.status === 'completed' ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                            )}>{period.status === 'completed' ? <CheckCircle2 className="h-5 w-5" /> : <Clock className="h-5 w-5" />}</div>
                            <span className="text-sm text-muted-foreground font-medium">Status</span>
                        </div>
                        <p className="text-2xl font-bold capitalize">{period.status === 'completed' ? 'Selesai' : period.status === 'processing' ? 'Proses' : 'Draf'}</p>
                    </div>
                </div>

                {/* Payslips Table */}
                <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                    <div className="border-b border-border px-6 py-4 flex items-center justify-between">
                        <h2 className="font-semibold">Daftar Slip Gaji di Periode Ini</h2>
                        <Link href="/payslips/create"
                            className="text-sm font-medium text-primary hover:underline">+ Tambah Slip</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-muted/30">
                                <tr>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">Karyawan</th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">Gaji Pokok</th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">Tunjangan</th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">Potongan</th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">THP</th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">Status</th>
                                    <th className="h-12 px-6 font-medium text-right text-muted-foreground">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {payslips.length === 0 ? (
                                    <tr><td colSpan={7} className="text-center py-8 text-muted-foreground">Belum ada slip gaji di periode ini.</td></tr>
                                ) : payslips.map((slip: any) => (
                                    <tr key={slip.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs">
                                                    {(slip.employee?.name || 'K').charAt(0)}
                                                </div>
                                                <div>
                                                    <span className="font-medium">{slip.employee?.name || '-'}</span>
                                                    <p className="text-xs text-muted-foreground">{slip.employee?.emp_id || ''}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground">{formatCurrency(slip.basic_salary)}</td>
                                        <td className="px-6 py-4 text-emerald-600 font-medium">+{formatCurrency(slip.total_allowance)}</td>
                                        <td className="px-6 py-4 text-rose-600 font-medium">-{formatCurrency(slip.total_deduction)}</td>
                                        <td className="px-6 py-4 font-bold">{formatCurrency(slip.net_salary)}</td>
                                        <td className="px-6 py-4">
                                            <span className={cn("inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase",
                                                slip.status === 'paid' ? "bg-emerald-100 text-emerald-700" :
                                                slip.status === 'generated' ? "bg-indigo-100 text-indigo-700" :
                                                "bg-amber-100 text-amber-700"
                                            )}>{slip.status === 'paid' ? 'Dibayar' : slip.status === 'generated' ? 'Terbuat' : 'Draf'}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link href={`/payslips/${slip.id}`} className="h-8 w-8 rounded-lg border border-border text-muted-foreground flex items-center justify-center hover:bg-muted transition-colors"><Eye className="h-4 w-4" /></Link>
                                                <Link href={`/payslips/${slip.id}/edit`} className="h-8 w-8 rounded-lg border border-border text-muted-foreground flex items-center justify-center hover:bg-muted transition-colors"><Edit className="h-4 w-4" /></Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
