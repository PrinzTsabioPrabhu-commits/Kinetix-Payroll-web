import React, { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Head, usePage, router, Link } from '@inertiajs/react';
import { 
    CalendarPlus, 
    Check, 
    X,
    Clock,
    Search,
    Eye,
    Edit,
    Trash2,
    Plus,
    Filter,
    Calendar,
    Users,
    CheckCircle2,
    XCircle,
    AlertCircle,
    BarChart3,
    TrendingUp,
    TrendingDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function LeaveIndex() {
    const { props } = usePage();
    const leaveRequests = (props as any).leaveRequests || [];
    const isAdmin = true;
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');

    const handleUpdateStatus = (id: string | number, status: string) => {
        router.put(`/leave/${id}/status`, { status });
    };

    const filteredRequests = leaveRequests.filter((req: any) => {
        const matchesSearch = (req.employee?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                            (req.leave_type?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
        const matchesType = typeFilter === 'all' || (req.leave_type?.name === typeFilter);
        return matchesSearch && matchesStatus && matchesType;
    });

    const pendingCount = leaveRequests.filter((req: any) => req.status === 'pending').length;
    const approvedCount = leaveRequests.filter((req: any) => req.status === 'approved').length;
    const rejectedCount = leaveRequests.filter((req: any) => req.status === 'rejected').length;
    const totalLeaveDays = leaveRequests.reduce((sum: number, req: any) => sum + (req.days || 0), 0);
    const leaveTypes = [...new Set(leaveRequests.map((req: any) => req.leave_type?.name).filter(Boolean))];

    return (
        <AppLayout title="Cuti & Izin">
            <div className="space-y-8">
                {/* Enhanced Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Cuti & Izin</h1>
                        <p className="text-muted-foreground mt-1">Kelola persetujuan pengajuan cuti karyawan.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm">
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Laporan
                        </Button>
                        <Link href="/leave-requests/create">
                            <Button>
                                <Plus className="h-4 w-4 mr-2" />
                                Buat Pengajuan Cuti
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Menunggu Persetujuan</p>
                                    <p className="text-2xl font-bold">{pendingCount}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Perlu ditindak</p>
                                </div>
                                <div className="p-2 rounded-lg bg-amber-100">
                                    <Clock className="h-5 w-5 text-amber-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Disetujui</p>
                                    <p className="text-2xl font-bold">{approvedCount}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Total pengajuan</p>
                                </div>
                                <div className="p-2 rounded-lg bg-emerald-100">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Ditolak</p>
                                    <p className="text-2xl font-bold">{rejectedCount}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Tidak disetujui</p>
                                </div>
                                <div className="p-2 rounded-lg bg-rose-100">
                                    <XCircle className="h-5 w-5 text-rose-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Hari Cuti</p>
                                    <p className="text-2xl font-bold">{totalLeaveDays}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Semua pengajuan</p>
                                </div>
                                <div className="p-2 rounded-lg bg-blue-100">
                                    <Calendar className="h-5 w-5 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Enhanced Filters */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Cari nama karyawan..."
                                    className="pl-9"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={(value: string) => setStatusFilter(value)}>
                                    <SelectTrigger className="w-full sm:w-40">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="pending">Menunggu</SelectItem>
                                        <SelectItem value="approved">Disetujui</SelectItem>
                                        <SelectItem value="rejected">Ditolak</SelectItem>
                                    </SelectContent>
                                </Select>
                                {leaveTypes.length > 0 && (
                                    <Select value={typeFilter} onValueChange={(value: string) => setTypeFilter(value)}>
                                        <SelectTrigger className="w-full sm:w-40">
                                            <SelectValue placeholder="Tipe Cuti" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua Tipe</SelectItem>
                                            {leaveTypes.map((type: any) => (
                                                <SelectItem key={type} value={type}>{type}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                                <Button variant="outline" size="icon">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                {/* Enhanced Table */}
                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Pengajuan Cuti</CardTitle>
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs">
                                    {filteredRequests.length} pengajuan
                                </Badge>
                                {pendingCount > 0 && (
                                    <Badge variant="outline" className="text-xs text-amber-600">
                                        {pendingCount} menunggu
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="bg-muted/30 border-b border-border">
                                    <tr>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Karyawan</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Tipe Cuti</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Tanggal</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Durasi</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Alasan</th>
                                        <th className="h-12 px-6 font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-6 font-medium text-right text-muted-foreground">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {filteredRequests.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="text-center py-12">
                                                <div className="flex flex-col items-center gap-2">
                                                    <AlertCircle className="h-8 w-8 text-muted-foreground" />
                                                    <p className="text-muted-foreground">Tidak ada data pengajuan cuti.</p>
                                                    <Link href="/leave-requests/create" className="mt-2">
                                                        <Button variant="outline" size="sm">
                                                            <Plus className="h-4 w-4 mr-2" />
                                                            Buat Pengajuan Cuti
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : filteredRequests.map((request: any) => (
                                        <tr key={request.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                                                        {(request.employee?.name || 'K').charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-foreground">{request.employee?.name || '-'}</p>
                                                        <p className="text-xs text-muted-foreground">{request.employee?.emp_id || '-'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant="outline" className="text-xs">
                                                    {request.leave_type?.name || 'Cuti Tahunan'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                                    <div>
                                                        <p className="font-medium text-foreground">{request.start_date}</p>
                                                        <p className="text-xs text-muted-foreground">s/d {request.end_date}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                                    <span className="font-medium">{request.days} Hari</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-muted-foreground max-w-[200px] truncate" title={request.reason}>
                                                    {request.reason}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={request.status === 'approved' ? 'default' : request.status === 'rejected' ? 'destructive' : 'secondary'} className="text-xs">
                                                    {request.status === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                                                    {request.status === 'approved' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : request.status === 'rejected' ? <XCircle className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                                                    {request.status === 'pending' ? 'Menunggu' : request.status === 'approved' ? 'Disetujui' : request.status === 'rejected' ? 'Ditolak' : 'Menunggu'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    {/* Approve / Reject buttons for pending */}
                                                    {request.status === 'pending' && (
                                                        <>
                                                            <button 
                                                                onClick={() => handleUpdateStatus(request.id, 'approved')}
                                                                className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors"
                                                                title="Setujui"
                                                            >
                                                                <Check className="h-4 w-4" />
                                                            </button>
                                                            <button 
                                                                onClick={() => handleUpdateStatus(request.id, 'rejected')}
                                                                className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
                                                                title="Tolak"
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                    {/* View Detail */}
                                                    <Link href={`/leave-requests/${request.id}`}
                                                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                        title="Detail">
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                    {/* Edit */}
                                                    <Link href={`/leave-requests/${request.id}/edit`}
                                                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                        title="Ubah">
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                    {/* Delete */}
                                                    <Link href={`/leave-requests/${request.id}`} method="delete" as="button"
                                                        className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
                                                        title="Hapus">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
