import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav
            style={{
                display: "flex",
                justifyContent: "space-between",
                background: "#1976d2",
                padding: "15px",
            }}
        >
            <h2 style={{ color: "white" }}>Travel Planner</h2>

            <div>
                <Link
                    to="/dashboard"
                    style={{ color: "white", marginRight: "15px" }}
                >
                    Dashboard
                </Link>

                <Link
                    to="/create-trip"
                    style={{ color: "white", marginRight: "15px" }}
                >
                    Create Trip
                </Link>

                <Link
                    to="/trip-details"
                    style={{ color: "white", marginRight: "15px" }}
                >
                    Trip Details
                </Link>

                <Link to="/expenses" style={{ color: "white" }}>
                    Expenses
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;