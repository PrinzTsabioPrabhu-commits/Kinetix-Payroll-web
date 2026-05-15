import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { useForm, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function LeaveEdit() {
    const { props } = usePage();
    const lr: any = props.leaveRequest;
    const employees: any[] = (props.employees as any[]) || [];
    const leaveTypes: any[] = (props.leaveTypes as any[]) || [];

    const { data, setData, put, processing, errors } = useForm({
        employee_id: lr.employee_id || '',
        leave_type_id: lr.leave_type_id || '',
        start_date: lr.start_date || '',
        end_date: lr.end_date || '',
        days: lr.days || 1,
        reason: lr.reason || '',
        status: lr.status || 'pending',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/leave-requests/${lr.id}`);
    };

    return (
        <AppLayout title="Ubah Pengajuan Cuti">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link href="/leave" className="p-2 hover:bg-muted rounded-xl transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Ubah Pengajuan Cuti</h1>
                        <p className="text-muted-foreground mt-1">Edit data pengajuan cuti.</p>
                    </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium">Karyawan</label>
                                <select value={data.employee_id} onChange={e => setData('employee_id', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm" required>
                                    <option value="">-- Pilih --</option>
                                    {employees.map((emp: any) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Tipe Cuti</label>
                                <select value={data.leave_type_id} onChange={e => setData('leave_type_id', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm">
                                    <option value="">-- Opsional --</option>
                                    {leaveTypes.map((lt: any) => <option key={lt.id} value={lt.id}>{lt.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Status</label>
                                <select value={data.status} onChange={e => setData('status', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm">
                                    <option value="pending">Menunggu</option>
                                    <option value="approved">Disetujui</option>
                                    <option value="rejected">Ditolak</option>
                                </select>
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
                                <label className="text-sm font-medium">Durasi (Hari)</label>
                                <input type="number" value={data.days} onChange={e => setData('days', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm" min="1" required />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium">Alasan</label>
                                <textarea value={data.reason} onChange={e => setData('reason', e.target.value)} rows={3}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm resize-none" required />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link href="/leave" className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted border border-input">Batal</Link>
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
