<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TourHotspot;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TourHotspotController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        return response()->json(TourHotspot::query()
            ->when($request->integer('tour_scene_id'), fn ($query, $sceneId) => $query->where('tour_scene_id', $sceneId))
            ->with(['scene:id,title,tour_id', 'targetScene:id,title,tour_id'])
            ->orderBy('sort_order')
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tour_scene_id' => ['required', 'exists:tour_scenes,id'],
            'target_scene_id' => ['nullable', 'exists:tour_scenes,id'],
            'label' => ['required', 'string', 'max:160'],
            'yaw' => ['required', 'numeric'],
            'pitch' => ['required', 'numeric'],
            'type' => ['nullable', Rule::in(['scene', 'info', 'cta'])],
            'meta' => ['nullable', 'array'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $hotspot = TourHotspot::create($data);

        return response()->json($hotspot->load(['scene', 'targetScene']), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(TourHotspot $tourHotspot): JsonResponse
    {
        return response()->json($tourHotspot->load(['scene', 'targetScene']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, TourHotspot $tourHotspot): JsonResponse
    {
        $data = $request->validate([
            'tour_scene_id' => ['sometimes', 'required', 'exists:tour_scenes,id'],
            'target_scene_id' => ['nullable', 'exists:tour_scenes,id'],
            'label' => ['sometimes', 'required', 'string', 'max:160'],
            'yaw' => ['sometimes', 'required', 'numeric'],
            'pitch' => ['sometimes', 'required', 'numeric'],
            'type' => ['nullable', Rule::in(['scene', 'info', 'cta'])],
            'meta' => ['nullable', 'array'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $tourHotspot->update($data);

        return response()->json($tourHotspot->fresh(['scene', 'targetScene']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TourHotspot $tourHotspot): JsonResponse
    {
        $tourHotspot->delete();

        return response()->json(status: 204);
    }
}
