import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { setCoins } from '../../store/coinsSlice';
import { fetchTopCoins } from '../../services/coinGeckoService';
import CoinCard from '../../components/CoinCard/CoinCard';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import './Home.css';
import { useState } from 'react';

export default function Home() {
    const dispatch = useDispatch();
    const { coins, loaded, searchQuery } = useSelector((state: RootState) => state.coins);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (loaded) return;
        setLoading(true);
        setError(null);
        fetchTopCoins()
            .then(data => dispatch(setCoins(data)))
            .catch(err => setError(err instanceof Error ? err.message : 'Failed to load coins.'))
            .finally(() => setLoading(false));
    }, [loaded, dispatch]);

    const filtered = useMemo(() => {
        if (!searchQuery.trim()) return coins;
        const q = searchQuery.toLowerCase();
        return coins.filter(
            c => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
        );
    }, [coins, searchQuery]);

    return (
        <div className="home-page">
            <HeroBanner />
            <div className="home-content">
                {loading && (
                    <div className="home-status">
                        <span className="home-status-text">Loading market data...</span>
                    </div>
                )}
                {error && (
                    <div className="home-status">
                        <span className="home-error">{error}</span>
                    </div>
                )}
                {!loading && !error && searchQuery && filtered.length === 0 && (
                    <div className="home-status">
                        <span className="home-status-text">No coins matching "{searchQuery}"</span>
                    </div>
                )}
                {!loading && filtered.length > 0 && (
                    <>
                        <div className="home-header-row">
                            <span className="home-count">
                                {searchQuery ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''}` : 'TOP 100 COINS'}
                            </span>
                        </div>
                        <div className="coin-grid">
                            {filtered.map(coin => (
                                <CoinCard key={coin.id} coin={coin} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
