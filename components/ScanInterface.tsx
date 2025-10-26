'use client';

import { useState } from 'react';
import { CameraIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { ProductCard } from './ProductCard';
import { ScanButton } from './ScanButton';
import type { ScannedProduct } from '@/types';

export function ScanInterface() {
  const [scannedProduct, setScannedProduct] = useState<ScannedProduct | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  const handleScan = async () => {
    setIsScanning(true);
    setScanError(null);
    
    try {
      // Simulate camera scan and product identification
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock product data
      const mockProduct: ScannedProduct = {
        id: 'prod-' + Date.now(),
        name: 'Apple iPhone 15 Pro',
        description: 'Latest flagship smartphone with A17 Pro chip',
        category: 'Electronics',
        manufacturer: 'Apple Inc.',
        modelNumber: 'MTUW3LL/A',
        imageUrl: 'https://via.placeholder.com/400x400?text=iPhone+15+Pro',
        confidenceScore: 0.95,
        pricing: {
          average: 999,
          min: 949,
          max: 1099,
          currency: 'USD',
          sources: [
            { name: 'Amazon', price: 999, url: '#' },
            { name: 'Best Buy', price: 1049, url: '#' },
            { name: 'Apple Store', price: 999, url: '#' },
          ],
          lastUpdated: new Date().toISOString(),
        },
      };
      
      setScannedProduct(mockProduct);
    } catch (error) {
      console.error('Scan error:', error);
      setScanError('Failed to scan item. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    setScanError(null);

    try {
      // Simulate image processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock product data
      const mockProduct: ScannedProduct = {
        id: 'prod-' + Date.now(),
        name: 'Sony WH-1000XM5',
        description: 'Premium noise-canceling wireless headphones',
        category: 'Audio',
        manufacturer: 'Sony',
        modelNumber: 'WH1000XM5/B',
        imageUrl: 'https://via.placeholder.com/400x400?text=Sony+Headphones',
        confidenceScore: 0.92,
        pricing: {
          average: 349,
          min: 329,
          max: 399,
          currency: 'USD',
          sources: [
            { name: 'Amazon', price: 349, url: '#' },
            { name: 'Best Buy', price: 379, url: '#' },
            { name: 'Sony Store', price: 399, url: '#' },
          ],
          lastUpdated: new Date().toISOString(),
        },
      };
      
      setScannedProduct(mockProduct);
    } catch (error) {
      console.error('Upload error:', error);
      setScanError('Failed to process image. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-4xl w-full space-y-8">
      {!scannedProduct && !isScanning && (
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold text-white">
            Ready to Scan
          </h2>
          <p className="text-gray-300">
            Take a photo or upload an image to identify items and get pricing
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <ScanButton
              onClick={handleScan}
              icon={<CameraIcon className="w-8 h-8" />}
              label="Take Photo"
              variant="primary"
            />

            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl flex flex-col items-center space-y-2">
                <PhotoIcon className="w-8 h-8" />
                <span>Upload Image</span>
              </div>
            </label>
          </div>

          {scanError && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 px-4 py-3 rounded-lg">
              {scanError}
            </div>
          )}
        </div>
      )}

      {isScanning && (
        <div className="bg-gray-800 rounded-lg p-12 text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500 mx-auto"></div>
          <p className="text-xl text-white">Identifying item...</p>
          <p className="text-gray-400">Please wait while we analyze the image</p>
        </div>
      )}

      {scannedProduct && !isScanning && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Scan Results</h2>
            <button
              onClick={() => setScannedProduct(null)}
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              New Scan
            </button>
          </div>
          
          <ProductCard product={scannedProduct} />
        </div>
      )}
    </div>
  );
}
