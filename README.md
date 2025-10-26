# Scan & Price - Abstract AGW dApp

Uncover the value of any item with a snap. An app that scans any physical item using the device's camera, identifies it, aggregates real-time pricing data, and offers tokenized ownership via NFTs on the Abstract Testnet.

## Features

- **Visual Item Identification**: Advanced image recognition to precisely identify scanned physical items
- **Real-time Multi-Source Pricing**: Aggregates current market prices from various reliable online sources
- **Comparative Pricing & Market Insights**: Historical price trends and market analysis
- **Tokenized Ownership (NFT Minting)**: Mint NFTs representing physical assets on Abstract Testnet

## Tech Stack

- **Frontend**: Next.js 15 with App Router, React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW) with social login
- **Smart Contracts**: Wagmi v2, Viem v2
- **Styling**: Tailwind CSS (standard classes only)
- **State Management**: React Query, AbstractWalletProvider

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet (AGW) for seamless user onboarding:

- **Social Login**: Google, Apple, email/password, passkeys
- **Gasless Transactions**: Account abstraction with relayer
- **Cross-Application**: Wallet works across all Abstract apps
- **Smart Contract Wallet**: Native account abstraction

## Usage

1. **Connect Wallet**: Click "Connect AGW" and choose your preferred login method
2. **Scan Item**: Use camera or upload image to identify items
3. **View Pricing**: See real-time prices from multiple sources
4. **Mint NFT**: Create tokenized ownership proof on Abstract blockchain

## Network Details

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Building for Production

```bash
npm run build
npm start
```

## Architecture

- **App Router**: Next.js 15 with server and client components
- **Providers**: AbstractWalletProvider wraps the entire app
- **Hooks**: Standard Wagmi hooks (useAccount, useConnect, useWriteContract)
- **Components**: Modular, reusable components with TypeScript
- **Styling**: Tailwind CSS with standard utility classes only

## Scaling Considerations

Built to scale to 100M+ users:

- React Query for efficient data caching
- Dynamic imports for code splitting
- Proper error boundaries and loading states
- SEO optimization with Next.js metadata
- CDN-ready static assets

## License

MIT

## Support

For issues and questions:
- Abstract Docs: https://docs.abs.xyz
- Abstract Discord: https://discord.gg/abstractchain
