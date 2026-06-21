import Itinerary from "../components/Itinerary";
import { Link } from "react-router-dom";

function TripDetails() {
    const trip = {
        name: "Goa Vacation",
        destination: "Goa",
        budget: 30000,
        startDate: "10 July 2026",
        endDate: "15 July 2026",
        members: 4,
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>{trip.name}</h1>

            <hr />

            <h3>Destination : {trip.destination}</h3>

            <h3>Budget : ₹{trip.budget}</h3>

            <h3>Members : {trip.members}</h3>

            <h3>Start Date : {trip.startDate}</h3>

            <h3>End Date : {trip.endDate}</h3>

            <br />

            <Link to="/expenses">
                <button>Manage Expenses</button>
            </Link>

            <Itinerary />
        </div>
    );
}

export default TripDetails;