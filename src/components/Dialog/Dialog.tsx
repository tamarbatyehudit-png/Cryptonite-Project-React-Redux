import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import type { SelectedCoin } from '../../types';
import './Dialog.css';

interface DialogProps {
    newCoin: SelectedCoin;
    onConfirm: (removeId: string) => void;
    onCancel: () => void;
    selectedRemoveId: string;
    onSelectRemove: (id: string) => void;
}

export default function Dialog({ newCoin, onConfirm, onCancel, selectedRemoveId, onSelectRemove }: DialogProps) {
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selectedCoins);
    const dialogRef = useRef<HTMLDivElement>(null);

    // Trap Escape key
    useEffect(() => {
        function handleKey(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
            }
        }
        document.addEventListener('keydown', handleKey, true);
        return () => document.removeEventListener('keydown', handleKey, true);
    }, []);

    function handleOverlayClick(e: React.MouseEvent) {
        // Prevent dismissal by clicking outside
        e.stopPropagation();
    }

    return (
        <div className="dialog-overlay" onClick={handleOverlayClick}>
            <div className="dialog-box" ref={dialogRef} role="dialog" aria-modal="true">
                <div className="dialog-header">
                    <span className="dialog-label">SELECTION LIMIT REACHED</span>
                </div>
                <p className="dialog-body">
                    Maximum of 5 coins selected. Remove one to add <strong>{newCoin.name}</strong>.
                </p>
                <ul className="dialog-coin-list">
                    {selectedCoins.map(coin => (
                        <li key={coin.id} className={`dialog-coin-item ${selectedRemoveId === coin.id ? 'selected' : ''}`}>
                            <label>
                                <input
                                    type="radio"
                                    name="remove-coin"
                                    value={coin.id}
                                    checked={selectedRemoveId === coin.id}
                                    onChange={() => onSelectRemove(coin.id)}
                                />
                                <img src={coin.image} alt={coin.name} className="dialog-coin-img" />
                                <span className="dialog-coin-name">{coin.name}</span>
                                <span className="dialog-coin-symbol">{coin.symbol.toUpperCase()}</span>
                            </label>
                        </li>
                    ))}
                </ul>
                <div className="dialog-actions">
                    <button
                        className="dialog-btn dialog-btn-cancel"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        className="dialog-btn dialog-btn-confirm"
                        onClick={() => onConfirm(selectedRemoveId)}
                        disabled={!selectedRemoveId}
                    >
                        Replace
                    </button>
                </div>
            </div>
        </div>
    );
}
