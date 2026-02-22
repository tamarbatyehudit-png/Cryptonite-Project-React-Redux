import './About.css';

export default function About() {
    return (
        <div className="about-page">
            <div className="page-inner">
                <div className="page-title-row">
                    <h2 className="page-title">ABOUT</h2>
                </div>

                <div className="about-grid">
                    <div className="about-section">
                        <span className="about-section-label">PROJECT</span>
                        <h3 className="about-project-name">Cryptonite</h3>
                        <p className="about-text">
                            Cryptonite is a real-time cryptocurrency intelligence platform built as a single-page application.
                            It aggregates live market data from CoinGecko and CryptoCompare, presents the top 100 digital assets,
                            and delivers AI-powered investment analysis via OpenAI's GPT-4o-mini.
                        </p>
                        <p className="about-text">
                            Users can monitor price movements for up to five coins simultaneously on an auto-refreshing chart,
                            search and filter the full coin catalog in real time, and bookmark their watchlist persistently across sessions.
                        </p>
                        <div className="about-tech">
                            <span className="tech-tag">React</span>
                            <span className="tech-tag">TypeScript</span>
                            <span className="tech-tag">Redux Toolkit</span>
                            <span className="tech-tag">Recharts</span>
                            <span className="tech-tag">OpenAI API</span>
                            <span className="tech-tag">CoinGecko API</span>
                        </div>
                    </div>

                    <div className="about-section">
                        <span className="about-section-label">DEVELOPER</span>
                        <div className="developer-card">
                            <div className="developer-avatar">
                                <img src="/Ai Developer with glasses.png" alt="Tamar bat Yehudit" className="developer-photo" />
                            </div>
                            <div className="developer-info">
                                <h3 className="developer-name">Tamar bat Yehudit</h3>
                                <p className="developer-role">Full-Stack Developer</p>
                                <p className="about-text developer-bio">
                                    A passionate developer with a focus on building clean, performant web applications.
                                    Specializing in finance, data visualization, and artificial intelligence integration.
                                </p>
                                <div className="developer-links">
                                    <a href="https://www.linkedin.com/in/tamar-bat-yehudit-3775342a4/" target="_blank" rel="noopener noreferrer" className="dev-link">LinkedIn</a>
                                    <span className="link-divider">/</span>
                                    <a href="https://github.com/tamarbatyehudit-png" target="_blank" rel="noopener noreferrer" className="dev-link">GitHub</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
