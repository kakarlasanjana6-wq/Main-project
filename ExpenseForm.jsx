import { useState } from "react";

function ExpenseForm({ addExpense }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [paidBy, setPaidBy] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !amount || !paidBy) {
            alert("Please fill all fields");
            return;
        }

        addExpense({
            title,
            amount: Number(amount),
            paidBy,
        });

        setTitle("");
        setAmount("");
        setPaidBy("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                border: "1px solid #ccc",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "20px",
            }}
        >
            <h2>Add Expense</h2>

            <input
                type="text"
                placeholder="Expense Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            />

            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            />

            <input
                type="text"
                placeholder="Paid By"
                value={paidBy}
                onChange={(e) => setPaidBy(e.target.value)}
                style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            />

            <button
                type="submit"
                style={{
                    background: "#1976d2",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Add Expense
            </button>
        </form>
    );
}

export default ExpenseForm;