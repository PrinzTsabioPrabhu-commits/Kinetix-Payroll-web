import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { useForm, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function PayslipEdit() {
    const { props } = usePage();
    const payslip: any = props.payslip;
    const employees: any[] = (props.employees as any[]) || [];

    const { data, setData, put, processing, errors } = useForm({
        basic_salary: payslip.basic_salary || 0,
        total_allowance: payslip.total_allowance || 0,
        total_deduction: payslip.total_deduction || 0,
        status: payslip.status || 'draft',
        payment_date: payslip.payment_date || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/payslips/${payslip.id}`);
    };

    const netSalary = Number(data.basic_salary) + Number(data.total_allowance) - Number(data.total_deduction);

    return (
        <AppLayout title="Ubah Slip Gaji">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link href="/payslips" className="p-2 hover:bg-muted rounded-xl transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Ubah Slip Gaji</h1>
                        <p className="text-muted-foreground mt-1">Edit data slip gaji untuk {payslip.employee?.name || 'Karyawan'}.</p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium">Gaji Pokok</label>
                                <input type="number" value={data.basic_salary} onChange={e => setData('basic_salary', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" required />
                                {errors.basic_salary && <p className="text-xs text-destructive mt-1">{errors.basic_salary}</p>}
                            </div>
                            <div>
                                <label className="text-sm font-medium">Total Tunjangan</label>
                                <input type="number" value={data.total_allowance} onChange={e => setData('total_allowance', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Total Potongan</label>
                                <input type="number" value={data.total_deduction} onChange={e => setData('total_deduction', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Status</label>
                                <select value={data.status} onChange={e => setData('status', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary">
                                    <option value="draft">Draf</option>
                                    <option value="generated">Terbuat</option>
                                    <option value="paid">Dibayar</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Tanggal Pembayaran</label>
                                <input type="date" value={data.payment_date} onChange={e => setData('payment_date', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" />
                            </div>
                        </div>

                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                            <span className="text-sm text-muted-foreground">Gaji Bersih (THP): </span>
                            <span className="text-lg font-bold text-primary">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(netSalary)}</span>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link href="/payslips" className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted transition-colors border border-input">Batal</Link>
                            <button type="submit" disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50 transition-colors">
                                <Save className="h-4 w-4" />
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
