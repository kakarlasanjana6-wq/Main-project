function ExpenseList({ expenses }) {
    const members = 4;

    const total = expenses.reduce(
        (sum, item) => sum + item.amount,
        0
    );

    return (
        <div>
            <h2>Expense List</h2>

            {expenses.map((expense, index) => (
                <div className="expense-card" key={index}>
                    <h3>{expense.title}</h3>

                    <p>Amount : ₹{expense.amount}</p>

                    <p>Paid By : {expense.paidBy}</p>

                    <p>
                        Each Pays : ₹
                        {(expense.amount / members).toFixed(2)}
                    </p>
                </div>
            ))}

            <hr />

            <h2>Total : ₹{total}</h2>

            <h3>
                Each Member Pays : ₹
                {(total / members).toFixed(2)}
            </h3>
        </div>
    );
}

export default ExpenseList;