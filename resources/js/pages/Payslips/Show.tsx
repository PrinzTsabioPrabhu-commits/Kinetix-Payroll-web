import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, DollarSign, Calendar, User, FileText } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

export default function PayslipShow() {
    const { props } = usePage();
    const payslip: any = props.payslip;

    return (
        <AppLayout title="Detail Slip Gaji">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/payslips" className="p-2 hover:bg-muted rounded-xl transition-colors">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Detail Slip Gaji</h1>
                            <p className="text-muted-foreground mt-1">Slip gaji untuk {payslip.employee?.name || 'Karyawan'}.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link 
                            href={`/payslips/${payslip.id}/edit`}
                            className="inline-flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                        >
                            <Edit className="h-4 w-4" />
                            Ubah
                        </Link>
                        <Link 
                            href={`/payslips/${payslip.id}`}
                            method="delete"
                            as="button"
                            className="inline-flex items-center gap-2 rounded-xl bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive/90 transition-colors"
                        >
                            <Trash2 className="h-4 w-4" />
                            Hapus
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Employee Info */}
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col items-center text-center space-y-4">
                        <div className="h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-2xl shadow-inner">
                            {(payslip.employee?.name || 'K').charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">{payslip.employee?.name || '-'}</h2>
                            <p className="text-muted-foreground text-sm">{payslip.employee?.emp_id || '-'}</p>
                        </div>
                        <span className={cn(
                            "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
                            payslip.status === 'paid' ? "bg-emerald-500/10 text-emerald-600" :
                            payslip.status === 'generated' ? "bg-indigo-500/10 text-indigo-600" :
                            "bg-amber-500/10 text-amber-600"
                        )}>
                            {payslip.status === 'paid' ? 'Dibayar' : payslip.status === 'generated' ? 'Terbuat' : 'Draf'}
                        </span>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Periode: {payslip.payroll_period?.name || 'Manual'}</span>
                        </div>
                    </div>

                    {/* Salary Breakdown */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="text-lg font-bold border-b border-border pb-3 mb-4">Rincian Gaji</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-3 border-b border-dashed border-border">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary"><DollarSign className="h-4 w-4" /></div>
                                        <span className="font-medium">Gaji Pokok</span>
                                    </div>
                                    <span className="font-semibold">{formatCurrency(payslip.basic_salary)}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-dashed border-border">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600"><DollarSign className="h-4 w-4" /></div>
                                        <span className="font-medium">Total Tunjangan</span>
                                    </div>
                                    <span className="font-semibold text-emerald-600">+{formatCurrency(payslip.total_allowance)}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-dashed border-border">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-rose-500/10 text-rose-600"><DollarSign className="h-4 w-4" /></div>
                                        <span className="font-medium">Total Potongan</span>
                                    </div>
                                    <span className="font-semibold text-rose-600">-{formatCurrency(payslip.total_deduction)}</span>
                                </div>
                                <div className="flex justify-between items-center pt-4">
                                    <span className="text-lg font-bold">Gaji Bersih (THP)</span>
                                    <span className="text-2xl font-black text-primary">{formatCurrency(payslip.net_salary)}</span>
                                </div>
                            </div>
                        </div>

                        {payslip.payment_date && (
                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-3">
                                <Calendar className="h-5 w-5 text-emerald-600" />
                                <span className="text-sm font-medium text-emerald-700">Dibayarkan pada: {payslip.payment_date}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
