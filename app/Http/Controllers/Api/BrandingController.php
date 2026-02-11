<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class BrandingController extends Controller
{
    public function show(): JsonResponse
    {
        return response()->json([
            'data' => [
                'profile' => [
                    'name' => 'Yudha Wira Dharma',
                    'title' => 'Mahasiswa | Aspiring Web Developer',
                    'summary' => 'Saya fokus membangun pengalaman web yang cepat, bersih, dan punya dampak untuk pengguna.',
                    'location' => 'Indonesia',
                    'email' => 'yudhawira@example.com',
                ],
                'stats' => [
                    ['label' => 'Project Dibangun', 'value' => '12+'],
                    ['label' => 'Jam Belajar Koding', 'value' => '900+'],
                    ['label' => 'Teknologi Dikuasai', 'value' => '10+'],
                ],
                'skills' => [
                    'React',
                    'Laravel',
                    'TypeScript',
                    'MySQL',
                    'Tailwind CSS',
                    'REST API',
                    'Git',
                    'Vite',
                ],
                'projects' => [
                    [
                        'id' => 1,
                        'title' => 'Campus Event Hub',
                        'category' => 'Web App',
                        'description' => 'Platform manajemen event kampus dengan registrasi online dan dashboard admin.',
                        'tech' => ['Laravel', 'React', 'MySQL'],
                        'year' => '2025',
                    ],
                    [
                        'id' => 2,
                        'title' => 'Portfolio Generator',
                        'category' => 'Tooling',
                        'description' => 'Generator portofolio otomatis berbasis input form untuk mahasiswa IT.',
                        'tech' => ['React', 'TypeScript', 'Vite'],
                        'year' => '2025',
                    ],
                    [
                        'id' => 3,
                        'title' => 'UMKM Product Showcase',
                        'category' => 'Landing Page',
                        'description' => 'Website promosi produk UMKM dengan optimasi SEO dan performa halaman.',
                        'tech' => ['Laravel', 'Blade', 'Alpine.js'],
                        'year' => '2024',
                    ],
                    [
                        'id' => 4,
                        'title' => 'Study Planner',
                        'category' => 'Web App',
                        'description' => 'Aplikasi perencanaan belajar mingguan dengan fitur tracking progress belajar.',
                        'tech' => ['React', 'Node.js', 'PostgreSQL'],
                        'year' => '2024',
                    ],
                ],
                'timeline' => [
                    ['year' => '2026', 'title' => 'Mendalami fullstack Laravel + React', 'detail' => 'Fokus pada arsitektur aplikasi dan clean code.'],
                    ['year' => '2025', 'title' => 'Mengerjakan proyek freelance pertama', 'detail' => 'Membangun website profil bisnis lokal.'],
                    ['year' => '2024', 'title' => 'Mulai aktif membuat project portofolio', 'detail' => 'Belajar membangun produk end-to-end dari nol.'],
                ],
                'testimonials' => [
                    ['name' => 'Rekan Tim Proyek', 'quote' => 'Yudha punya eksekusi cepat dan detail yang rapi saat mengerjakan frontend.'],
                    ['name' => 'Mentor Kampus', 'quote' => 'Progress belajarnya konsisten dan selalu terbuka menerima feedback teknis.'],
                ],
            ],
        ]);
    }

    public function contact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'email' => ['required', 'email', 'max:120'],
            'subject' => ['nullable', 'string', 'max:120'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        Log::info('Branding contact form submitted', [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'] ?? null,
            'message' => $validated['message'],
            'submitted_at' => now()->toIso8601String(),
        ]);

        return response()->json([
            'data' => [
                'sent' => true,
                'message' => 'Pesan kamu sudah terkirim. Terima kasih!',
            ],
        ]);
    }
}
