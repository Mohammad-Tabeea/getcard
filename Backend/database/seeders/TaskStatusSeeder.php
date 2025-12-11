<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\TaskStatus;

class TaskStatusSeeder extends Seeder
{
    public function run(): void
    {
        $statuses = ['pending', 'in_progress', 'done'];

        foreach ($statuses as $status) {
            TaskStatus::updateOrCreate(['name' => $status]);
        }
    }
}
