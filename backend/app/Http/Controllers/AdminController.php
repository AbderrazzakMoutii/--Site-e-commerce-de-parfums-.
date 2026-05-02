<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use App\Models\User;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    // Dashboard stats
    public function dashboard()
    {
        return response()->json([
            'total_products' => Product::count(),
            'total_orders'   => Order::count(),
            'total_users'    => User::count(),
            'total_revenue'  => Order::where('status', '!=', 'cancelled')->sum('total_amount'),
            'pending_orders' => Order::where('status', 'pending')->count(),
            'recent_orders'  => Order::latest()->take(5)->get(),
        ]);
    }

    // List all users
    public function users()
    {
        return response()->json([
            'users' => User::latest()->get(),
        ]);
    }

    // Delete a user
    public function deleteUser(User $user)
    {
        if ($user->is_admin) {
            return response()->json(['message' => 'Impossible de supprimer un administrateur.'], 422);
        }
        $user->delete();
        return response()->json(['message' => 'Utilisateur supprimé avec succès.']);
    }

    // List all products
    public function products()
    {
        return response()->json([
            'products'   => Product::with('category')->latest()->get(),
            'categories' => Category::all(),
        ]);
    }

    // Create a new product
    public function storeProduct(Request $request)
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'category_id'    => 'required|exists:categories,id',
            'description'    => 'nullable|string',
            'price'          => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock'          => 'required|integer|min:0',
            'is_featured'    => 'nullable',
        ]);
        
        $validated['is_featured'] = filter_var($request->is_featured, FILTER_VALIDATE_BOOLEAN);
        $validated['slug'] = Str::slug($validated['name']) . '-' . uniqid();

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $product = Product::create($validated);
        $product->load('category');

        return response()->json(['product' => $product, 'message' => 'Produit créé avec succès.'], 201);
    }

    // Update a product
    public function updateProduct(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'category_id'    => 'required|exists:categories,id',
            'description'    => 'nullable|string',
            'price'          => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock'          => 'required|integer|min:0',
            'is_featured'    => 'nullable',
        ]);
        
        $validated['is_featured'] = filter_var($request->is_featured, FILTER_VALIDATE_BOOLEAN);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $product->update($validated);
        $product->load('category');

        return response()->json(['product' => $product, 'message' => 'Produit mis à jour.']);
    }

    // Delete a product
    public function destroyProduct(Product $product)
    {
        $product->delete();
        return response()->json(['message' => 'Produit supprimé avec succès.']);
    }

    // List all orders
    public function orders()
    {
        return response()->json([
            'orders' => Order::with('items.product')->latest()->get(),
        ]);
    }

    // Update order status
    public function updateOrder(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled',
        ]);

        $order->update($validated);

        return response()->json(['message' => 'Statut de la commande mis à jour.']);
    }

    // ─── Categories Management ────────────────────────────────────

    public function indexCategories()
    {
        return response()->json([
            'categories' => Category::withCount('products')->get()
        ]);
    }

    public function storeCategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable'
        ]);

        $validated['slug'] = Str::slug($validated['name']) . '-' . uniqid();

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('categories', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $category = Category::create($validated);
        return response()->json(['category' => $category, 'message' => 'Catégorie créée.']);
    }

    public function updateCategory(Request $request, Category $category)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('categories', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $category->update($validated);
        return response()->json(['category' => $category, 'message' => 'Catégorie mise à jour.']);
    }

    public function deleteCategory(Category $category)
    {
        if ($category->products()->count() > 0) {
            return response()->json(['message' => 'Impossible de supprimer une catégorie contenant des produits.'], 422);
        }
        $category->delete();
        return response()->json(['message' => 'Catégorie supprimée.']);
    }
}
