import { useState } from 'react';
import { fetchCoinDetail } from '../../services/coinGeckoService';
import './MoreInfo.css';

interface MoreInfoProps {
    coinId: string;
}

interface Prices {
    usd: number;
    eur: number;
    ils: number;
}

export default function MoreInfo({ coinId }: MoreInfoProps) {
    const [open, setOpen] = useState(false);
    const [prices, setPrices] = useState<Prices | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleToggle() {
        if (open) {
            setOpen(false);
            return;
        }
        if (prices) {
            setOpen(true);
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const detail = await fetchCoinDetail(coinId);
            setPrices({
                usd: detail.market_data.current_price.usd,
                eur: detail.market_data.current_price.eur,
                ils: detail.market_data.current_price.ils,
            });
            setOpen(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load prices.');
        } finally {
            setLoading(false);
        }
    }

    function formatPrice(value: number, locale: string, currency: string) {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency,
            maximumFractionDigits: value < 1 ? 6 : 2,
        }).format(value);
    }

    return (
        <div className="more-info">
            <button className="more-info-btn" onClick={handleToggle} disabled={loading}>
                {loading ? 'Loading...' : open ? 'Close' : 'More Info'}
            </button>
            {error && <p className="more-info-error">{error}</p>}
            <div className={`more-info-panel ${open ? 'open' : ''}`}>
                {prices && (
                    <ul className="price-list">
                        <li>
                            <span className="price-currency">USD</span>
                            <span className="price-value">{formatPrice(prices.usd, 'en-US', 'USD')}</span>
                        </li>
                        <li>
                            <span className="price-currency">EUR</span>
                            <span className="price-value">{formatPrice(prices.eur, 'de-DE', 'EUR')}</span>
                        </li>
                        <li>
                            <span className="price-currency">ILS</span>
                            <span className="price-value">{formatPrice(prices.ils, 'he-IL', 'ILS')}</span>
                        </li>
                    </ul>
                )}
            </div>
        </div>
    );
}
