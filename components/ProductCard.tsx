'use client';

import { useState } from 'react';
import { CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';
import { NFTMintButton } from './NFTMintButton';
import { PriceChart } from './PriceChart';
import type { ScannedProduct } from '@/types';

interface ProductCardProps {
  product: ScannedProduct;
  variant?: 'default' | 'compact';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const [showPriceChart, setShowPriceChart] = useState(false);

  const confidencePercentage = Math.round(product.confidenceScore * 100);
  const confidenceColor = confidencePercentage >= 90 ? 'text-green-500' : 
                         confidencePercentage >= 70 ? 'text-blue-500' : 'text-red-500';

  if (variant === 'compact') {
    return (
      <div className="bg-gray-800 rounded-lg p-4 shadow-lg">
        <div className="flex items-center space-x-4">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-20 h-20 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h3 className="font-bold text-white">{product.name}</h3>
            <p className="text-sm text-gray-400">{product.manufacturer}</p>
            <p className="text-lg font-bold text-green-500">
              ${product.pricing.average}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <div className="space-y-4">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-64 object-cover rounded-lg"
          />
          
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Confidence Score</span>
              <span className={`text-sm font-bold ${confidenceColor}`}>
                {confidencePercentage}%
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${confidencePercentage}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {product.name}
            </h2>
            <p className="text-gray-300 mb-4">{product.description}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Category</p>
                <p className="text-white font-semibold">{product.category}</p>
              </div>
              <div>
                <p className="text-gray-400">Manufacturer</p>
                <p className="text-white font-semibold">{product.manufacturer}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-400">Model Number</p>
                <p className="text-white font-semibold font-mono">{product.modelNumber}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Pricing</h3>
              <button
                onClick={() => setShowPriceChart(!showPriceChart)}
                className="text-sm text-blue-500 hover:text-blue-400"
              >
                {showPriceChart ? 'Hide Chart' : 'Show Chart'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-gray-400">Min</p>
                <p className="text-lg font-bold text-white">
                  ${product.pricing.min}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Average</p>
                <p className="text-2xl font-bold text-green-500">
                  ${product.pricing.average}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Max</p>
                <p className="text-lg font-bold text-white">
                  ${product.pricing.max}
                </p>
              </div>
            </div>

            {showPriceChart && <PriceChart product={product} />}

            <div className="space-y-2 pt-4 border-t border-gray-700">
              <p className="text-xs text-gray-400 flex items-center space-x-2">
                <ClockIcon className="w-4 h-4" />
                <span>
                  Updated: {new Date(product.pricing.lastUpdated).toLocaleString()}
                </span>
              </p>
              
              <div className="space-y-2">
                <p className="text-sm font-semibold text-white">Price Sources:</p>
                {product.pricing.sources.map((source, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm bg-gray-800 px-3 py-2 rounded"
                  >
                    <span className="text-gray-300">{source.name}</span>
                    <span className="text-white font-semibold">
                      ${source.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <NFTMintButton product={product} />
        </div>
      </div>
    </div>
  );
}
