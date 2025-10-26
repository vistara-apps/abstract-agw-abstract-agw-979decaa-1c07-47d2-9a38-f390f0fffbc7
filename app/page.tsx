'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from '@/components/WalletConnect';
import { ScanInterface } from '@/components/ScanInterface';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {!isConnected ? (
          <div className="max-w-2xl w-full text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-white">
                Scan & Price
              </h1>
              <p className="text-xl text-gray-300">
                Uncover the value of any item with a snap
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-8 shadow-xl space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white">
                  Get Started
                </h2>
                <p className="text-gray-300">
                  Connect your Abstract Global Wallet to start scanning items, checking prices, and minting NFTs.
                </p>
              </div>

              <WalletConnect />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-700">
                <div className="space-y-2">
                  <div className="text-green-500 text-3xl font-bold">📸</div>
                  <h3 className="font-bold text-white">Scan Items</h3>
                  <p className="text-sm text-gray-400">
                    Use your camera to identify any physical item
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-blue-500 text-3xl font-bold">💰</div>
                  <h3 className="font-bold text-white">Get Prices</h3>
                  <p className="text-sm text-gray-400">
                    Real-time pricing from multiple sources
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-red-500 text-3xl font-bold">🎨</div>
                  <h3 className="font-bold text-white">Mint NFTs</h3>
                  <p className="text-sm text-gray-400">
                    Tokenize ownership on Abstract blockchain
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <ScanInterface />
        )}
      </main>

      <Footer />
    </div>
  );
}
