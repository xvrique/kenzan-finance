<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use App\Http\Requests\StoreWalletRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class WalletController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Wallets/Index', [
            'wallets' => Auth::user()->wallets()->latest()->get()
        ]);
    }

    public function store(StoreWalletRequest $request): RedirectResponse
    {
        Auth::user()->wallets()->create($request->validated());
        return back()->with('success', 'Wallet initialized.');
    }

    public function update(StoreWalletRequest $request, Wallet $wallet): RedirectResponse
    {
        abort_if($wallet->user_id !== auth()->id(), 403);
        $wallet->update($request->validated());
        return back()->with('success', 'Wallet updated.');
    }

    public function destroy(Wallet $wallet): RedirectResponse
    {
        abort_if($wallet->user_id !== auth()->id(), 403);
        $wallet->delete();
        return back()->with('success', 'Wallet decommissioned.');
    }
}
