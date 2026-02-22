export interface Coin {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
    market_cap: number;
    total_volume: number;
    price_change_percentage_24h: number;
}

export interface SelectedCoin {
    id: string;
    symbol: string;
    name: string;
    image: string;
}

export interface CoinDetail {
    id: string;
    symbol: string;
    name: string;
    image: { thumb: string; small: string; large: string };
    market_data: {
        current_price: { usd: number; eur: number; ils: number };
        market_cap: { usd: number };
        total_volume: { usd: number };
        price_change_percentage_30d_in_currency: { usd: number };
        price_change_percentage_60d_in_currency: { usd: number };
        price_change_percentage_200d_in_currency: { usd: number };
    };
}

export interface LivePriceData {
    [symbol: string]: { USD: number };
}

export interface ChartDataPoint {
    time: string;
    [coinSymbol: string]: number | string;
}

export interface AIRecommendation {
    verdict: 'BUY' | 'DO NOT BUY';
    explanation: string;
}
