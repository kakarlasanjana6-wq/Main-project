function ExpenseCard({ expense }) {
    return (
        <div className="expense-card">
            <h3>{expense.title}</h3>

            <p>Amount : ₹{expense.amount}</p>

            <p>Paid By : {expense.paidBy}</p>

            <p>Category : {expense.category}</p>
        </div>
    );
}

export default ExpenseCard;