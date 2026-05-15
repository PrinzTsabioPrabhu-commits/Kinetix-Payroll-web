<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Attendance;
use App\Models\LeaveRequest;
use App\Models\Payslip;
use App\Models\PayrollPeriod;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $today = Carbon::today();

        // Stats
        $totalEmployees = Employee::where('status', 'active')->count();
        $todayPresent   = Attendance::whereDate('date', $today)->where('status', 'present')->count();
        $pendingLeaves  = LeaveRequest::where('status', 'pending')->count();

        // Latest payroll period
        $latestPeriod  = PayrollPeriod::latest()->first();
        $totalPayroll  = $latestPeriod
            ? Payslip::where('payroll_period_id', $latestPeriod->id)->sum('net_salary')
            : 0;

        // Attendance rate today (percentage of active employees)
        $attendanceRate = $totalEmployees > 0
            ? round(($todayPresent / $totalEmployees) * 100, 1)
            : 0;

        // Recent leave requests
        $recentLeaves = LeaveRequest::with('employee')
            ->latest()
            ->take(5)
            ->get()
            ->map(fn($lr) => [
                'id'       => $lr->id,
                'name'     => $lr->employee?->name ?? '-',
                'reason'   => $lr->reason,
                'days'     => $lr->days,
                'status'   => $lr->status,
                'date'     => $lr->created_at->diffForHumans(),
            ]);

        // Recent employees
        $recentEmployees = Employee::latest()->take(5)->get(['id', 'name', 'emp_id', 'status', 'join_date']);

        return Inertia::render('dashboard', [
            'stats' => [
                'totalEmployees' => $totalEmployees,
                'totalPayroll'   => $totalPayroll,
                'attendanceRate' => $attendanceRate,
                'pendingLeaves'  => $pendingLeaves,
                'latestPeriod'   => $latestPeriod?->name ?? '-',
            ],
            'recentLeaves'    => $recentLeaves,
            'recentEmployees' => $recentEmployees,
        ]);
    }
}
