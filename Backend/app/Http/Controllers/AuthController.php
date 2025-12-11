<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Http\Requests\LoginRequest;
use App\Http\Resources\UserResource;
use App\Services\Contracts\AuthServiceInterface;
use Illuminate\Http\JsonResponse;

use Symfony\Component\HttpFoundation\Response;

class AuthController extends Controller
{
    public function __construct(
        private readonly AuthServiceInterface $authService
    ) {
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $payload = $request->validated();

        $result = $this->authService->login(
            $payload['email'],
            $payload['password'],
            $payload['device_name'] ?? null
        );

        return response()->json([
            'data' => new UserResource($result['user']),
            'token' => $result['token'],
            'message' => 'Logged in successfully.',
        ], Response::HTTP_OK);
    }

    public function logout(request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out.']);
    }
}
