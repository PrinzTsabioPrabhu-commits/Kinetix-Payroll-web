import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, Calendar, User, FileText, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LeaveShow() {
    const { props } = usePage();
    const lr: any = props.leaveRequest;

    return (
        <AppLayout title="Detail Cuti">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/leave" className="p-2 hover:bg-muted rounded-xl transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Detail Cuti</h1>
                            <p className="text-muted-foreground mt-1">Info pengajuan cuti.</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link href={`/leave-requests/${lr.id}/edit`} className="inline-flex items-center gap-2 rounded-xl border border-input px-4 py-2 text-sm font-medium hover:bg-muted"><Edit className="h-4 w-4" /> Ubah</Link>
                        <Link href={`/leave-requests/${lr.id}`} method="delete" as="button" className="inline-flex items-center gap-2 rounded-xl bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive/90"><Trash2 className="h-4 w-4" /> Hapus</Link>
                    </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary"><User className="h-5 w-5" /></div>
                            <div><p className="text-sm text-muted-foreground">Karyawan</p><p className="font-semibold">{lr.employee?.name || '-'}</p></div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600"><FileText className="h-5 w-5" /></div>
                            <div><p className="text-sm text-muted-foreground">Tipe</p><p className="font-semibold">{lr.leave_type?.name || 'Cuti Tahunan'}</p></div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600"><Calendar className="h-5 w-5" /></div>
                            <div><p className="text-sm text-muted-foreground">Tanggal</p><p className="font-semibold">{lr.start_date} — {lr.end_date}</p></div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600"><Clock className="h-5 w-5" /></div>
                            <div><p className="text-sm text-muted-foreground">Durasi</p><p className="font-semibold">{lr.days} Hari</p></div>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-border space-y-3">
                        <div><p className="text-sm text-muted-foreground mb-1">Alasan</p><p>{lr.reason}</p></div>
                        <div>
                            <p className="text-sm text-muted-foreground mb-1">Status</p>
                            <span className={cn("inline-flex px-3 py-1 rounded-full text-xs font-semibold uppercase",
                                lr.status === 'approved' ? "bg-emerald-100 text-emerald-700" :
                                lr.status === 'rejected' ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"
                            )}>{lr.status === 'approved' ? 'Disetujui' : lr.status === 'rejected' ? 'Ditolak' : 'Menunggu'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
