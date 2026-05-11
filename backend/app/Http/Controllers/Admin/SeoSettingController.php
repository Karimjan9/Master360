<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SeoSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SeoSettingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(SeoSetting::query()
            ->orderBy('path')
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'path' => ['required', 'string', 'max:200', 'unique:seo_settings,path'],
            'title' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:500'],
            'keywords' => ['nullable', 'array'],
            'og_image_path' => ['nullable', 'string', 'max:255'],
            'schema' => ['nullable', 'array'],
        ]);

        $setting = SeoSetting::create($data);

        return response()->json($setting, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(SeoSetting $seoSetting): JsonResponse
    {
        return response()->json($seoSetting);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, SeoSetting $seoSetting): JsonResponse
    {
        $data = $request->validate([
            'path' => [
                'sometimes',
                'required',
                'string',
                'max:200',
                Rule::unique('seo_settings', 'path')->ignore($seoSetting),
            ],
            'title' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:500'],
            'keywords' => ['nullable', 'array'],
            'og_image_path' => ['nullable', 'string', 'max:255'],
            'schema' => ['nullable', 'array'],
        ]);

        $seoSetting->update($data);

        return response()->json($seoSetting->fresh());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SeoSetting $seoSetting): JsonResponse
    {
        $seoSetting->delete();

        return response()->json(status: 204);
    }
}
