<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TourScene;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TourSceneController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        return response()->json(TourScene::query()
            ->when($request->integer('tour_id'), fn ($query, $tourId) => $query->where('tour_id', $tourId))
            ->with(['tour:id,title,slug'])
            ->orderBy('tour_id')
            ->orderBy('sort_order')
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tour_id' => ['required', 'exists:tours,id'],
            'title' => ['required', 'string', 'max:180'],
            'scene_key' => [
                'required',
                'string',
                'max:120',
                'alpha_dash',
                Rule::unique('tour_scenes', 'scene_key')->where(fn ($query) => $query->where('tour_id', $request->integer('tour_id'))),
            ],
            'panorama_path' => ['required', 'string', 'max:255'],
            'thumbnail_path' => ['nullable', 'string', 'max:255'],
            'default_yaw' => ['nullable', 'numeric'],
            'default_pitch' => ['nullable', 'numeric'],
            'default_zoom' => ['nullable', 'numeric'],
            'is_start_scene' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $scene = TourScene::create($data);

        return response()->json($scene->load('tour'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(TourScene $tourScene): JsonResponse
    {
        return response()->json($tourScene->load(['tour', 'hotspots.targetScene', 'markers']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, TourScene $tourScene): JsonResponse
    {
        $tourId = $request->integer('tour_id') ?: $tourScene->tour_id;

        $data = $request->validate([
            'tour_id' => ['sometimes', 'required', 'exists:tours,id'],
            'title' => ['sometimes', 'required', 'string', 'max:180'],
            'scene_key' => [
                'sometimes',
                'required',
                'string',
                'max:120',
                'alpha_dash',
                Rule::unique('tour_scenes', 'scene_key')
                    ->where(fn ($query) => $query->where('tour_id', $tourId))
                    ->ignore($tourScene),
            ],
            'panorama_path' => ['nullable', 'string', 'max:255'],
            'thumbnail_path' => ['nullable', 'string', 'max:255'],
            'default_yaw' => ['nullable', 'numeric'],
            'default_pitch' => ['nullable', 'numeric'],
            'default_zoom' => ['nullable', 'numeric'],
            'is_start_scene' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $tourScene->update($data);

        return response()->json($tourScene->fresh(['tour', 'hotspots.targetScene', 'markers']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TourScene $tourScene): JsonResponse
    {
        $tourScene->delete();

        return response()->json(status: 204);
    }
}
