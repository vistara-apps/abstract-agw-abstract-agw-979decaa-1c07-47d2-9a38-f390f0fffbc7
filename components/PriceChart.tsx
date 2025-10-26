'use client';

import type { ScannedProduct } from '@/types';

interface PriceChartProps {
  product: ScannedProduct;
  variant?: 'historical' | 'comparative';
}

export function PriceChart({ product, variant = 'comparative' }: PriceChartProps) {
  // Mock historical data
  const historicalData = [
    { date: '2024-01', price: 1099 },
    { date: '2024-02', price: 1049 },
    { date: '2024-03', price: 999 },
    { date: '2024-04', price: 979 },
    { date: '2024-05', price: 999 },
  ];

  const maxPrice = Math.max(...product.pricing.sources.map(s => s.price));
  const minPrice = Math.min(...product.pricing.sources.map(s => s.price));

  if (variant === 'historical') {
    const chartMax = Math.max(...historicalData.map(d => d.price));
    const chartMin = Math.min(...historicalData.map(d => d.price));
    const range = chartMax - chartMin;

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-white">Price History</h4>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-end justify-between h-32 space-x-2">
            {historicalData.map((data, index) => {
              const height = ((data.price - chartMin) / range) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center space-y-2">
                  <div className="w-full bg-blue-500 rounded-t" style={{ height: `${height}%` }}>
                    <div className="text-xs text-white text-center pt-1">
                      ${data.price}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{data.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold text-white">Price Comparison</h4>
      <div className="space-y-2">
        {product.pricing.sources.map((source, index) => {
          const percentage = ((source.price - minPrice) / (maxPrice - minPrice)) * 100;
          const isLowest = source.price === minPrice;
          
          return (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">{source.name}</span>
                <span className={`font-semibold ${isLowest ? 'text-green-500' : 'text-white'}`}>
                  ${source.price}
                  {isLowest && ' (Best)'}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${isLowest ? 'bg-green-500' : 'bg-blue-500'}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
