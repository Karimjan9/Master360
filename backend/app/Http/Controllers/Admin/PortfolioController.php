<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PortfolioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(Portfolio::query()
            ->with('tour:id,title,slug')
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
            'tour_id' => ['nullable', 'exists:tours,id'],
            'title' => ['required', 'string', 'max:180'],
            'slug' => ['required', 'string', 'max:200', 'alpha_dash', 'unique:portfolios,slug'],
            'location' => ['nullable', 'string', 'max:180'],
            'area_m2' => ['nullable', 'integer', 'min:0'],
            'duration' => ['nullable', 'string', 'max:120'],
            'budget_from' => ['nullable', 'numeric', 'min:0'],
            'budget_to' => ['nullable', 'numeric', 'min:0'],
            'description' => ['nullable', 'string'],
            'cover_image_path' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $portfolio = Portfolio::create($data);

        return response()->json($portfolio->load('tour'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Portfolio $portfolio): JsonResponse
    {
        return response()->json($portfolio->load(['images', 'beforeAfterImages', 'tour']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Portfolio $portfolio): JsonResponse
    {
        $data = $request->validate([
            'tour_id' => ['nullable', 'exists:tours,id'],
            'title' => ['sometimes', 'required', 'string', 'max:180'],
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:200',
                'alpha_dash',
                Rule::unique('portfolios', 'slug')->ignore($portfolio),
            ],
            'location' => ['nullable', 'string', 'max:180'],
            'area_m2' => ['nullable', 'integer', 'min:0'],
            'duration' => ['nullable', 'string', 'max:120'],
            'budget_from' => ['nullable', 'numeric', 'min:0'],
            'budget_to' => ['nullable', 'numeric', 'min:0'],
            'description' => ['nullable', 'string'],
            'cover_image_path' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $portfolio->update($data);

        return response()->json($portfolio->fresh(['images', 'beforeAfterImages', 'tour']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Portfolio $portfolio): JsonResponse
    {
        $portfolio->delete();

        return response()->json(status: 204);
    }
}
