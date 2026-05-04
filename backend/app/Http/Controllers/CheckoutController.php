<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function index()
    {
        $orders = Order::with('items.product')
            ->where('user_id', auth()->id())
            ->latest()
            ->get();

        return response()->json([
            'orders' => $orders
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'customer_address' => 'required|string',
            'cart' => 'required|array|min:1',
        ]);

        try {
            DB::beginTransaction();

            $totalAmount = 0;
            
            // 1. First pass: Validate stock for ALL items
            foreach ($request->cart as $item) {
                $product = Product::lockForUpdate()->find($item['id']);
                
                if (!$product) {
                    throw new \Exception("Le produit '{$item['name']}' n'existe plus.");
                }

                if ($product->stock < $item['quantity']) {
                    throw new \Exception("Désolé, le stock pour '{$product->name}' est insuffisant ({$product->stock} restant).");
                }

                $totalAmount += $item['price'] * $item['quantity'];
            }

            // 2. Create the order
            $order = Order::create([
                'user_id' => auth()->id(),
                'customer_name' => $validated['customer_name'],
                'customer_email' => $validated['customer_email'],
                'customer_phone' => $validated['customer_phone'],
                'customer_address' => $validated['customer_address'],
                'total_amount' => $totalAmount,
                'status' => 'pending',
                'payment_method' => 'cod',
            ]);

            // 3. Second pass: Create items and decrement stock
            foreach ($request->cart as $item) {
                $product = Product::find($item['id']);
                
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);

                // Decrement stock
                $product->decrement('stock', $item['quantity']);
            }

            DB::commit();

            return response()->json([
                'message' => 'Votre commande a été enregistrée avec succès !',
                'order_id' => $order->id
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Une erreur est survenue lors de la commande.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
