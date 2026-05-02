<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Str;

class EcommerceSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Collection Homme', 'slug' => 'homme', 'image' => '/images/product2.png'],
            ['name' => 'Collection Femme', 'slug' => 'femme', 'image' => '/images/product1.png'],
            ['name' => 'Coffrets Cadeaux', 'slug' => 'coffrets', 'image' => '/images/hero.png'],
        ];

        foreach ($categories as $cat) {
            $category = Category::firstOrCreate(
                ['slug' => $cat['slug']],
                $cat
            );

            if ($cat['slug'] === 'homme') {
                Product::firstOrCreate(
                    ['slug' => 'oud-noir'],
                    [
                        'category_id' => $category->id,
                        'name' => 'Oud Noir',
                        'description' => 'Un parfum intense et mystérieux aux notes de bois de oud et d\'épices orientales.',
                    'price' => 850.00,
                    'discount_price' => 699.00,
                    'image' => '/images/product2.png',
                    'stock' => 50,
                    'is_featured' => true,
                ]);
            } else if ($cat['slug'] === 'femme') {
                Product::firstOrCreate(
                    ['slug' => 'rose-royale'],
                    [
                        'category_id' => $category->id,
                        'name' => 'Rose Royale',
                        'description' => 'L\'élégance absolue d\'une rose fraîchement cueillie, sublimée par des notes de vanille.',
                    'price' => 750.00,
                    'image' => '/images/product1.png',
                    'stock' => 30,
                    'is_featured' => true,
                ]);
            }
        }
    }
}
