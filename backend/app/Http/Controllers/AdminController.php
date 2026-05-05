<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use App\Models\User;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'total_products' => Product::count(),
            'total_orders'   => Order::count(),
            'total_users'    => User::count(),
            'total_revenue'  => Order::where('status', '!=', 'cancelled')->sum('total_amount'),
            'pending_orders' => Order::where('status', 'pending')->count(),
            'recent_orders'  => Order::latest()->take(5)->get(),
            'low_stock_products' => Product::where('stock', '<', 5)->get(),
        ]);
    }

    public function users()
    {
        return response()->json([
            'users' => User::withCount('orders')
                ->with(['orders' => function($q) {
                    $q->latest()->take(5);
                }])
                ->latest()
                ->get(),
        ]);
    }

    public function toggleBan(Request $request, User $user)
    {
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'Action impossible sur votre propre compte.'], 403);
        }

        $user->status = $user->status === 'banned' ? 'active' : 'banned';
        $user->is_banned = $user->status === 'banned';
        $user->ban_reason = $user->is_banned ? ($request->reason ?? 'Non spécifiée') : null;
        $user->banned_at = $user->is_banned ? now() : null;
        $user->save();

        $statusLabel = $user->status === 'banned' ? 'banni' : 'débanni';
        return response()->json(['message' => "Utilisateur $statusLabel avec succès.", 'user' => $user]);
    }

    public function updateStatus(Request $request, User $user)
    {
        $validated = $request->validate([
            'status' => 'required|in:active,inactive,banned',
        ]);

        // Simple check to prevent self-deactivation if auth is working
        if (auth()->check() && $user->id === auth()->id() && $validated['status'] !== 'active') {
            return response()->json(['message' => 'Action impossible sur votre propre compte.'], 403);
        }

        $user->status = $validated['status'];
        $user->is_banned = $user->status === 'banned';
        
        if ($user->status === 'banned') {
            $user->banned_at = now();
            $user->ban_reason = $request->reason ?? 'Action administrative';
        } else {
            $user->banned_at = null;
            $user->ban_reason = null;
        }
        
        $user->save();

        return response()->json(['message' => 'Statut mis à jour avec succès.', 'user' => $user]);
    }

    public function resetPassword(User $user)
    {
        $newPassword = Str::random(10);
        $user->password = bcrypt($newPassword);
        $user->save();

        return response()->json([
            'message' => 'Mot de passe réinitialisé.',
            'new_password' => $newPassword // In production, send via email
        ]);
    }

    public function deleteUser(User $user)
    {
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'Action impossible sur votre propre compte.'], 403);
        }
        $user->delete();
        return response()->json(['message' => 'Utilisateur supprimé avec succès.']);
    }

    public function storeUser(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'is_admin' => 'required|boolean',
            'status'   => 'required|in:active,inactive,banned',
        ]);

        $validated['password'] = bcrypt($validated['password']);

        $user = User::create($validated);
        
        return response()->json([
            'user' => User::withCount('orders')->find($user->id), 
            'message' => 'Utilisateur créé avec succès.'
        ]);
    }

    public function updateUserRole(Request $request, User $user)
    {
        $validated = $request->validate([
            'is_admin' => 'required|boolean',
        ]);

        $user->update($validated);

        return response()->json(['message' => 'Rôle de l\'utilisateur mis à jour.']);
    }

    public function products()
    {
        return response()->json([
            'products'   => Product::with('category')->latest()->get(),
            'categories' => Category::all(),
        ]);
    }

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
            $path = $request->file('image')->store('products', 's3');
            $validated['image'] = 'https://xjuragddslxazxwpxmxn.supabase.co/storage/v1/object/public/products/' . $path;
        }

        $product = Product::create($validated);
        $product->load('category');

        return response()->json(['product' => $product, 'message' => 'Produit créé avec succès.'], 201);
    }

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
            $path = $request->file('image')->store('products', 's3');
            $validated['image'] = 'https://xjuragddslxazxwpxmxn.supabase.co/storage/v1/object/public/products/' . $path;
        }

        $product->update($validated);
        $product->load('category');

        return response()->json(['product' => $product, 'message' => 'Produit mis à jour.']);
    }

    public function destroyProduct(Product $product)
    {
        $product->delete();
        return response()->json(['message' => 'Produit supprimé avec succès.']);
    }

    public function orders()
    {
        return response()->json([
            'orders' => Order::with('items.product')->latest()->get(),
        ]);
    }

    public function updateOrder(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled',
        ]);

        $order->update($validated);

        return response()->json(['message' => 'Statut de la commande mis à jour.']);
    }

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
            $path = $request->file('image')->store('categories', 's3');
            $validated['image'] = 'https://xjuragddslxazxwpxmxn.supabase.co/storage/v1/object/public/products/' . $path;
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
            $path = $request->file('image')->store('categories', 's3');
            $validated['image'] = 'https://xjuragddslxazxwpxmxn.supabase.co/storage/v1/object/public/products/' . $path;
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

    public function deleteOrder(Order $order)
    {
        DB::transaction(function () use ($order) {
            // Restore stock for each item
            foreach ($order->items as $item) {
                if ($item->product) {
                    $item->product->increment('stock', $item->quantity);
                }
            }
            $order->delete();
        });

        return response()->json(['message' => 'Commande supprimée et stock restauré avec succès.']);
    }
}