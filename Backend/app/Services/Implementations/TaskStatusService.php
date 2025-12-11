<?php
namespace App\Services\Implementations;

use App\Models\TaskStatus;

class TaskStatusService
{
public function getAll()
{
return TaskStatus::all();
}
}
