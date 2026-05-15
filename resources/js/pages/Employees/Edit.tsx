import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function EmployeeEdit() {
    const { props } = usePage();
    const employee: any = props.employee;

    const { data, setData, put, processing, errors } = useForm({
        emp_id: employee.emp_id || '',
        name: employee.name || '',
        status: employee.status || 'active',
        join_date: employee.join_date || '',
        base_salary: employee.base_salary || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/employees/${employee.id}`);
    };

    return (
        <AppLayout title="Ubah Data Karyawan">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Link href="/employees" className="p-2 hover:bg-muted rounded-xl transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Ubah Karyawan</h1>
                        <p className="text-muted-foreground mt-1">Ubah data profil dan gaji karyawan.</p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium">ID Karyawan</label>
                                <input 
                                    type="text" 
                                    value={data.emp_id} 
                                    onChange={e => setData('emp_id', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                    required 
                                />
                                {errors.emp_id && <p className="text-xs text-destructive mt-1">{errors.emp_id}</p>}
                            </div>
                            <div>
                                <label className="text-sm font-medium">Nama Lengkap</label>
                                <input 
                                    type="text" 
                                    value={data.name} 
                                    onChange={e => setData('name', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                    required 
                                />
                                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label className="text-sm font-medium">Gaji Pokok</label>
                                <input 
                                    type="number" 
                                    value={data.base_salary} 
                                    onChange={e => setData('base_salary', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                    required 
                                />
                                {errors.base_salary && <p className="text-xs text-destructive mt-1">{errors.base_salary}</p>}
                            </div>
                            <div>
                                <label className="text-sm font-medium">Status</label>
                                <select 
                                    value={data.status} 
                                    onChange={e => setData('status', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary"
                                >
                                    <option value="active">Aktif</option>
                                    <option value="inactive">Nonaktif</option>
                                    <option value="on_leave">Cuti</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Tanggal Bergabung</label>
                                <input 
                                    type="date" 
                                    value={data.join_date} 
                                    onChange={e => setData('join_date', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm focus:ring-primary focus:border-primary" 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link 
                                href="/employees"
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
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
