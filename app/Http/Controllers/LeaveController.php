<?php

namespace App\Http\Controllers;

use App\Models\LeaveRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeaveController extends Controller
{
    public function index()
    {
        // Get leave requests with employee relationship
        $leaveRequests = LeaveRequest::with(['employee', 'leaveType'])->latest()->get();
        return Inertia::render('Leave/Index', [
            'leaveRequests' => $leaveRequests
        ]);
    }

    public function updateStatus(Request $request, LeaveRequest $leaveRequest)
    {
        $validated = $request->validate([
            'status' => 'required|in:approved,rejected',
        ]);

        $leaveRequest->update(['status' => $validated['status']]);

        return redirect()->back()->with('success', 'Status cuti berhasil diperbarui');
    }
}
