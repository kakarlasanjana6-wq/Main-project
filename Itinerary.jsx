import { useState } from "react";

function Itinerary() {
    const [activity, setActivity] = useState("");
    const [activities, setActivities] = useState([]);

    const addActivity = () => {
        if (!activity) return;

        setActivities([...activities, activity]);
        setActivity("");
    };

    return (
        <div className="itinerary">
            <h2>Day 1 Itinerary</h2>

            <input
                type="text"
                placeholder="Enter Activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
            />

            <button onClick={addActivity}>Add Activity</button>

            <ul>
                {activities.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default Itinerary;