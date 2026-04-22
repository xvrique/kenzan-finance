# Kenzan Finance: The Art of Wealth Control

Kenzan Finance is a premium wealth management and personal finance platform designed for clarity, precision, and discipline. Built on a philosophy of minimalist aesthetics and high-density data visualization, the platform empowers users to monitor their assets, liabilities, and transactions with an interface that feels calm and purposeful.

![Kenzan Finance Platform Preview](public/assets/images/kenzan-hero-readme.png)

## Core Philosophy
The platform is built on the principle of "Discipline through Design." We believe that financial management should not be a source of stress, but a practice of clarity. Every element of the interface—from the serif typography to the intentional use of empty space—is crafted to encourage a methodical approach to wealth control.

## Key Features
- Strategic KPI Matrix: Real-time monitoring of Net Worth, Cash Balance, and Debt ratios with luxury-grade visualization.
- High-Density Ledger: A professional-grade transaction management system designed for rapid scanning and precision.
- Managed Accounts: Unified tracking of diverse financial wallets and managed accounts.
- Debt Management: Intuitive tracking of liabilities and upcoming obligations.
- Financial Insights: Advanced analytics and trend visualization to inform long-term wealth strategy.

## Technology Stack
- Framework: Laravel 12
- Frontend: React with TypeScript
- Client-side Routing: Inertia.js
- Styling: Tailwind CSS
- Animations: Framer Motion
- Database: PostgreSQL

## Installation

### Prerequisites
- PHP 8.2 or higher
- Node.js and NPM
- PostgreSQL

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/xvrique/kenzan-finance.git
   cd kenzan-finance
   ```

2. Install PHP dependencies:
   ```bash
   composer install
   ```

3. Install JavaScript dependencies:
   ```bash
   npm install
   ```

4. Configure environment:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

5. Run migrations:
   ```bash
   php artisan migrate
   ```

6. Start the development environment:
   ```bash
   npm run dev
   ```

## Design Aesthetics
Kenzan Finance utilizes a "Luxury-Minimalist" design system characterized by:
- Typography: Playfair Display for headings and Inter/Geist for data.
- Color Palette: Deep Navy (#1a2b4b), Terracotta Accents (#b24a31), and Cream Backgrounds (#f8f5f2).
- Layout: Bento-style KPI grids and high-density financial tables.

## License
The Kenzan Finance platform is open-sourced software licensed under the MIT license.
