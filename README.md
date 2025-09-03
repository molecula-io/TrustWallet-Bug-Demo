# WalletConnect Tron Demo

A demo component for integrating WalletConnect with the Tron blockchain in a React application with full TypeScript support.

## Features

- 🔗 Connect to Tron wallets via WalletConnect
- ✍️ Message signing ("Hello World")
- 🔍 Signature verification via TronWeb
- 🎨 Beautiful UI with Tailwind CSS

## How to run locally

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation and Setup

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd wallet-connect-tron-demo
   ```
3. Install dependencies:
   ```bash
   # Using npm
   npm install
   
   # Or using yarn
   yarn install
   ```

### Development

Start the development server:
```bash
# Using npm
npm start

# Or using yarn
yarn start
```

The application will open in your browser at `http://localhost:3000`. The page will automatically reload when you make changes to the source code.

### Build for Production

To create a production build:
```bash
# Using npm
npm run build

# Or using yarn
yarn build
```

The build artifacts will be stored in the `build/` directory.

### Testing

Run the test suite:
```bash
# Using npm
npm test

# Or using yarn
yarn test
```

## Project Structure

```
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── public/
│   └── index.html           # HTML template
└── src/
    ├── index.tsx            # React entry point (TypeScript)
    ├── App.tsx              # Main application component (TypeScript)
    ├── index.css            # Tailwind CSS imports
    ├── types/
    │   └── walletconnect.ts # Types for WalletConnect integration
    └── components/
        └── WalletConnectDemo.tsx  # Main demo component (TypeScript)
```

## Dependencies

- `react` - React library
- `@walletconnect/modal` - WalletConnect modal window
- `@walletconnect/universal-provider` - WalletConnect provider
- `tronweb` - Tron blockchain SDK
- `tailwindcss` - CSS framework for styling
- `typescript` - TypeScript compiler
- `@types/react` - Types for React
- `@types/react-dom` - Types for ReactDOM
- `@types/node` - Types for Node.js

## Usage

1. Click the "Connect WalletConnect" button
2. Scan the QR code with a compatible Tron wallet
3. Confirm the connection in your wallet
4. The component will automatically sign the "Hello World" message
5. Check the signature verification result

## Compatible Wallets

- TronLink
- Klever Wallet
- BitKeep
- Trust Wallet
- And other wallets with WalletConnect support

## Notes

- Uses Tron Mainnet
- Project ID is already configured for demo
- All operations are logged to the browser console
