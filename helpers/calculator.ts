export type FrameType = 'oval' | 'rect';
export type PhotoZoneSize = '2m' | '2.5m' | '3m';

export interface ConfigState {
  frame: FrameType;
  size: PhotoZoneSize;
  balloons: boolean;
  balloonDescription: string;
  balloonCount: number;
  flowers: boolean;
  flowerDescription: string;
  flowerCount: number;
  neonText: string;
}

export const PRICES = {
  frame: {
    oval: 1500,
    rect: 1200,
  },
  sizeMultiplier: {
    '2m': 1,
    '2.5m': 1.2,
    '3m': 1.5,
  },
  balloonUnitPrice: 50,
  flowerUnitPrice: 50,
  neonTextPrice: 500,
};

export const calculateTotal = (state: ConfigState): number => {
  let total = PRICES.frame[state.frame] * PRICES.sizeMultiplier[state.size];
  
  if (state.balloons) {
    total += state.balloonCount * PRICES.balloonUnitPrice;
  }
  
  if (state.flowers) {
    total += state.flowerCount * PRICES.flowerUnitPrice;
  }
  
  if (state.neonText.trim()) {
    total += PRICES.neonTextPrice;
  }
  
  return Math.round(total);
};
