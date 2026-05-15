import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, Clock, Calendar, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AttendanceShow() {
    const { props } = usePage();
    const attendance: any = props.attendance;

    const statusLabel = (s: string) => {
        switch(s) {
            case 'present': return 'Hadir';
            case 'absent': return 'Tidak Hadir';
            case 'late': return 'Terlambat';
            case 'leave': return 'Cuti';
            default: return s;
        }
    };

    const statusColor = (s: string) => {
        switch(s) {
            case 'present': return 'bg-emerald-500/10 text-emerald-600';
            case 'absent': return 'bg-rose-500/10 text-rose-600';
            case 'late': return 'bg-amber-500/10 text-amber-600';
            case 'leave': return 'bg-indigo-500/10 text-indigo-600';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    return (
        <AppLayout title="Detail Kehadiran">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/attendance" className="p-2 hover:bg-muted rounded-xl transition-colors">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Detail Kehadiran</h1>
                            <p className="text-muted-foreground mt-1">Data kehadiran {attendance.employee?.name || 'Karyawan'}.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href={`/attendance/${attendance.id}/edit`}
                            className="inline-flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">
                            <Edit className="h-4 w-4" /> Ubah
                        </Link>
                        <Link href={`/attendance/${attendance.id}`} method="delete" as="button"
                            className="inline-flex items-center gap-2 rounded-xl bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive/90 transition-colors">
                            <Trash2 className="h-4 w-4" /> Hapus
                        </Link>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary"><User className="h-5 w-5" /></div>
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Karyawan</p>
                                <p className="font-semibold mt-0.5">{attendance.employee?.name || '-'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600"><Calendar className="h-5 w-5" /></div>
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Tanggal</p>
                                <p className="font-semibold mt-0.5">{attendance.date}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600"><Clock className="h-5 w-5" /></div>
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Jam Masuk</p>
                                <p className="font-semibold mt-0.5">{attendance.clock_in || '-'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-600"><Clock className="h-5 w-5" /></div>
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Jam Keluar</p>
                                <p className="font-semibold mt-0.5">{attendance.clock_out || '-'}</p>
                            </div>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-border">
                        <p className="text-sm text-muted-foreground font-medium mb-2">Status</p>
                        <span className={cn("inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide", statusColor(attendance.status))}>
                            {statusLabel(attendance.status)}
                        </span>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
