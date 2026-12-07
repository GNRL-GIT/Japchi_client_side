<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $revenue = Order::sum('total');
        $orders = Order::count();
        $products = Product::count();
        $lowStock = Product::where('stock', '<', 10)->count();

        return Inertia::render('admin/dashboard', [
            'stats' => compact('revenue', 'orders', 'products', 'lowStock'),
        ]);
    }
}
