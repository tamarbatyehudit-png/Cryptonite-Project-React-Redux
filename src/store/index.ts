import { configureStore } from '@reduxjs/toolkit';
import coinsReducer from './coinsSlice';
import selectedCoinsReducer from './selectedCoinsSlice';

export const store = configureStore({
    reducer: {
        coins: coinsReducer,
        selectedCoins: selectedCoinsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
