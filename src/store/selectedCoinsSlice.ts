import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { SelectedCoin } from '../types';

const STORAGE_KEY = 'cryptonite_selected_coins';

function loadFromStorage(): SelectedCoin[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveToStorage(coins: SelectedCoin[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(coins));
    } catch {
        // storage not available
    }
}

interface SelectedCoinsState {
    selectedCoins: SelectedCoin[];
}

const initialState: SelectedCoinsState = {
    selectedCoins: loadFromStorage(),
};

const selectedCoinsSlice = createSlice({
    name: 'selectedCoins',
    initialState,
    reducers: {
        addCoin(state, action: PayloadAction<SelectedCoin>) {
            if (state.selectedCoins.length < 5 && !state.selectedCoins.find(c => c.id === action.payload.id)) {
                state.selectedCoins.push(action.payload);
                saveToStorage(state.selectedCoins);
            }
        },
        removeCoin(state, action: PayloadAction<string>) {
            state.selectedCoins = state.selectedCoins.filter(c => c.id !== action.payload);
            saveToStorage(state.selectedCoins);
        },
        replaceCoin(state, action: PayloadAction<{ removeId: string; add: SelectedCoin }>) {
            state.selectedCoins = state.selectedCoins.filter(c => c.id !== action.payload.removeId);
            state.selectedCoins.push(action.payload.add);
            saveToStorage(state.selectedCoins);
        },
    },
});

export const { addCoin, removeCoin, replaceCoin } = selectedCoinsSlice.actions;
export default selectedCoinsSlice.reducer;
