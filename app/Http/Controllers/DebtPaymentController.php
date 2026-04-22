<?php

namespace App\Http\Controllers;

use App\Models\Debt;
use App\Models\DebtPayment;
use App\Models\Wallet;
use App\Http\Requests\StoreDebtPaymentRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class DebtPaymentController extends Controller
{
    /**
     * Store a newly created debt payment in storage.
     * 
     * Logic:
     * 1. Atomic Transaction.
     * 2. Deduct from wallet.
     * 3. Update Debt status based on cumulative payments.
     */
    public function store(StoreDebtPaymentRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            $debt = Debt::findOrFail($request->debt_id);
            $wallet = Wallet::findOrFail($request->wallet_id);
            $amount = $request->amount;

            // 1. Record the Payment
            DebtPayment::create($request->validated());

            // 2. Adjust Wallet Balance
            if ($debt->type === 'payable') {
                $wallet->decrement('balance', $amount);
            } else {
                $wallet->increment('balance', $amount);
            }

            // 3. Status Pipeline
            // We get the sum of all payments including the one just created
            $totalPaid = $debt->payments()->sum('amount');
            
            if ($totalPaid >= $debt->total_amount) {
                $debt->update(['status' => 'paid']);
            } else {
                $debt->update(['status' => 'partial']);
            }
        });

        return back()->with('success', 'Payment authorized. Debt status and wallet balance updated.');
    }
}
