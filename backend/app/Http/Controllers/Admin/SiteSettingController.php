<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SiteSettingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(SiteSetting::query()
            ->orderBy('group')
            ->orderBy('key')
            ->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'key' => ['required', 'string', 'max:160', 'alpha_dash', 'unique:site_settings,key'],
            'value' => ['nullable', 'array'],
            'group' => ['nullable', 'string', 'max:80'],
        ]);

        $setting = SiteSetting::create($data);

        return response()->json($setting, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(SiteSetting $siteSetting): JsonResponse
    {
        return response()->json($siteSetting);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, SiteSetting $siteSetting): JsonResponse
    {
        $data = $request->validate([
            'key' => [
                'sometimes',
                'required',
                'string',
                'max:160',
                'alpha_dash',
                Rule::unique('site_settings', 'key')->ignore($siteSetting),
            ],
            'value' => ['nullable', 'array'],
            'group' => ['nullable', 'string', 'max:80'],
        ]);

        $siteSetting->update($data);

        return response()->json($siteSetting->fresh());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SiteSetting $siteSetting): JsonResponse
    {
        $siteSetting->delete();

        return response()->json(status: 204);
    }
}
