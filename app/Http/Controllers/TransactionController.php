<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Wallet;
use App\Models\Category;
use App\Http\Requests\StoreTransactionRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class TransactionController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();

        return Inertia::render('Transactions/Index', [
            'transactions' => Transaction::with(['wallet', 'category'])
                ->whereHas('wallet', fn($q) => $q->where('user_id', $user->id))
                ->latest('date')
                ->paginate(15)
                ->withQueryString(),
            'wallets' => Wallet::where('user_id', $user->id)->get(),
            'categories' => Category::where('user_id', $user->id)->get(),
        ]);
    }

    public function store(StoreTransactionRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            $wallet = Wallet::findOrFail($request->wallet_id);
            $category = Category::findOrFail($request->category_id);
            $amount = $request->amount;

            // Create Transaction
            Transaction::create($request->validated());

            // Adjust Wallet Balance
            if ($category->type === 'income') {
                $wallet->increment('balance', $amount);
            } else {
                $wallet->decrement('balance', $amount);
            }
        });

        return back()->with('success', 'Transaction executed and balance synchronized.');
    }

    /**
     * Natural Language Quick Entry
     * Input Example: "makan 50k bca"
     */
    public function quickStore(\Illuminate\Http\Request $request): \Illuminate\Http\JsonResponse
    {
        $input = $request->input('query');
        if (!$input) return response()->json(['error' => 'Input empty'], 422);

        $user = auth()->user();
        
        // 1. Parse Amount
        // Detects: 50k (50.000), 1.5m (1.500.000)
        $amount = 0;
        if (preg_match('/(\d+(?:\.\d+)?)\s*(k|m)/i', $input, $matches)) {
            $val = (float)$matches[1];
            $unit = strtolower($matches[2]);
            $amount = $unit === 'k' ? $val * 1000 : $val * 1000000;
            
            // Remove amount from string to help parsing categories/wallets
            $input = str_replace($matches[0], '', $input);
        }

        if ($amount <= 0) return response()->json(['error' => 'Amount not detected'], 422);

        // 2. Identify Wallet and Category via fuzzy matching
        $words = explode(' ', strtolower(trim($input)));
        
        $category = null;
        $wallet = null;

        foreach ($words as $word) {
            if (empty($word)) continue;

            if (!$category) {
                $category = \App\Models\Category::where('user_id', $user->id)
                    ->where('name', 'LIKE', "%$word%")
                    ->first();
            }

            if (!$wallet) {
                $wallet = \App\Models\Wallet::where('user_id', $user->id)
                    ->where('name', 'LIKE', "%$word%")
                    ->first();
            }
        }

        // Fallback or Error if components missing
        if (!$wallet) return response()->json(['error' => 'Wallet not recognized'], 422);
        if (!$category) return response()->json(['error' => 'Category not recognized'], 422);

        // 3. Atomic Execution
        $transaction = DB::transaction(function () use ($wallet, $category, $amount) {
            $tx = \App\Models\Transaction::create([
                'wallet_id' => $wallet->id,
                'category_id' => $category->id,
                'amount' => $amount,
                'date' => now(),
                'note' => 'Quick Entry'
            ]);

            if ($category->type === 'expense') {
                $wallet->decrement('balance', $amount);
            } else {
                $wallet->increment('balance', $amount);
            }

            return $tx;
        });

        return back()->with('success', "Logged: {$category->name} via {$wallet->name}");
    }

    public function destroy(Transaction $transaction): RedirectResponse
    {
        abort_if($transaction->wallet->user_id !== auth()->id(), 403);

        DB::transaction(function () use ($transaction) {
            $wallet = $transaction->wallet;
            $category = $transaction->category;

            // Revert Wallet Balance
            if ($category->type === 'income') {
                $wallet->decrement('balance', $transaction->amount);
            } else {
                $wallet->increment('balance', $transaction->amount);
            }

            $transaction->delete();
        });

        return back()->with('success', 'Transaction rolled back and balance restored.');
    }
}
