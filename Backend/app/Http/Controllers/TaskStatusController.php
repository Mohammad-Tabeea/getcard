<?php

namespace App\Http\Controllers;

use App\Services\Implementations\TaskStatusService;
use Illuminate\Http\JsonResponse;

class TaskStatusController extends Controller
{
    protected $service;

    public function __construct(TaskStatusService $service)
    {
        $this->service = $service;
    }

    public function index(): JsonResponse
    {
        $statuses = $this->service->getAll();
        return response()->json(['data' => $statuses]);
    }
}

