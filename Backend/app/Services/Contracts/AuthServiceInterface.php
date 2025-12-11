<?php

namespace App\Services\Contracts;

use App\Models\User;

interface AuthServiceInterface
{
    /**
     * 
     *
     * @param  string  $email
     * @param  string  $password
     * @param  string|null  $deviceName
     * @return array{user: User, token: string}
     */
    public function login(string $email, string $password, ?string $deviceName = null): array;

}
