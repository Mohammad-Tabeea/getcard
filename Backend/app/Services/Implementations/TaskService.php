<?php

namespace App\Services\Implementations;

use App\Models\Task;
use App\Models\TaskStatus;
use App\Services\Contracts\TaskServiceInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class TaskService implements TaskServiceInterface
{
    public function list(int $perPage = 5, ?int $statusId = null): LengthAwarePaginator
    {
        return Task::where('user_id', Auth::id())->ofStatus($statusId)->latest()->paginate($perPage);
    }

    public function create(array $data): Task
    {
        $data['user_id'] = Auth::id();
        if (isset($data['status_id'])) {
            if (! TaskStatus::find($data['status_id'])) {
                abort(422, 'Invalid status.');
            }
        } else {
            $data['status_id'] = TaskStatus::where('name', 'pending')->first()->id;
        }

        return Task::create($data);
    }

    public function findForUser(int $id): Task
    {
        $task = Task::where('id', $id)->where('user_id', Auth::id())->first();
        if (! $task) throw new ModelNotFoundException('Task not found.');
        return $task;
    }

    public function update(Task $task, array $data): Task
    {
        $this->ensureOwnership($task);
        $task->update($data);
        return $task->refresh();
    }

    public function delete(Task $task): void
    {
        $this->ensureOwnership($task);
        $task->delete();
    }

    public function updateStatus(Task $task, int $statusId): Task
    {
        $this->ensureOwnership($task);
        $status = TaskStatus::findOrFail($statusId);
        $task->status_id = $status->id;
        $task->save();
        return $task->refresh();
    }

    protected function ensureOwnership(Task $task): void
    {
        if ($task->user_id !== Auth::id()) {
            abort(403, 'Unauthorized action.');
        }
    }
}
