function ExpenseSettlement({ expenses }) {
    const total = expenses.reduce(
        (sum, item) => sum + item.amount,
        0
    );

    const members = 4;
    const share = total / members;

    return (
        <div className="budget-card">
            <h2>Settlement Summary</h2>

            <p>Total Expense : ₹{total}</p>

            <p>Each Member Pays : ₹{share.toFixed(2)}</p>

            <hr />

            <p>Rahul owes Sanjana ₹{share.toFixed(2)}</p>

            <p>Akhil owes Sanjana ₹{share.toFixed(2)}</p>

            <p>Ananya owes Sanjana ₹{share.toFixed(2)}</p>
        </div>
    );
}

export default ExpenseSettlement;