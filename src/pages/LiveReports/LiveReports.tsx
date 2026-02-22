import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { fetchLivePrices } from '../../services/cryptoCompareService';
import type { ChartDataPoint } from '../../types';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import './LiveReports.css';

const COLORS = ['#c0c0c0', '#6a9fb5', '#a0a0a0', '#7a8a6a', '#8a6a7a'];
const MAX_POINTS = 30;

export default function LiveReports() {
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selectedCoins);
    const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
    const [error, setError] = useState<string | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (selectedCoins.length === 0) return;

        setChartData([]);
        setError(null);

        async function poll() {
            try {
                const symbols = selectedCoins.map(c => c.symbol);
                const data = await fetchLivePrices(symbols);
                const now = new Date();
                const timeLabel = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

                const point: ChartDataPoint = { time: timeLabel };
                selectedCoins.forEach(coin => {
                    const upper = coin.symbol.toUpperCase();
                    point[upper] = data[upper]?.USD ?? 0;
                });

                setChartData(prev => {
                    const next = [...prev, point];
                    return next.length > MAX_POINTS ? next.slice(next.length - MAX_POINTS) : next;
                });
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch live prices.');
            }
        }

        poll();
        intervalRef.current = setInterval(poll, 1000);
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [selectedCoins]);

    if (selectedCoins.length === 0) {
        return (
            <div className="live-page">
                <div className="page-inner">
                    <div className="page-title-row">
                        <h2 className="page-title">LIVE REPORTS</h2>
                    </div>
                    <div className="empty-state">
                        <p>No coins selected. Go to the Home page and toggle coins to track them.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="live-page">
            <div className="page-inner">
                <div className="page-title-row">
                    <h2 className="page-title">LIVE REPORTS</h2>
                    <span className="page-subtitle">Real-time USD price · updates every 1s</span>
                </div>

                {error && <p className="live-error">{error}</p>}

                <div className="live-legend">
                    {selectedCoins.map((coin, i) => (
                        <span key={coin.id} className="live-legend-item" style={{ borderColor: COLORS[i] }}>
                            <span className="live-dot" style={{ background: COLORS[i] }} />
                            {coin.symbol.toUpperCase()}
                        </span>
                    ))}
                </div>

                <div className="chart-wrapper">
                    <ResponsiveContainer width="100%" height={420}>
                        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid stroke="#1e1e1e" strokeDasharray="0" vertical={false} />
                            <XAxis
                                dataKey="time"
                                tick={{ fill: '#555', fontSize: 10, fontFamily: 'Inter' }}
                                tickLine={false}
                                axisLine={{ stroke: '#2a2a2a' }}
                                interval="preserveStartEnd"
                            />
                            <YAxis
                                tick={{ fill: '#555', fontSize: 10, fontFamily: 'Inter' }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(v) =>
                                    v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v.toFixed(2)}`
                                }
                                width={70}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: '#111',
                                    border: '1px solid #2a2a2a',
                                    fontFamily: 'Inter',
                                    fontSize: '0.75rem',
                                    color: '#e8e8e8',
                                }}
                                labelStyle={{ color: '#888', marginBottom: '4px' }}
                                formatter={(value: number | undefined) => [`$${(value ?? 0).toLocaleString()}`, '']}
                            />
                            <Legend wrapperStyle={{ display: 'none' }} />
                            {selectedCoins.map((coin, i) => (
                                <Line
                                    key={coin.id}
                                    type="monotone"
                                    dataKey={coin.symbol.toUpperCase()}
                                    stroke={COLORS[i]}
                                    strokeWidth={1.5}
                                    dot={false}
                                    activeDot={{ r: 3, fill: COLORS[i] }}
                                    isAnimationActive={false}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
