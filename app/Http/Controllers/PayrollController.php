<?php

namespace App\Http\Controllers;

use App\Models\PayrollPeriod;
use App\Models\Employee;
use App\Models\Payslip;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PayrollController extends Controller
{
    public function index()
    {
        $periods = PayrollPeriod::latest()->get();

        $periods = $periods->map(function ($period) {
            $payslips = Payslip::where('payroll_period_id', $period->id)->get();
            $period->total_amount = $payslips->sum('net_salary');
            $period->employees_count = $payslips->count();
            return $period;
        });

        $totalEmployees = Employee::count();

        return Inertia::render('Payroll/Index', [
            'periods' => $periods,
            'totalEmployees' => $totalEmployees,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'required|in:draft,processing,completed',
        ]);

        PayrollPeriod::create($validated);

        return redirect('/payroll')->with('success', 'Periode payroll berhasil dibuat');
    }

    public function show(string $id)
    {
        $payroll = PayrollPeriod::findOrFail($id);

        $payslips = Payslip::with('employee')
            ->where('payroll_period_id', $payroll->id)
            ->get();

        $payroll->total_amount = $payslips->sum('net_salary');
        $payroll->employees_count = $payslips->count();

        $employees = Employee::where('status', 'active')->get();

        return Inertia::render('Payroll/Show', [
            'period' => $payroll,
            'payslips' => $payslips,
            'employees' => $employees,
        ]);
    }

    public function edit(string $id)
    {
        $payroll = PayrollPeriod::findOrFail($id);

        return Inertia::render('Payroll/Edit', [
            'period' => $payroll,
        ]);
    }

    public function update(Request $request, string $id)
    {
        $payroll = PayrollPeriod::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'required|in:draft,processing,completed',
        ]);

        $payroll->update($validated);

        return redirect('/payroll')->with('success', 'Periode payroll berhasil diperbarui');
    }

    public function destroy(string $id)
    {
        $payroll = PayrollPeriod::findOrFail($id);

        Payslip::where('payroll_period_id', $payroll->id)->delete();
        $payroll->delete();

        return redirect('/payroll')->with('success', 'Periode payroll berhasil dihapus');
    }
}
