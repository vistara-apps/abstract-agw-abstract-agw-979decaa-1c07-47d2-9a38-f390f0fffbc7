'use client';

import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

interface TransactionStatusProps {
  variant: 'pending' | 'confirmed' | 'failed' | 'success';
  txHash?: string;
  message?: string;
}

export function TransactionStatus({ variant, txHash, message }: TransactionStatusProps) {
  const variants = {
    pending: {
      icon: <ClockIcon className="w-6 h-6" />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
      borderColor: 'border-blue-500',
      title: 'Transaction Pending',
    },
    confirmed: {
      icon: <CheckCircleIcon className="w-6 h-6" />,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
      borderColor: 'border-green-500',
      title: 'Transaction Confirmed',
    },
    success: {
      icon: <CheckCircleIcon className="w-6 h-6" />,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
      borderColor: 'border-green-500',
      title: 'Success',
    },
    failed: {
      icon: <XCircleIcon className="w-6 h-6" />,
      color: 'text-red-500',
      bgColor: 'bg-red-500',
      borderColor: 'border-red-500',
      title: 'Transaction Failed',
    },
  };

  const config = variants[variant];

  return (
    <div className={`${config.bgColor} bg-opacity-20 border ${config.borderColor} rounded-lg p-4 space-y-3`}>
      <div className={`flex items-center space-x-2 ${config.color}`}>
        {config.icon}
        <span className="font-bold">{config.title}</span>
      </div>
      
      {message && (
        <p className="text-sm text-white">{message}</p>
      )}
      
      {txHash && (
        <a
          href={`https://explorer.testnet.abs.xyz/tx/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-sm text-blue-500 hover:text-blue-400 break-all"
        >
          View on Abstract Explorer →
        </a>
      )}
    </div>
  );
}
