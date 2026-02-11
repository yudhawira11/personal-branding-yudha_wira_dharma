<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\HealthResource;
use Illuminate\Http\Request;

class HealthController extends Controller
{
    public function show(Request $request)
    {
        return new HealthResource([
            'status' => 'ok',
            'timestamp' => now()->toIso8601String(),
        ]);
    }
}
