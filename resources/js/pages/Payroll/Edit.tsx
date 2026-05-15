import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { useForm, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function PayrollEdit() {
    const { props } = usePage();
    const period: any = props.period;

    const { data, setData, put, processing, errors } = useForm({
        name: period.name || '',
        start_date: period.start_date || '',
        end_date: period.end_date || '',
        status: period.status || 'draft',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/payroll/${period.id}`);
    };

    return (
        <AppLayout title="Ubah Periode Payroll">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link href="/payroll" className="p-2 hover:bg-muted rounded-xl transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Ubah Periode</h1>
                        <p className="text-muted-foreground mt-1">Edit data periode penggajian.</p>
                    </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium">Nama Periode</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm" required />
                                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label className="text-sm font-medium">Tanggal Mulai</label>
                                <input type="date" value={data.start_date} onChange={e => setData('start_date', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Tanggal Selesai</label>
                                <input type="date" value={data.end_date} onChange={e => setData('end_date', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Status</label>
                                <select value={data.status} onChange={e => setData('status', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm">
                                    <option value="draft">Draf</option>
                                    <option value="processing">Proses</option>
                                    <option value="completed">Selesai</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link href="/payroll" className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted border border-input">Batal</Link>
                            <button type="submit" disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50">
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
