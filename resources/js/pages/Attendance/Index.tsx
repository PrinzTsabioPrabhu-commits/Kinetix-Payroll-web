import React, { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { usePage, Link } from '@inertiajs/react';
import { Search, Plus, Eye, Edit, Trash2, Clock, Filter, Calendar, Users, CheckCircle2, XCircle, AlertCircle, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AttendanceIndex() {
    const { props } = usePage();
    const attendances = (props as any).attendances || [];
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('all');

    const filteredAttendances = attendances.filter((a: any) => {
        const matchesSearch = (a.employee?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (a.date || '').includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
        const matchesDate = dateFilter === 'all' || (a.date && a.date.includes(dateFilter));
        return matchesSearch && matchesStatus && matchesDate;
    });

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
            case 'present': return 'bg-emerald-100 text-emerald-700';
            case 'absent': return 'bg-rose-100 text-rose-700';
            case 'late': return 'bg-amber-100 text-amber-700';
            case 'leave': return 'bg-indigo-100 text-indigo-700';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    const presentCount = attendances.filter((a: any) => a.status === 'present').length;
    const absentCount = attendances.filter((a: any) => a.status === 'absent').length;
    const lateCount = attendances.filter((a: any) => a.status === 'late').length;
    const leaveCount = attendances.filter((a: any) => a.status === 'leave').length;
    const attendanceRate = attendances.length > 0 ? Math.round((presentCount / attendances.length) * 100) : 0;
    const uniqueDates = [...new Set(attendances.map((a: any) => a.date).filter(Boolean))];

    return (
        <AppLayout title="Kehadiran">
            <div className="space-y-8">
                {/* Enhanced Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Kehadiran</h1>
                        <p className="text-muted-foreground mt-1">Kelola data kehadiran harian karyawan.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm">
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Laporan
                        </Button>
                        <Link href="/attendance/create">
                            <Button>
                                <Plus className="h-4 w-4 mr-2" />
                                Catat Kehadiran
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
                                    <p className="text-sm font-medium text-muted-foreground">Tingkat Kehadiran</p>
                                    <p className="text-2xl font-bold">{attendanceRate}%</p>
                                    <p className="text-xs text-muted-foreground mt-1">Dari total {attendances.length} record</p>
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
                                    <p className="text-sm font-medium text-muted-foreground">Hadir</p>
                                    <p className="text-2xl font-bold">{presentCount}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Tepat waktu</p>
                                </div>
                                <div className="p-2 rounded-lg bg-blue-100">
                                    <Users className="h-5 w-5 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Terlambat</p>
                                    <p className="text-2xl font-bold">{lateCount}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Perlu perhatian</p>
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
                                    <p className="text-sm font-medium text-muted-foreground">Tidak Hadir</p>
                                    <p className="text-2xl font-bold">{absentCount}</p>
                                    <p className="text-xs text-muted-foreground mt-1">Tanpa keterangan</p>
                                </div>
                                <div className="p-2 rounded-lg bg-rose-100">
                                    <XCircle className="h-5 w-5 text-rose-600" />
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
                                    placeholder="Cari nama atau tanggal..."
                                    className="pl-9"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={(value: string) => setStatusFilter(value)}>
                                    <SelectTrigger className="w-full sm:w-40">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="present">Hadir</SelectItem>
                                        <SelectItem value="absent">Tidak Hadir</SelectItem>
                                        <SelectItem value="late">Terlambat</SelectItem>
                                        <SelectItem value="leave">Cuti</SelectItem>
                                    </SelectContent>
                                </Select>
                                {uniqueDates.length > 0 && (
                                    <Select value={dateFilter} onValueChange={(value: string) => setDateFilter(value)}>
                                        <SelectTrigger className="w-full sm:w-40">
                                            <SelectValue placeholder="Tanggal" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua Tanggal</SelectItem>
                                            {uniqueDates.map((date: any) => (
                                                <SelectItem key={date} value={date}>{date}</SelectItem>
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
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Card>
                        <CardHeader className="pb-4">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-lg">Data Kehadiran</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge variant="secondary" className="text-xs">
                                        {filteredAttendances.length} dari {attendances.length} record
                                    </Badge>
                                    <Badge variant="outline" className="text-xs">
                                        {attendanceRate}% kehadiran
                                    </Badge>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm whitespace-nowrap">
                                    <thead className="bg-muted/30 border-b border-border">
                                        <tr>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Karyawan</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Tanggal</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Jam Masuk</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Jam Keluar</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Status</th>
                                            <th className="h-12 px-6 font-medium text-right text-muted-foreground">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {filteredAttendances.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="text-center py-12">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <AlertCircle className="h-8 w-8 text-muted-foreground" />
                                                        <p className="text-muted-foreground">Tidak ada data kehadiran.</p>
                                                        <Link href="/attendance/create" className="mt-2">
                                                            <Button variant="outline" size="sm">
                                                                <Plus className="h-4 w-4 mr-2" />
                                                                Catat Kehadiran
                                                            </Button>
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : filteredAttendances.map((att: any) => (
                                            <tr key={att.id} className="hover:bg-muted/30 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                                                            {(att.employee?.name || 'K').charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-foreground">{att.employee?.name || '-'}</p>
                                                            <p className="text-xs text-muted-foreground">{att.employee?.emp_id || '-'}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        <span className="font-medium">{att.date}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-1.5 text-muted-foreground">
                                                        <Clock className="h-3.5 w-3.5" />
                                                        <span className={att.status === 'late' ? 'text-amber-600 font-medium' : ''}>
                                                            {att.clock_in || '-'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-1.5 text-muted-foreground">
                                                        <Clock className="h-3.5 w-3.5" />
                                                        {att.clock_out || '-'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge variant={att.status === 'present' ? 'default' : att.status === 'absent' ? 'destructive' : att.status === 'late' ? 'secondary' : 'outline'} className="text-xs">
                                                        {att.status === 'present' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : 
                                                         att.status === 'absent' ? <XCircle className="h-3 w-3 mr-1" /> :
                                                         att.status === 'late' ? <Clock className="h-3 w-3 mr-1" /> :
                                                         <Calendar className="h-3 w-3 mr-1" />}
                                                        {statusLabel(att.status)}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link href={`/attendance/${att.id}`}
                                                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                            title="Detail">
                                                            <Eye className="h-4 w-4" />
                                                        </Link>
                                                        <Link href={`/attendance/${att.id}/edit`}
                                                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                                                            title="Ubah">
                                                            <Edit className="h-4 w-4" />
                                                        </Link>
                                                        <Link href={`/attendance/${att.id}`} method="delete" as="button"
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
                </motion.div>
            </div>
        </AppLayout>
    );
}
