<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Carbon\Carbon;

class AnalyticsController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();
        $startOfMonth = Carbon::now()->startOfMonth()->toDateString();
        $endOfMonth = Carbon::now()->endOfMonth()->toDateString();
        $last30Days = Carbon::now()->subDays(30)->toDateString();

        // 1. Total Income vs Expenses (Current Month)
        $monthStats = Transaction::join('wallets', 'transactions.wallet_id', '=', 'wallets.id')
            ->join('categories', 'transactions.category_id', '=', 'categories.id')
            ->where('wallets.user_id', $user->id)
            ->whereBetween('transactions.date', [$startOfMonth, $endOfMonth])
            ->selectRaw('categories.type, SUM(transactions.amount) as total')
            ->groupBy('categories.type')
            ->get()
            ->pluck('total', 'type');

        // 2. Spending by Category (Current Month)
        $spendingByCategory = Transaction::join('wallets', 'transactions.wallet_id', '=', 'wallets.id')
            ->join('categories', 'transactions.category_id', '=', 'categories.id')
            ->where('wallets.user_id', $user->id)
            ->where('categories.type', 'expense')
            ->whereBetween('transactions.date', [$startOfMonth, $endOfMonth])
            ->selectRaw('categories.name, SUM(transactions.amount) as value')
            ->groupBy('categories.name')
            ->orderByDesc('value')
            ->get();

        // 3. Cashflow Trend (Last 30 Days)
        // Fixed for PostgreSQL: use cast or just the column since it's already a date
        $cashflowTrend = Transaction::join('wallets', 'transactions.wallet_id', '=', 'wallets.id')
            ->join('categories', 'transactions.category_id', '=', 'categories.id')
            ->where('wallets.user_id', $user->id)
            ->where('transactions.date', '>=', $last30Days)
            ->selectRaw("transactions.date, 
                         SUM(CASE WHEN categories.type = 'income' THEN transactions.amount ELSE 0 END) as income,
                         SUM(CASE WHEN categories.type = 'expense' THEN transactions.amount ELSE 0 END) as expense")
            ->groupBy('transactions.date')
            ->orderBy('transactions.date')
            ->get()
            ->map(function ($item) {
                return [
                    'date' => Carbon::parse($item->date)->format('d M'),
                    'income' => (float)$item->income,
                    'expense' => (float)$item->expense,
                ];
            });

        // 4. Total Insights
        $totalBalance = $user->wallets()->sum('balance');
        
        // Better logic for total debt:
        $allDebts = $user->debts()->get();
        $totalDebtPrincipal = (float)$allDebts->sum('total_amount');
        
        $totalDebtPaid = (float)\App\Models\DebtPayment::join('debts', 'debt_payments.debt_id', '=', 'debts.id')
            ->where('debts.user_id', $user->id)
            ->sum('debt_payments.amount');
            
        $outstandingDebt = $totalDebtPrincipal - $totalDebtPaid;

        $highestCategory = $spendingByCategory->first();

        $totalSpendLast30 = Transaction::join('wallets', 'transactions.wallet_id', '=', 'wallets.id')
            ->join('categories', 'transactions.category_id', '=', 'categories.id')
            ->where('wallets.user_id', $user->id)
            ->where('categories.type', 'expense')
            ->where('transactions.date', '>=', $last30Days)
            ->sum('transactions.amount');
            
        $avgDailySpend = $totalSpendLast30 / 30;

        return Inertia::render('Analytics/Index', [
            'stats' => [
                'income' => (float)($monthStats['income'] ?? 0),
                'expense' => (float)($monthStats['expense'] ?? 0),
                'highestCategory' => $highestCategory ? $highestCategory->name : 'N/A',
                'highestAmount' => $highestCategory ? (float)$highestCategory->value : 0,
                'avgDailySpend' => (float)$avgDailySpend,
                'totalBalance' => (float)$totalBalance,
                'totalDebt' => (float)$outstandingDebt,
                'netWorth' => (float)($totalBalance - $outstandingDebt),
            ],
            'spendingByCategory' => $spendingByCategory->map(fn($item) => [
                'name' => $item->name,
                'value' => (float)$item->value
            ]),
            'cashflowTrend' => $cashflowTrend,
            'debts' => $user->debts()->with('payments')->latest()->get(),
            'wallets' => $user->wallets()->get(),
        ]);
    }
}
