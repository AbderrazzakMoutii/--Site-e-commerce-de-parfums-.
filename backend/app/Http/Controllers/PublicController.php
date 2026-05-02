<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicController extends Controller
{
    public function index()
    {
        return response()->json([
            'allProducts' => Product::with('category')->latest()->get(),
            'categories' => Category::all(),
        ]);
    }

    public function categories()
    {
        return response()->json([
            'categories' => Category::all(),
        ]);
    }

    public function products(Request $request)
    {
        $query = Product::with('category');
        
        if ($request->has('category')) {
            $query->whereHas('category', function($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        return response()->json([
            'products' => $query->latest()->get(),
            'categories' => Category::all()
        ]);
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
