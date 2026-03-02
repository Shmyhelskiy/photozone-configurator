export type FrameType = 'oval' | 'rect' | 'square';
export type PhotoZoneSize = '2m' | '2.5m' | '3m';

export interface ConfigState {
  frame: FrameType;
  size: PhotoZoneSize;
  balloons: boolean;
  balloonColor: string;
  flowers: boolean;
  flowerColor: string;
  neonText: string;
}

export const PRICES = {
  frame: {
    oval: 1500,
    rect: 1200,
    square: 1300,
  },
  sizeMultiplier: {
    '2m': 1,
    '2.5m': 1.2,
    '3m': 1.5,
  },
  balloons: 800,
  flowers: 1200,
  neonTextPrice: 500,
};

export const calculateTotal = (state: ConfigState): number => {
  let total = PRICES.frame[state.frame] * PRICES.sizeMultiplier[state.size];
  
  if (state.balloons) total += PRICES.balloons;
  if (state.flowers) total += PRICES.flowers;
  if (state.neonText.trim()) total += PRICES.neonTextPrice;
  
  return Math.round(total);
};
