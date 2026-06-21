import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateTrip() {
    const navigate = useNavigate();

    const [trip, setTrip] = useState({
        tripName: "",
        destination: "",
        startDate: "",
        endDate: "",
        budget: "",
        description: "",
    });

    const handleChange = (e) => {
        setTrip({
            ...trip,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:5000/api/trips",
                trip
            );

            alert("Trip Created Successfully!");

            navigate("/dashboard");
        } catch (error) {
            console.error(error);
            alert("Unable to create trip");
        }
    };

    return (
        <div className="create-trip-container">
            <h2>Create New Trip</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="tripName"
                    placeholder="Trip Name"
                    value={trip.tripName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="destination"
                    placeholder="Destination"
                    value={trip.destination}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="startDate"
                    value={trip.startDate}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="endDate"
                    value={trip.endDate}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="budget"
                    placeholder="Budget"
                    value={trip.budget}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={trip.description}
                    onChange={handleChange}
                />

                <button type="submit">
                    Create Trip
                </button>

            </form>
        </div>
    );
}

export default CreateTrip;