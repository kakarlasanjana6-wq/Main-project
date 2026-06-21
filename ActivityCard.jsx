function ActivityCard({ activity }) {
    return (
        <div className="expense-card">
            <h3>{activity.time}</h3>

            <p>{activity.title}</p>

            <p>{activity.location}</p>
        </div>
    );
}

export default ActivityCard;