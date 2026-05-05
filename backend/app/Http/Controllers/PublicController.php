<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function index()
    {
        return response()->json(cache()->remember('home_data', 300, function() {
            return [
                'allProducts' => Product::with('category')->latest()->take(8)->get(),
                'categories' => Category::all(),
            ];
        }));
    }

    public function categories()
    {
        return response()->json(cache()->remember('categories', 300, function() {
            return [
                'categories' => Category::all(),
            ];
        }));
    }

    public function products(Request $request)
    {
        $category = $request->category;
        $cacheKey = 'products_' . ($category ?? 'all');

        return response()->json(cache()->remember($cacheKey, 300, function() use ($request, $category) {
            $query = Product::with('category');
            if ($category) {
                $query->whereHas('category', function($q) use ($category) {
                    $q->where('slug', $category);
                });
            }
            return [
                'products' => $query->latest()->get(),
                'categories' => Category::all()
            ];
        }));
    }

    public function show(Product $product)
    {
        $product->load('category');
        $relatedProducts = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->limit(4)
            ->get();

        return response()->json([
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }
}