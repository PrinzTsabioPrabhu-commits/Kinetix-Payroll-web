import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Save, Calculator } from 'lucide-react';

export default function PayslipCreate() {
    const { props } = usePage();
    const employees: any[] = (props.employees as any[]) || [];

    const { data, setData, post, processing, errors } = useForm({
        employee_id: '',
        period_name: '',
        basic_salary: 0,
        total_allowance: 0,
        total_deduction: 0,
        status: 'draft',
        payment_date: '',
    });

    const onEmployeeChange = (id: string) => {
        const emp = employees.find((e: any) => e.id == id);
        setData(d => ({
            ...d,
            employee_id: id,
            basic_salary: emp ? emp.base_salary : 0
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/payslips');
    };

    const netSalary = Number(data.basic_salary) + Number(data.total_allowance) - Number(data.total_deduction);

    return (
        <AppLayout title="Buat Slip Gaji">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link href="/payslips" className="p-2 hover:bg-muted rounded-xl transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Buat Slip Gaji Baru</h1>
                        <p className="text-muted-foreground mt-1">Generate slip gaji untuk karyawan terpilih.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="sm:col-span-2">
                                        <label className="text-sm font-medium">Pilih Karyawan</label>
                                        <select 
                                            value={data.employee_id} 
                                            onChange={e => onEmployeeChange(e.target.value)}
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary"
                                            required
                                        >
                                            <option value="">-- Pilih Karyawan --</option>
                                            {employees.map((emp: any) => (
                                                <option key={emp.id} value={emp.id}>{emp.name} ({emp.emp_id})</option>
                                            ))}
                                        </select>
                                        {errors.employee_id && <p className="text-xs text-destructive mt-1">{errors.employee_id}</p>}
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium">Periode Gaji (e.g. Mei 2026)</label>
                                        <input 
                                            type="text" 
                                            value={data.period_name} 
                                            onChange={e => setData('period_name', e.target.value)}
                                            placeholder="Mei 2026"
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                            required 
                                        />
                                        {errors.period_name && <p className="text-xs text-destructive mt-1">{errors.period_name}</p>}
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium">Status</label>
                                        <select 
                                            value={data.status} 
                                            onChange={e => setData('status', e.target.value)}
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary"
                                        >
                                            <option value="draft">Draf</option>
                                            <option value="generated">Terbuat</option>
                                            <option value="paid">Dibayar</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium">Gaji Pokok</label>
                                        <input 
                                            type="number" 
                                            value={data.basic_salary} 
                                            onChange={e => setData('basic_salary', Number(e.target.value) as any)}
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                            required 
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium">Total Tunjangan</label>
                                        <input 
                                            type="number" 
                                            value={data.total_allowance} 
                                            onChange={e => setData('total_allowance', Number(e.target.value) as any)}
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                            required 
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium">Total Potongan</label>
                                        <input 
                                            type="number" 
                                            value={data.total_deduction} 
                                            onChange={e => setData('total_deduction', Number(e.target.value) as any)}
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                            required 
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium">Tanggal Pembayaran</label>
                                        <input 
                                            type="date" 
                                            value={data.payment_date} 
                                            onChange={e => setData('payment_date', e.target.value)}
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-6 border-t border-border mt-8">
                                    <Link 
                                        href="/payslips"
                                        className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted transition-colors border border-input"
                                    >
                                        Batal
                                    </Link>
                                    <button 
                                        type="submit" 
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50 transition-colors"
                                    >
                                        <Save className="h-4 w-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Slip Gaji'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="md:col-span-1 space-y-6">
                        <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-lg">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-white/20">
                                    <Calculator className="h-5 w-5" />
                                </div>
                                <h3 className="font-bold">Ringkasan Gaji</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm opacity-80">
                                    <span>Gaji Pokok</span>
                                    <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(data.basic_salary)}</span>
                                </div>
                                <div className="flex justify-between text-sm opacity-80 text-emerald-300">
                                    <span>Tunjangan</span>
                                    <span>+{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(data.total_allowance)}</span>
                                </div>
                                <div className="flex justify-between text-sm opacity-80 text-rose-300">
                                    <span>Potongan</span>
                                    <span>-{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(data.total_deduction)}</span>
                                </div>
                                <div className="pt-4 border-t border-white/20 flex justify-between items-end">
                                    <span className="font-bold">Take Home Pay</span>
                                    <span className="text-2xl font-black">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(netSalary)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="font-bold mb-4">Panduan Cepat</h3>
                            <ul className="text-sm text-muted-foreground space-y-3">
                                <li className="flex gap-2">
                                    <div className="h-5 w-5 rounded-full bg-muted flex-shrink-0 flex items-center justify-center text-[10px] font-bold">1</div>
                                    <span>Pilih karyawan untuk mengambil gaji pokok secara otomatis.</span>
                                </li>
                                <li className="flex gap-2">
                                    <div className="h-5 w-5 rounded-full bg-muted flex-shrink-0 flex items-center justify-center text-[10px] font-bold">2</div>
                                    <span>Masukkan periode (e.g., Mei 2026).</span>
                                </li>
                                <li className="flex gap-2">
                                    <div className="h-5 w-5 rounded-full bg-muted flex-shrink-0 flex items-center justify-center text-[10px] font-bold">3</div>
                                    <span>Sesuaikan tunjangan dan potongan.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
