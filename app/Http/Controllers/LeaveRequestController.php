<?php

namespace App\Http\Controllers;

use App\Models\LeaveRequest;
use App\Models\Employee;
use App\Models\LeaveType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeaveRequestController extends Controller
{
    public function create()
    {
        $employees = Employee::where('status', 'active')->get();
        $leaveTypes = LeaveType::all();
        return Inertia::render('Leave/Create', [
            'employees' => $employees,
            'leaveTypes' => $leaveTypes
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'leave_type_id' => 'nullable|exists:leave_types,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'days' => 'required|integer|min:1',
            'reason' => 'required|string|max:500',
        ]);

        $validated['status'] = 'pending';

        LeaveRequest::create($validated);

        return redirect('/leave')->with('success', 'Pengajuan cuti berhasil dikirim');
    }

    public function show(LeaveRequest $leaveRequest)
    {
        $leaveRequest->load(['employee', 'leaveType']);
        return Inertia::render('Leave/Show', [
            'leaveRequest' => $leaveRequest
        ]);
    }

    public function edit(LeaveRequest $leaveRequest)
    {
        $leaveRequest->load(['employee', 'leaveType']);
        $employees = Employee::all();
        $leaveTypes = LeaveType::all();
        return Inertia::render('Leave/Edit', [
            'leaveRequest' => $leaveRequest,
            'employees' => $employees,
            'leaveTypes' => $leaveTypes
        ]);
    }

    public function update(Request $request, LeaveRequest $leaveRequest)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'leave_type_id' => 'nullable|exists:leave_types,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'days' => 'required|integer|min:1',
            'reason' => 'required|string|max:500',
            'status' => 'required|in:pending,approved,rejected',
        ]);

        $leaveRequest->update($validated);

        return redirect('/leave')->with('success', 'Pengajuan cuti berhasil diperbarui');
    }

    public function destroy(LeaveRequest $leaveRequest)
    {
        $leaveRequest->delete();
        return redirect('/leave')->with('success', 'Pengajuan cuti berhasil dihapus');
    }
}
