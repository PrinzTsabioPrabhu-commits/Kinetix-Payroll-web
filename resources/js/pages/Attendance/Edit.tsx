import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { useForm, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function AttendanceEdit() {
    const { props } = usePage();
    const attendance: any = props.attendance;
    const employees: any[] = (props.employees as any[]) || [];

    const { data, setData, put, processing, errors } = useForm({
        employee_id: attendance.employee_id || '',
        date: attendance.date || '',
        clock_in: attendance.clock_in || '',
        clock_out: attendance.clock_out || '',
        status: attendance.status || 'present',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/attendance/${attendance.id}`);
    };

    return (
        <AppLayout title="Ubah Kehadiran">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link href="/attendance" className="p-2 hover:bg-muted rounded-xl transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Ubah Data Kehadiran</h1>
                        <p className="text-muted-foreground mt-1">Edit data kehadiran karyawan.</p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium">Pilih Karyawan</label>
                                <select value={data.employee_id} onChange={e => setData('employee_id', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" required>
                                    <option value="">-- Pilih Karyawan --</option>
                                    {employees.map((emp: any) => (
                                        <option key={emp.id} value={emp.id}>{emp.name} ({emp.emp_id})</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Tanggal</label>
                                <input type="date" value={data.date} onChange={e => setData('date', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Status</label>
                                <select value={data.status} onChange={e => setData('status', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary">
                                    <option value="present">Hadir</option>
                                    <option value="absent">Tidak Hadir</option>
                                    <option value="late">Terlambat</option>
                                    <option value="leave">Cuti</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Jam Masuk</label>
                                <input type="time" value={data.clock_in} onChange={e => setData('clock_in', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Jam Keluar</label>
                                <input type="time" value={data.clock_out} onChange={e => setData('clock_out', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link href="/attendance" className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted transition-colors border border-input">Batal</Link>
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
