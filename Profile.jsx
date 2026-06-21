import MemberCard from "../components/MemberCard";

function Profile() {
    const members = [
        {
            name: "Sanjana",
            email: "sanjana@gmail.com",
            role: "Trip Admin",
        },
        {
            name: "Rahul",
            email: "rahul@gmail.com",
            role: "Traveler",
        },
    ];

    return (
        <div className="dashboard-content">
            <h1>Profile</h1>

            <div className="budget-card">
                <h2>Sanjana</h2>

                <p>Email : sanjana@gmail.com</p>

                <p>Total Trips : 5</p>

                <p>Total Expenses : ₹25,000</p>
            </div>

            <h2>Trip Members</h2>

            <div className="trip-grid">
                {members.map((member, index) => (
                    <MemberCard key={index} member={member} />
                ))}
            </div>
        </div>
    );
}

export default Profile;