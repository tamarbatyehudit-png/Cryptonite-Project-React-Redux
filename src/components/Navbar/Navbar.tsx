import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../../store/coinsSlice';
import type { RootState } from '../../store';
import './Navbar.css';

export default function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const searchQuery = useSelector((state: RootState) => state.coins.searchQuery);
    const selectedCount = useSelector((state: RootState) => state.selectedCoins.selectedCoins.length);

    function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        dispatch(setSearchQuery(e.target.value));
        if (e.target.value.length > 0) {
            navigate('/');
        }
    }

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <span className="navbar-brand">CRYPTONITE</span>
                <ul className="navbar-links">
                    <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
                    <li><NavLink to="/live-reports" className={({ isActive }) => isActive ? 'active' : ''}>Live Reports</NavLink></li>
                    <li><NavLink to="/ai" className={({ isActive }) => isActive ? 'active' : ''}>AI Advisor</NavLink></li>
                    <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
                </ul>
                <div className="navbar-right">
                    <input
                        type="text"
                        className="navbar-search"
                        placeholder="Search coins..."
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                    {selectedCount > 0 && (
                        <span className="selected-badge">{selectedCount} selected</span>
                    )}
                </div>
            </div>
        </nav>
    );
}
