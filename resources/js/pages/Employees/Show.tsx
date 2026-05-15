import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, UserCircle, Briefcase, Calendar, DollarSign } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';

export default function EmployeeShow() {
    const { props } = usePage();
    const employee: any = props.employee;

    return (
        <AppLayout title="Detail Karyawan">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/employees" className="p-2 hover:bg-muted rounded-xl transition-colors">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Profil Karyawan</h1>
                            <p className="text-muted-foreground mt-1">Melihat detail informasi dari {employee.name}.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link 
                            href={`/employees/${employee.id}/edit`}
                            className="inline-flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                        >
                            <Edit className="h-4 w-4" />
                            Ubah
                        </Link>
                        {/* We'll handle delete via a real form if needed or keep it simple for now */}
                        <Link 
                            href={`/employees/${employee.id}`}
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
                    {/* Main Profile Card */}
                    <div className="md:col-span-1 rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col items-center text-center space-y-4">
                        <div className="h-24 w-24 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-3xl shadow-inner">
                            {employee.name.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">{employee.name}</h2>
                            <p className="text-muted-foreground">{employee.emp_id}</p>
                        </div>
                        <span className={cn(
                            "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
                            employee.status === 'active' ? "bg-emerald-500/10 text-emerald-600" :
                            employee.status === 'inactive' ? "bg-rose-500/10 text-rose-600" :
                            "bg-amber-500/10 text-amber-600"
                        )}>
                            {employee.status === 'active' ? 'Aktif' :
                             employee.status === 'inactive' ? 'Nonaktif' : 'Cuti'}
                        </span>
                    </div>

                    {/* Info Card */}
                    <div className="md:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6">
                        <h3 className="text-lg font-bold border-b border-border pb-2">Informasi Pekerjaan</h3>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <Briefcase className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground font-medium">Posisi & Departemen</p>
                                    <p className="font-semibold mt-0.5">Staf Kinetix (Default)</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">
                                    <DollarSign className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground font-medium">Gaji Pokok</p>
                                    <p className="font-semibold mt-0.5">{formatCurrency(employee.base_salary)}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600">
                                    <Calendar className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground font-medium">Tanggal Bergabung</p>
                                    <p className="font-semibold mt-0.5">{employee.join_date}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
