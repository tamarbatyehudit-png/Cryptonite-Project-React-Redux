import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Coin } from '../types';

interface CoinsState {
    coins: Coin[];
    searchQuery: string;
    loaded: boolean;
}

const initialState: CoinsState = {
    coins: [],
    searchQuery: '',
    loaded: false,
};

const coinsSlice = createSlice({
    name: 'coins',
    initialState,
    reducers: {
        setCoins(state, action: PayloadAction<Coin[]>) {
            state.coins = action.payload;
            state.loaded = true;
        },
        setSearchQuery(state, action: PayloadAction<string>) {
            state.searchQuery = action.payload;
        },
    },
});

export const { setCoins, setSearchQuery } = coinsSlice.actions;
export default coinsSlice.reducer;
