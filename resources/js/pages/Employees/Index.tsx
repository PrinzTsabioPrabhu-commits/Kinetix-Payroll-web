import React, { useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import { 
    Search, 
    Plus, 
    Filter, 
    MoreVertical, 
    Edit, 
    Trash2, 
    Eye,
    ChevronDown,
    Download,
    Upload,
    Users,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Briefcase,
    UserCheck,
    UserX,
    AlertCircle
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { Menu, Transition } from '@headlessui/react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function EmployeeIndex() {
    const { props } = usePage();
    const employeesData: any[] = (props.employees as any[]) || [];
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [departmentFilter, setDepartmentFilter] = useState('all');

    const filteredEmployees = employeesData.filter((emp: any) => {
        const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             emp.emp_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             emp.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || emp.status === statusFilter;
        const matchesDepartment = departmentFilter === 'all' || emp.department === departmentFilter;
        return matchesSearch && matchesStatus && matchesDepartment;
    });

    const activeEmployees = employeesData.filter((emp: any) => emp.status === 'active').length;
    const totalSalary = employeesData.reduce((sum: any, emp: any) => sum + (emp.base_salary || 0), 0);
    const departments = [...new Set(employeesData.map((emp: any) => emp.department).filter(Boolean))];

    return (
        <AppLayout title="Manajemen Karyawan">
            <div className="space-y-8">
                {/* Enhanced Header Area */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Manajemen Karyawan</h1>
                        <p className="text-muted-foreground mt-1">Kelola data karyawan, gaji, dan informasi personal.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm">
                            <Upload className="h-4 w-4 mr-2" />
                            Import
                        </Button>
                        <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Export
                        </Button>
                        <Link 
                            href="/employees/create"
                        >
                            <Button>
                                <Plus className="h-4 w-4 mr-2" />
                                Tambah Karyawan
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
                                    <p className="text-sm font-medium text-muted-foreground">Total Karyawan</p>
                                    <p className="text-2xl font-bold">{employeesData.length}</p>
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
                                    <p className="text-sm font-medium text-muted-foreground">Karyawan Aktif</p>
                                    <p className="text-2xl font-bold">{activeEmployees}</p>
                                </div>
                                <div className="p-2 rounded-lg bg-emerald-100">
                                    <UserCheck className="h-5 w-5 text-emerald-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Gaji/Bulan</p>
                                    <p className="text-2xl font-bold">{formatCurrency(totalSalary)}</p>
                                </div>
                                <div className="p-2 rounded-lg bg-amber-100">
                                    <Briefcase className="h-5 w-5 text-amber-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Departemen</p>
                                    <p className="text-2xl font-bold">{departments.length}</p>
                                </div>
                                <div className="p-2 rounded-lg bg-purple-100">
                                    <MapPin className="h-5 w-5 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Enhanced Filters & Search */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Cari nama, ID, atau email..."
                                    className="pl-9"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger className="w-full sm:w-40">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="active">Aktif</SelectItem>
                                        <SelectItem value="inactive">Nonaktif</SelectItem>
                                        <SelectItem value="leave">Cuti</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                                    <SelectTrigger className="w-full sm:w-40">
                                        <SelectValue placeholder="Departemen" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Dept</SelectItem>
                                        {departments.map((dept: any) => (
                                            <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Button variant="outline" size="icon">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Enhanced Data Table */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Card>
                        <CardHeader className="pb-4">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-lg">Data Karyawan</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge variant="secondary" className="text-xs">
                                        {filteredEmployees.length} dari {employeesData.length} karyawan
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
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Kontak</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Departemen</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Gaji Pokok</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Status</th>
                                            <th className="h-12 px-6 font-medium text-muted-foreground">Bergabung</th>
                                            <th className="h-12 px-6 font-medium text-right text-muted-foreground">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {filteredEmployees.length === 0 ? (
                                            <tr>
                                                <td colSpan={7} className="text-center py-12">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <AlertCircle className="h-8 w-8 text-muted-foreground" />
                                                        <p className="text-muted-foreground">Tidak ada data karyawan ditemukan.</p>
                                                        <Button variant="outline" size="sm" className="mt-2">
                                                            <Plus className="h-4 w-4 mr-2" />
                                                            Tambah Karyawan Baru
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : filteredEmployees.map((employee: any) => (
                                            <tr key={employee.id} className="group transition-colors hover:bg-muted/30">
                                                <td className="p-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                                                            {employee.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-foreground">{employee.name}</p>
                                                            <p className="text-xs text-muted-foreground">{employee.emp_id}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4 px-6">
                                                    <div className="space-y-1">
                                                        {employee.email && (
                                                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                                <Mail className="h-3 w-3" />
                                                                {employee.email}
                                                            </div>
                                                        )}
                                                        {employee.phone && (
                                                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                                <Phone className="h-3 w-3" />
                                                                {employee.phone}
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="p-4 px-6">
                                                    <Badge variant="outline" className="text-xs">
                                                        {employee.department || '-'}
                                                    </Badge>
                                                </td>
                                                <td className="p-4 px-6 font-medium">{formatCurrency(employee.base_salary)}</td>
                                                <td className="p-4 px-6">
                                                    <Badge variant={employee.status === 'active' ? 'default' : employee.status === 'inactive' ? 'destructive' : 'secondary'} className="text-xs">
                                                        {employee.status === 'active' ? <UserCheck className="h-3 w-3 mr-1" /> : employee.status === 'inactive' ? <UserX className="h-3 w-3 mr-1" /> : <Calendar className="h-3 w-3 mr-1" />}
                                                        {employee.status === 'active' ? 'Aktif' :
                                                         employee.status === 'inactive' ? 'Nonaktif' : 'Cuti'}
                                                    </Badge>
                                                </td>
                                                <td className="p-4 px-6 text-muted-foreground">{employee.join_date}</td>
                                                <td className="p-4 px-6 text-right">
                                                    <Menu as="div" className="relative inline-block text-left">
                                                        <Menu.Button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Menu.Button>
                                                        <Transition
                                                            as={React.Fragment}
                                                            enter="transition ease-out duration-100"
                                                            enterFrom="transform opacity-0 scale-95"
                                                            enterTo="transform opacity-100 scale-100"
                                                            leave="transition ease-in duration-75"
                                                            leaveFrom="transform opacity-100 scale-100"
                                                            leaveTo="transform opacity-0 scale-95"
                                                        >
                                                            <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right divide-y divide-border rounded-xl bg-card shadow-lg ring-1 ring-black/5 focus:outline-none z-10 border border-border">
                                                                <div className="px-1 py-1">
                                                                    <Menu.Item>
                                                                        {({ active }) => (
                                                                            <Link 
                                                                                href={`/employees/${employee.id}`}
                                                                                className={cn(
                                                                                active ? 'bg-primary text-primary-foreground' : 'text-foreground',
                                                                                'group flex w-full items-center rounded-md px-2 py-2 text-sm transition-colors'
                                                                            )}>
                                                                                <Eye className="mr-2 h-4 w-4" />
                                                                                Lihat Detail
                                                                            </Link>
                                                                        )}
                                                                    </Menu.Item>
                                                                    <Menu.Item>
                                                                        {({ active }) => (
                                                                            <Link 
                                                                                href={`/employees/${employee.id}/edit`}
                                                                                className={cn(
                                                                                active ? 'bg-primary text-primary-foreground' : 'text-foreground',
                                                                                'group flex w-full items-center rounded-md px-2 py-2 text-sm transition-colors'
                                                                            )}>
                                                                                <Edit className="mr-2 h-4 w-4" />
                                                                                Ubah Data
                                                                            </Link>
                                                                        )}
                                                                    </Menu.Item>
                                                                </div>
                                                                <div className="px-1 py-1">
                                                                    <Menu.Item>
                                                                        {({ active }) => (
                                                                            <Link 
                                                                                href={`/employees/${employee.id}`}
                                                                                method="delete"
                                                                                as="button"
                                                                                className={cn(
                                                                                active ? 'bg-destructive text-destructive-foreground' : 'text-destructive',
                                                                                'group flex w-full items-center rounded-md px-2 py-2 text-sm transition-colors'
                                                                            )}>
                                                                                <Trash2 className="mr-2 h-4 w-4" />
                                                                                Hapus Karyawan
                                                                            </Link>
                                                                        )}
                                                                    </Menu.Item>
                                                                </div>
                                                            </Menu.Items>
                                                        </Transition>
                                                    </Menu>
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

