<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TourMarker;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TourMarkerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        return response()->json(TourMarker::query()
            ->when($request->integer('tour_scene_id'), fn ($query, $sceneId) => $query->where('tour_scene_id', $sceneId))
            ->with('scene:id,title,tour_id')
            ->latest()
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tour_scene_id' => ['required', 'exists:tour_scenes,id'],
            'title' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string'],
            'yaw' => ['required', 'numeric'],
            'pitch' => ['required', 'numeric'],
            'material_name' => ['nullable', 'string', 'max:180'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'cta_label' => ['nullable', 'string', 'max:120'],
            'cta_url' => ['nullable', 'string', 'max:255'],
            'meta' => ['nullable', 'array'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $marker = TourMarker::create($data);

        return response()->json($marker->load('scene'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(TourMarker $tourMarker): JsonResponse
    {
        return response()->json($tourMarker->load('scene'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, TourMarker $tourMarker): JsonResponse
    {
        $data = $request->validate([
            'tour_scene_id' => ['sometimes', 'required', 'exists:tour_scenes,id'],
            'title' => ['sometimes', 'required', 'string', 'max:180'],
            'description' => ['nullable', 'string'],
            'yaw' => ['sometimes', 'required', 'numeric'],
            'pitch' => ['sometimes', 'required', 'numeric'],
            'material_name' => ['nullable', 'string', 'max:180'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'cta_label' => ['nullable', 'string', 'max:120'],
            'cta_url' => ['nullable', 'string', 'max:255'],
            'meta' => ['nullable', 'array'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $tourMarker->update($data);

        return response()->json($tourMarker->fresh('scene'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TourMarker $tourMarker): JsonResponse
    {
        $tourMarker->delete();

        return response()->json(status: 204);
    }
}
