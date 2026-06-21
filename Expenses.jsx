import { useState } from "react";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseSettlement from "../components/ExpenseSettlement";

function Expenses() {
    const [expenses, setExpenses] = useState([]);

    const addExpense = (expense) => {
        setExpenses([...expenses, expense]);
    };

    return (
        <div className="dashboard-content">
            <h1>Expense Splitter</h1>

            <ExpenseForm addExpense={addExpense} />

            <ExpenseList expenses={expenses} />

            <ExpenseSettlement expenses={expenses} />
        </div>
    );
}

export default Expenses;