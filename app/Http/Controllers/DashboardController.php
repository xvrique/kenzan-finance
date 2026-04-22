<?php

namespace App\Http\Controllers;

use App\Models\Debt;
use App\Models\Transaction;
use App\Models\Wallet;
use App\Models\Category;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();

        // Total Assets
        $walletBalance = Wallet::where('user_id', $user->id)->sum('balance');

        // Remaining Liabilities Calculation
        $debts = Debt::where('user_id', $user->id)
            ->whereIn('status', ['unpaid', 'partial'])
            ->withSum('payments', 'amount')
            ->get();

        $remainingDebtAmount = $debts->sum(function($debt) {
            return $debt->total_amount - ($debt->payments_sum_amount ?? 0);
        });

        $totalNetWorth = $walletBalance - $remainingDebtAmount;

        // Recent Transactions
        $recentTransactions = Transaction::with(['wallet', 'category'])
            ->whereHas('wallet', function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })
            ->latest('date')
            ->limit(5)
            ->get();

        // Upcoming Debts with Full Payment History
        $upcomingDebts = Debt::where('user_id', $user->id)
            ->whereIn('status', ['unpaid', 'partial'])
            ->withSum('payments', 'amount')
            ->with(['payments' => function($query) {
                $query->latest('date');
            }])
            ->whereNotNull('due_date')
            ->orderBy('due_date', 'asc')
            ->limit(3)
            ->get();

        $monthlyIncome = Transaction::whereHas('category', function ($query) {
                $query->where('type', 'income');
            })
            ->whereHas('wallet', function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })
            ->whereMonth('date', now()->month)
            ->whereYear('date', now()->year)
            ->sum('amount');

        $monthlyExpense = Transaction::whereHas('category', function ($query) {
                $query->where('type', 'expense');
            })
            ->whereHas('wallet', function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })
            ->whereMonth('date', now()->month)
            ->whereYear('date', now()->year)
            ->sum('amount');

        return Inertia::render('Dashboard', [
            'totalBalance' => (float) $walletBalance,
            'totalNetWorth' => (float) $totalNetWorth,
            'recentTransactions' => $recentTransactions,
            'debts' => $upcomingDebts,
            'debtAmount' => (float) $remainingDebtAmount,
            'monthlyIncome' => (float) $monthlyIncome,
            'monthlyExpense' => (float) $monthlyExpense,
            'wallets' => Wallet::where('user_id', $user->id)->get(),
            'categories' => Category::where('user_id', $user->id)->get(),
        ]);
    }
}
