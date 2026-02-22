import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { fetchCoinForAI } from '../../services/coinGeckoService';
import { getAIRecommendation } from '../../services/openAIService';
import type { CoinAIData } from '../../services/openAIService';
import type { AIRecommendation } from '../../types';
import './AIRecommendation.css';

export default function AIRecommendationPage() {
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selectedCoins);
    const [selectedId, setSelectedId] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<AIRecommendation | null>(null);
    const [analyzedCoin, setAnalyzedCoin] = useState<string>('');

    async function handleGetRecommendation() {
        if (!selectedId) return;
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const detail = await fetchCoinForAI(selectedId);
            const coinData: CoinAIData = {
                name: detail.name,
                current_price_usd: detail.market_data?.current_price?.usd ?? 0,
                market_cap_usd: detail.market_data?.market_cap?.usd ?? 0,
                volume_24h_usd: detail.market_data?.total_volume?.usd ?? 0,
                price_change_percentage_30d: detail.market_data?.price_change_percentage_30d_in_currency?.usd ?? 0,
                price_change_percentage_60d: detail.market_data?.price_change_percentage_60d_in_currency?.usd ?? 0,
                price_change_percentage_200d: detail.market_data?.price_change_percentage_200d_in_currency?.usd ?? 0,
            };
            const recommendation = await getAIRecommendation(coinData);
            setResult(recommendation);
            setAnalyzedCoin(detail.name);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to get recommendation.');
        } finally {
            setLoading(false);
        }
    }

    if (selectedCoins.length === 0) {
        return (
            <div className="ai-page">
                <div className="page-inner">
                    <div className="page-title-row">
                        <h2 className="page-title">AI ADVISOR</h2>
                    </div>
                    <div className="empty-state">
                        <p>No coins selected. Return to Home and toggle coins to analyze them.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="ai-page">
            <div className="page-inner">
                <div className="page-title-row">
                    <h2 className="page-title">AI ADVISOR</h2>
                    <span className="page-subtitle">Powered by GPT-4o-mini</span>
                </div>

                <div className="ai-selector">
                    <p className="ai-label">SELECT COIN TO ANALYZE</p>
                    <div className="ai-coin-list">
                        {selectedCoins.map(coin => (
                            <label key={coin.id} className={`ai-coin-option ${selectedId === coin.id ? 'active' : ''}`}>
                                <input
                                    type="radio"
                                    name="ai-coin"
                                    value={coin.id}
                                    checked={selectedId === coin.id}
                                    onChange={() => {
                                        setSelectedId(coin.id);
                                        setResult(null);
                                        setError(null);
                                    }}
                                />
                                <img src={coin.image} alt={coin.name} className="ai-coin-img" />
                                <span className="ai-coin-name">{coin.name}</span>
                                <span className="ai-coin-symbol">{coin.symbol.toUpperCase()}</span>
                            </label>
                        ))}
                    </div>

                    <button
                        className="ai-btn"
                        onClick={handleGetRecommendation}
                        disabled={!selectedId || loading}
                    >
                        {loading ? 'Analyzing...' : 'Get Recommendation'}
                    </button>
                </div>

                {error && <p className="ai-error">{error}</p>}

                {result && (
                    <div className="ai-result">
                        <div className={`verdict-badge ${result.verdict === 'BUY' ? 'buy' : 'sell'}`}>
                            {result.verdict}
                        </div>
                        <p className="verdict-coin">Analysis for <strong>{analyzedCoin}</strong></p>
                        <p className="verdict-text">{result.explanation}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
