<?php

namespace App\Http\Controllers;

use App\Models\Debt;
use App\Http\Requests\StoreDebtRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class DebtController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Debts/Index', [
            'debts' => Auth::user()->debts()->with('debtPayments')->latest()->get(),
            'wallets' => Auth::user()->wallets()->get()
        ]);
    }

    public function store(StoreDebtRequest $request): RedirectResponse
    {
        Auth::user()->debts()->create(array_merge(
            $request->validated(),
            ['status' => 'unpaid']
        ));

        return back()->with('success', 'Liability recorded.');
    }

    public function update(StoreDebtRequest $request, Debt $debt): RedirectResponse
    {
        abort_if($debt->user_id !== auth()->id(), 403);
        $debt->update($request->validated());
        return back()->with('success', 'Debt profile updated.');
    }

    public function destroy(Debt $debt): RedirectResponse
    {
        abort_if($debt->user_id !== auth()->id(), 403);
        $debt->delete();
        return back()->with('success', 'Debt record purged.');
    }
}
