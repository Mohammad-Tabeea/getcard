<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Services\Contracts\TaskServiceInterface;
use Illuminate\Http\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class TaskController extends Controller
{
    public function __construct(private readonly TaskServiceInterface $service)
    {
        $this->middleware('auth:sanctum');
    }

    public function index(): JsonResponse
    {
        $perPage = (int) request('per_page', 5);
        $statusId = request('status_id');

        $paginator = $this->service->list($perPage, $statusId);

        return response()->json([
            'data' => TaskResource::collection($paginator->items()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ], Response::HTTP_OK);
    }

    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = $this->service->create($request->validated());

        return response()->json([
            'data' => new TaskResource($task),
            'message' => 'Task created.',
        ], Response::HTTP_CREATED);
    }

    public function show(int $id): JsonResponse
    {
        $task = $this->service->findForUser($id);

        return response()->json(['data' => new TaskResource($task)], Response::HTTP_OK);
    }

    public function update(UpdateTaskRequest $request, int $id): JsonResponse
    {
        $task = $this->service->findForUser($id);
        $task = $this->service->update($task, $request->validated());

        return response()->json(['data' => new TaskResource($task), 'message' => 'Task updated.'], Response::HTTP_OK);
    }

    public function destroy(int $id): JsonResponse
    {
        $task = $this->service->findForUser($id);
        $this->service->delete($task);

        return response()->json(['message' => 'Task deleted.'], Response::HTTP_NO_CONTENT);
    }

    public function updateStatus(int $id): JsonResponse
    {
        $this->validate(request(), ['status_id' => ['required', 'exists:task_statuses,id']]);
        $task = $this->service->findForUser($id);
        $task = $this->service->updateStatus($task, request('status_id'));

        return response()->json(['data' => new TaskResource($task), 'message' => 'Status updated.'], Response::HTTP_OK);
    }
}
