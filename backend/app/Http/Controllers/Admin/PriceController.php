<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Price;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PriceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(Price::query()
            ->with('service:id,name,slug')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'service_id' => ['nullable', 'exists:services,id'],
            'name' => ['required', 'string', 'max:180'],
            'starting_price' => ['required', 'numeric', 'min:0'],
            'unit' => ['required', 'string', 'max:40'],
            'note' => ['nullable', 'string'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $price = Price::create($data);

        return response()->json($price->load('service'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Price $price): JsonResponse
    {
        return response()->json($price->load('service'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Price $price): JsonResponse
    {
        $data = $request->validate([
            'service_id' => ['nullable', 'exists:services,id'],
            'name' => ['sometimes', 'required', 'string', 'max:180'],
            'starting_price' => ['sometimes', 'required', 'numeric', 'min:0'],
            'unit' => ['sometimes', 'required', 'string', 'max:40'],
            'note' => ['nullable', 'string'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $price->update($data);

        return response()->json($price->fresh('service'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Price $price): JsonResponse
    {
        $price->delete();

        return response()->json(status: 204);
    }
}
