# Simple Product Shop

## Overview
The Simple Product Shop is a React-based e-commerce application built with TypeScript, Vite, and Tailwind CSS. It features a shopping cart, product catalog, and discount strategies, adhering to clean code principles and modular design.

## Features
- **Product Catalog**: Browse products with detailed information.
- **Shopping Cart**: Add, remove, and update product quantities.
- **Discounts**: Bulk and order-based discounts.
- **Responsive Design**: Optimized for various screen sizes.
- **Testing**: Comprehensive unit and integration tests using Vitest.

## Tech Stack
- **Frontend**: React, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Testing**: Vitest, React Testing Library
- **Linting**: ESLint with SonarJS rules

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd simple-product-shop
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```

## Usage
1. Start the development server:
   ```bash
   pnpm dev
   ```
2. Open your browser and navigate to `http://localhost:5173`.

## Testing
Run the test suite:
```bash
pnpm test
```

## Linting
Check for linting errors:
```bash
pnpm lint
```

## Project Structure
- **src/**: Contains the application source code.
  - **context/**: State management (e.g., `CartContext`).
  - **features/**: Feature-specific components (e.g., `shopping-cart`, `product-catalog`).
  - **shared/**: Shared utilities, constants, and types.
- **test/**: Test setup and utilities.

## Contributing
1. Fork the repository.
2. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git commit -m "Add your message here"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a pull request.

## License
This project is licensed under the MIT License. See the LICENSE file for details.
