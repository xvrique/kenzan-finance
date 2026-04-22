<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Http\Requests\StoreCategoryRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Categories/Index', [
            'categories' => Auth::user()->categories()
                ->withCount('transactions')
                ->latest()
                ->get()
        ]);
    }

    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        Auth::user()->categories()->create($request->validated());
        return back()->with('success', 'Category stream created.');
    }

    public function update(StoreCategoryRequest $request, Category $category): RedirectResponse
    {
        abort_if($category->user_id !== auth()->id(), 403);
        $category->update($request->validated());
        return back()->with('success', 'Category updated.');
    }

    public function destroy(Category $category): RedirectResponse
    {
        abort_if($category->user_id !== auth()->id(), 403);
        $category->delete();
        return back()->with('success', 'Category purged.');
    }
}
