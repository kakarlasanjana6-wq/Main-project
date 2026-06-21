function BudgetCard() {
    const budget = 50000;
    const spent = 18000;

    const remaining = budget - spent;

    return (
        <div className="budget-card">
            <h2>Budget Summary</h2>

            <p>Total Budget</p>

            <h3>₹{budget}</h3>

            <p>Spent</p>

            <h3>₹{spent}</h3>

            <p>Remaining</p>

            <h3 style={{ color: "green" }}>
                ₹{remaining}
            </h3>
        </div>
    );
}

export default BudgetCard;