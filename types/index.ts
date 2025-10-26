export interface ScannedProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  manufacturer: string;
  modelNumber: string;
  imageUrl: string;
  confidenceScore: number;
  pricing: PricingData;
}

export interface PricingData {
  average: number;
  min: number;
  max: number;
  currency: string;
  sources: PriceSource[];
  lastUpdated: string;
}

export interface PriceSource {
  name: string;
  price: number;
  url: string;
}

export interface NFTMetadata {
  tokenId: string;
  contractAddress: string;
  ownerAddress: string;
  metadataUri: string;
  associatedProductId: string;
  mintTimestamp: string;
}

export interface User {
  walletAddress: string;
  email?: string;
  username?: string;
}

export interface Scan {
  scanId: string;
  userId: string;
  timestamp: string;
  imageUrl: string;
  identifiedProductId: string;
  confidenceScore: number;
}
