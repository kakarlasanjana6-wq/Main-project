import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2>🌍 TravelSync</h2>

            <Link to="/dashboard">🏠 Dashboard</Link>

            <Link to="/create-trip">➕ Create Trip</Link>

            <Link to="/trip-details">🗺️ Itinerary</Link>

            <Link to="/expenses">💰 Expenses</Link>

            <Link to="/documents">📁 Documents</Link>

            <Link to="/profile">👤 Profile</Link>

            <Link to="/settings">⚙️ Settings</Link>

            <Link to="/">🚪 Logout</Link>
        </div>
    );
}

export default Sidebar;