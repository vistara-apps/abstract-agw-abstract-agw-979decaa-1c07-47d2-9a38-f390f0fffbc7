'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import type { ScannedProduct } from '@/types';

interface NFTMintButtonProps {
  product: ScannedProduct;
  variant?: 'primary' | 'minted' | 'disabled';
}

export function NFTMintButton({ product, variant = 'primary' }: NFTMintButtonProps) {
  const { address } = useAccount();
  const [isMinting, setIsMinting] = useState(false);
  const [mintError, setMintError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const { writeContract } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash as `0x${string}` | undefined,
  });

  const handleMint = async () => {
    if (!address) {
      setMintError('Please connect your wallet first');
      return;
    }

    setIsMinting(true);
    setMintError(null);

    try {
      // Mock NFT contract interaction
      // In production, replace with actual contract address and ABI
      const mockContractAddress = '0x1234567890123456789012345678901234567890';
      
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock transaction hash
      const mockTxHash = '0x' + Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      
      setTxHash(mockTxHash);
      
      // Note: In production, use writeContract like this:
      // writeContract({
      //   address: mockContractAddress,
      //   abi: NFT_ABI,
      //   functionName: 'mint',
      //   args: [address, product.id, product.name],
      // });
      
    } catch (error) {
      console.error('Minting error:', error);
      setMintError('Failed to mint NFT. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  if (isSuccess && txHash) {
    return (
      <div className="bg-green-500 bg-opacity-20 border border-green-500 rounded-lg p-4 space-y-3">
        <div className="flex items-center space-x-2 text-green-500">
          <CheckCircleIcon className="w-6 h-6" />
          <span className="font-bold">NFT Minted Successfully!</span>
        </div>
        <a
          href={`https://explorer.testnet.abs.xyz/tx/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-sm text-blue-500 hover:text-blue-400 break-all"
        >
          View on Abstract Explorer →
        </a>
      </div>
    );
  }

  if (variant === 'minted') {
    return (
      <button
        disabled
        className="w-full bg-gray-700 text-gray-400 px-6 py-4 rounded-lg font-semibold cursor-not-allowed flex items-center justify-center space-x-2"
      >
        <CheckCircleIcon className="w-5 h-5" />
        <span>Already Minted</span>
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleMint}
        disabled={isMinting || isConfirming || variant === 'disabled'}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isMinting || isConfirming ? (
          <span className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>{isConfirming ? 'Confirming...' : 'Minting NFT...'}</span>
          </span>
        ) : (
          'Mint NFT for this Item'
        )}
      </button>

      {mintError && (
        <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 px-4 py-3 rounded-lg flex items-center space-x-2">
          <XCircleIcon className="w-5 h-5" />
          <span className="text-sm">{mintError}</span>
        </div>
      )}

      {txHash && !isSuccess && (
        <div className="bg-blue-500 bg-opacity-20 border border-blue-500 text-blue-500 px-4 py-3 rounded-lg">
          <p className="text-sm">Transaction submitted. Waiting for confirmation...</p>
          <a
            href={`https://explorer.testnet.abs.xyz/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:underline break-all"
          >
            {txHash}
          </a>
        </div>
      )}

      <p className="text-xs text-gray-400 text-center">
        Minting creates a verifiable NFT representing ownership of this item on Abstract Testnet
      </p>
    </div>
  );
}
