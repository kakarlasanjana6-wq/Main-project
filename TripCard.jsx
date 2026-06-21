import { Link } from "react-router-dom";

function TripCard({ trip }) {
    return (
        <div className="trip-card">

            <h2>
                {trip.tripName || "Untitled Trip"}
            </h2>

            <p>
                <strong>Destination:</strong>{" "}
                {trip.destination}
            </p>

            <p>
                <strong>Budget:</strong> ₹
                {trip.budget}
            </p>

            <p>
                <strong>Start:</strong>{" "}
                {trip.startDate
                    ? new Date(
                          trip.startDate
                      ).toLocaleDateString()
                    : "N/A"}
            </p>

            <p>
                <strong>End:</strong>{" "}
                {trip.endDate
                    ? new Date(
                          trip.endDate
                      ).toLocaleDateString()
                    : "N/A"}
            </p>

            <Link
                to={`/trip-details/${trip._id}`}
            >
                <button>View Trip</button>
            </Link>

        </div>
    );
}

export default TripCard;