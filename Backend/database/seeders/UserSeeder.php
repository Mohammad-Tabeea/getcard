<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'candidate1@example.com'],
            [
                'name' => 'Candidate User 1 ',
                'password' => Hash::make('password123'), 
            ]
        );
    }
}
