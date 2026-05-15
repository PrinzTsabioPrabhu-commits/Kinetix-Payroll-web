<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttendanceController extends Controller
{
    public function index()
    {
        $attendances = Attendance::with('employee')->latest()->get();
        return Inertia::render('Attendance/Index', [
            'attendances' => $attendances
        ]);
    }

    public function create()
    {
        $employees = Employee::where('status', 'active')->get();
        return Inertia::render('Attendance/Create', [
            'employees' => $employees
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'date' => 'required|date',
            'clock_in' => 'nullable|date_format:H:i',
            'clock_out' => 'nullable|date_format:H:i',
            'status' => 'required|in:present,absent,late,leave',
        ]);

        Attendance::create($validated);

        return redirect('/attendance')->with('success', 'Data kehadiran berhasil ditambahkan');
    }

    public function show(Attendance $attendance)
    {
        $attendance->load('employee');
        return Inertia::render('Attendance/Show', [
            'attendance' => $attendance
        ]);
    }

    public function edit(Attendance $attendance)
    {
        $attendance->load('employee');
        $employees = Employee::all();
        return Inertia::render('Attendance/Edit', [
            'attendance' => $attendance,
            'employees' => $employees
        ]);
    }

    public function update(Request $request, Attendance $attendance)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'date' => 'required|date',
            'clock_in' => 'nullable|date_format:H:i',
            'clock_out' => 'nullable|date_format:H:i',
            'status' => 'required|in:present,absent,late,leave',
        ]);

        $attendance->update($validated);

        return redirect('/attendance')->with('success', 'Data kehadiran berhasil diperbarui');
    }

    public function destroy(Attendance $attendance)
    {
        $attendance->delete();
        return redirect('/attendance')->with('success', 'Data kehadiran berhasil dihapus');
    }
}
