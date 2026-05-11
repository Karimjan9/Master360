<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Tour;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TourController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(Tour::query()
            ->withCount('scenes')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->latest()
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'slug' => ['required', 'string', 'max:200', 'alpha_dash', 'unique:tours,slug'],
            'description' => ['nullable', 'string'],
            'cover_image_path' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $tour = Tour::create($data);

        return response()->json($tour, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Tour $tour): JsonResponse
    {
        return response()->json($tour->load(['scenes.hotspots.targetScene', 'scenes.markers']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Tour $tour): JsonResponse
    {
        $data = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:180'],
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:200',
                'alpha_dash',
                Rule::unique('tours', 'slug')->ignore($tour),
            ],
            'description' => ['nullable', 'string'],
            'cover_image_path' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $tour->update($data);

        return response()->json($tour->fresh(['scenes.hotspots.targetScene', 'scenes.markers']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Tour $tour): JsonResponse
    {
        $tour->delete();

        return response()->json(status: 204);
    }
}
