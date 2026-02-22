import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { Coin, SelectedCoin } from '../../types';
import type { RootState } from '../../store';
import { addCoin, removeCoin, replaceCoin } from '../../store/selectedCoinsSlice';
import Toggle from '../Toggle/Toggle';
import MoreInfo from '../MoreInfo/MoreInfo';
import Dialog from '../Dialog/Dialog';
import './CoinCard.css';

interface CoinCardProps {
    coin: Coin;
}

export default function CoinCard({ coin }: CoinCardProps) {
    const dispatch = useDispatch();
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selectedCoins);
    const isSelected = selectedCoins.some(c => c.id === coin.id);
    const [showDialog, setShowDialog] = useState(false);
    const [pendingCoin, setPendingCoin] = useState<SelectedCoin | null>(null);
    const [removeId, setRemoveId] = useState('');

    function handleToggle() {
        if (isSelected) {
            dispatch(removeCoin(coin.id));
            return;
        }
        const newCoin: SelectedCoin = { id: coin.id, symbol: coin.symbol, name: coin.name, image: coin.image };
        if (selectedCoins.length >= 5) {
            setPendingCoin(newCoin);
            // Pre-select the first coin so the Replace button is usable immediately
            setRemoveId(selectedCoins[0].id);
            setShowDialog(true);
        } else {
            dispatch(addCoin(newCoin));
        }
    }

    function handleDialogConfirm(removeId: string) {
        if (pendingCoin && removeId) {
            dispatch(replaceCoin({ removeId, add: pendingCoin }));
        }
        setShowDialog(false);
        setPendingCoin(null);
    }

    function handleDialogCancel() {
        setShowDialog(false);
        setPendingCoin(null);
    }

    const priceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: coin.current_price < 1 ? 6 : 2,
    }).format(coin.current_price);

    const change24h = coin.price_change_percentage_24h;

    return (
        <>
            <div className={`coin-card ${isSelected ? 'selected' : ''}`}>
                <div className="coin-card-header">
                    <img className="coin-icon" src={coin.image} alt={coin.name} />
                    <div className="coin-identity">
                        <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
                        <span className="coin-name">{coin.name}</span>
                    </div>
                    <Toggle id={`toggle-${coin.id}`} checked={isSelected} onChange={handleToggle} />
                </div>
                <div className="coin-price-row">
                    <span className="coin-price">{priceFormatted}</span>
                    <span className={`coin-change ${change24h >= 0 ? 'positive' : 'negative'}`}>
                        {change24h >= 0 ? '+' : ''}{change24h?.toFixed(2)}%
                    </span>
                </div>
                <MoreInfo coinId={coin.id} />
            </div>

            {showDialog && pendingCoin && (
                <Dialog
                    newCoin={pendingCoin}
                    onConfirm={handleDialogConfirm}
                    onCancel={handleDialogCancel}
                    selectedRemoveId={removeId}
                    onSelectRemove={setRemoveId}
                />
            )}
        </>
    );
}
