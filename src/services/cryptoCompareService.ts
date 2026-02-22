import axios from 'axios';
import type { LivePriceData } from '../types';

const BASE = 'https://min-api.cryptocompare.com/data';

export async function fetchLivePrices(symbols: string[]): Promise<LivePriceData> {
    try {
        const fsyms = symbols.join(',').toUpperCase();
        const response = await axios.get<LivePriceData>(`${BASE}/pricemulti`, {
            params: { fsyms, tsyms: 'USD' },
        });
        return response.data;
    } catch (error) {
        console.error('Failed to fetch live prices:', error);
        throw new Error('Unable to fetch live price data.');
    }
}
