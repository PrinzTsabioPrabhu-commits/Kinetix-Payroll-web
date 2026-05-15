<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    protected $fillable = [
        'user_id',
        'department_id',
        'position_id',
        'emp_id',
        'name',
        'status',
        'join_date',
        'base_salary',
    ];
}
