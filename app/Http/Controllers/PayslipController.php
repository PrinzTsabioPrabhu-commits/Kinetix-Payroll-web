<?php

namespace App\Http\Controllers;

use App\Models\Payslip;
use App\Models\Employee;
use App\Models\PayrollPeriod;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PayslipController extends Controller
{
    public function index()
    {
        $payslips = Payslip::with(['employee', 'payrollPeriod'])->latest()->get();
        return Inertia::render('Payslips/Index', [
            'payslips' => $payslips
        ]);
    }

    public function create()
    {
        // For simplicity, just get all employees
        $employees = Employee::where('status', 'active')->get();
        return Inertia::render('Payslips/Create', [
            'employees' => $employees
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'period_name' => 'required|string',
            'basic_salary' => 'required|numeric|min:0',
            'total_allowance' => 'required|numeric|min:0',
            'total_deduction' => 'required|numeric|min:0',
            'status' => 'required|in:draft,generated,paid',
            'payment_date' => 'nullable|date',
        ]);

        // Auto-create Payroll Period to satisfy FK
        $period = PayrollPeriod::firstOrCreate(
            ['name' => $validated['period_name']],
            [
                'start_date' => now()->startOfMonth(),
                'end_date' => now()->endOfMonth(),
                'status' => 'completed'
            ]
        );

        $netSalary = $validated['basic_salary'] + $validated['total_allowance'] - $validated['total_deduction'];

        Payslip::create([
            'employee_id' => $validated['employee_id'],
            'payroll_period_id' => $period->id,
            'basic_salary' => $validated['basic_salary'],
            'total_allowance' => $validated['total_allowance'],
            'total_deduction' => $validated['total_deduction'],
            'net_salary' => $netSalary,
            'status' => $validated['status'],
            'payment_date' => $validated['payment_date'],
        ]);

        return redirect('/payslips')->with('success', 'Slip Gaji berhasil dibuat');
    }

    public function show(Payslip $payslip)
    {
        $payslip->load(['employee', 'payrollPeriod']);
        return Inertia::render('Payslips/Show', [
            'payslip' => $payslip
        ]);
    }

    public function edit(Payslip $payslip)
    {
        $payslip->load(['employee', 'payrollPeriod']);
        $employees = Employee::all();
        return Inertia::render('Payslips/Edit', [
            'payslip' => $payslip,
            'employees' => $employees
        ]);
    }

    public function update(Request $request, Payslip $payslip)
    {
        $validated = $request->validate([
            'status' => 'required|in:draft,generated,paid',
            'payment_date' => 'nullable|date',
            'basic_salary' => 'required|numeric|min:0',
            'total_allowance' => 'required|numeric|min:0',
            'total_deduction' => 'required|numeric|min:0',
        ]);

        $netSalary = $validated['basic_salary'] + $validated['total_allowance'] - $validated['total_deduction'];
        
        $payslip->update(array_merge($validated, ['net_salary' => $netSalary]));

        return redirect('/payslips')->with('success', 'Slip Gaji berhasil diperbarui');
    }

    public function destroy(Payslip $payslip)
    {
        $payslip->delete();
        return redirect('/payslips')->with('success', 'Slip Gaji berhasil dihapus');
    }
}
