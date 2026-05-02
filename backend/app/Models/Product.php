<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'category_id', 'name', 'slug', 'description', 'price', 
        'discount_price', 'image', 'stock', 'is_featured'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function getImageAttribute($value)
    {
        if ($value && str_starts_with($value, '/storage/')) {
            return asset($value);
        }
        return $value;
    }
}
