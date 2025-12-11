<?php

namespace App\Services\Contracts;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use App\Models\Task;

interface TaskServiceInterface
{
    public function list(int $perPage = 15, ?int $statusId = null): LengthAwarePaginator;

    public function create(array $data): Task;

    public function findForUser(int $id): Task;

    public function update(Task $task, array $data): Task;

    public function delete(Task $task): void;

    public function updateStatus(Task $task, int $statusId): Task;
}
