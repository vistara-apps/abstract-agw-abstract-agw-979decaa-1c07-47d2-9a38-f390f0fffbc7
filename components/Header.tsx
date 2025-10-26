'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from './WalletConnect';

export function Header() {
  const { isConnected, address } = useAccount();

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl font-bold text-green-500">📸</div>
            <h1 className="text-xl font-bold text-white">Scan & Price</h1>
          </div>

          <div className="flex items-center space-x-4">
            {isConnected && address && (
              <div className="hidden md:block bg-gray-900 px-4 py-2 rounded-lg">
                <p className="text-sm text-gray-400">Connected</p>
                <p className="text-xs text-green-500 font-mono">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </p>
              </div>
            )}
            <WalletConnect />
          </div>
        </div>
      </div>
    </header>
  );
}
