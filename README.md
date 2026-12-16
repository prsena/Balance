# Balance

A minimalist personal budgeting application designed
to make financial planning simple, intuitive, and accessible.

Balance helps users track actual spending, manage monthly
funds, and explore hypothetical financial scenarios without
unnecessary complexity.

## Features

### Monthly Budgeting

- Manage income and expenses
- Distinguish received income from expected income
- Track paid and upcoming expenses
- Automatically calculate current and projected balances
- Carry remaining funds into subsequent months
- Manually override monthly starting balances
- Visualize spending through a donut chart

### What-If Simulator

- Explore hypothetical income and expense adjustments
- Compare original and hypothetical financial forecasts
- Simulate financial outcomes across multiple months
- Keep hypothetical adjustments separate from actual records

### Financial History

- Review monthly financial records
- View annual income and spending summaries
- Compare monthly cash flow through a grouped bar chart
- Navigate directly to previous monthly budgets

### Data Management

- Automatically save records using localStorage
- Export budget records as JSON backups
- Import and restore validated backup files
- Keep financial information on the user's device

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Lucide React
- Recharts
- Vitest

## Getting Started

### Installation

Clone the repository and install dependencies.

    git clone https://github.com/prsena/Balance.git
    cd Balance
    npm install

### Development

Start the development server.

    npm run dev

### Production Build

Generate an optimized production build.

    npm run build

Preview the production build locally.

    npm run preview

## Testing

Balance includes 27 unit tests covering:

- Financial calculations
- Currency precision
- Monthly balance carry-over
- Hypothetical financial projections
- Annual financial summaries
- Budget data validation

Run the test suite:

    npm test

Run tests in watch mode:

    npm run test:watch

Run ESLint:

    npm run lint

## Project Structure

    Balance/
    ├── docs/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   ├── types/
    │   ├── utils/
    │   │   └── __tests__/
    │   ├── App.tsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.tsx
    ├── package.json
    └── README.md

## Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [UI/UX Design](docs/DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/ROADMAP.md)

## Privacy and Data Storage

Balance does not require user authentication or connect
to external financial institutions.

Budget records are stored locally in the browser.
Clearing browser site data may remove saved records.

Users can export and import backups to preserve or
transfer their financial data between devices.

Backup files contain financial information in plain text
and should be stored privately.

Hypothetical scenarios are temporary and do not modify
actual budget records.

## Considerations

Projected balances depend on the financial information
entered by the user.

Months without recorded transactions assume no additional
income or expenses. Automatically carried balances may
include projected funds from earlier months.

## Author

Developed by Princess Sena

- GitHub: [@prsena](https://github.com/prsena)
