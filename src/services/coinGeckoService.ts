import axios from 'axios';
import type { Coin, CoinDetail } from '../types';

const BASE = 'https://api.coingecko.com/api/v3';

export async function fetchTopCoins(): Promise<Coin[]> {
    try {
        const response = await axios.get<Coin[]>(`${BASE}/coins/markets`, {
            params: {
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 100,
                page: 1,
                sparkline: false,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Failed to fetch coins:', error);
        throw new Error('Unable to load coin data. Please try again later.');
    }
}

export async function fetchCoinDetail(coinId: string): Promise<CoinDetail> {
    try {
        const response = await axios.get<CoinDetail>(`${BASE}/coins/${coinId}`, {
            params: {
                localization: false,
                tickers: false,
                market_data: true,
                community_data: false,
                developer_data: false,
            },
        });
        return response.data;
    } catch (error) {
        console.error(`Failed to fetch coin detail for ${coinId}:`, error);
        throw new Error('Unable to load coin details. Please try again later.');
    }
}

export async function fetchCoinForAI(coinId: string): Promise<CoinDetail> {
    try {
        const response = await axios.get<CoinDetail>(`${BASE}/coins/${coinId}`, {
            params: { market_data: true },
        });
        return response.data;
    } catch (error) {
        console.error(`Failed to fetch AI data for ${coinId}:`, error);
        throw new Error('Unable to load coin data for AI analysis.');
    }
}
