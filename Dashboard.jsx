import { useState, useEffect } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import BudgetCard from "../components/BudgetCard";
import TripCard from "../components/TripCard";
import PackingChecklist from "../components/PackingChecklist";

function Dashboard() {
    const [trips, setTrips] = useState([]);

    useEffect(() => {
        fetchTrips();
    }, []);

    const fetchTrips = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/trips"
            );

            setTrips(response.data);
        } catch (error) {
            console.error(
                "Error fetching trips:",
                error
            );
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <div className="dashboard-content">
                <Hero />

                <SearchBar />

                <div className="stats-grid">

                    <div className="stat-card">
                        <h2>{trips.length}</h2>
                        <p>Total Trips</p>
                    </div>

                    <div className="stat-card">
                        <h2>{trips.length}</h2>
                        <p>Upcoming Trips</p>
                    </div>

                    <div className="stat-card">
                        <h2>₹18K</h2>
                        <p>Total Spent</p>
                    </div>

                    <div className="stat-card">
                        <h2>4</h2>
                        <p>Members</p>
                    </div>

                </div>

                <BudgetCard />

                <PackingChecklist />

                <h2>My Trips</h2>

                <div className="trip-grid">
                    {trips.length > 0 ? (
                        trips.map((trip) => (
                            <TripCard
                                key={trip._id}
                                trip={trip}
                            />
                        ))
                    ) : (
                        <p>No trips found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;