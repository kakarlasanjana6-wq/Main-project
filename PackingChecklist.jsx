import { useState, useEffect } from "react";

function PackingChecklist() {
    const [items, setItems] = useState(() => {
        return JSON.parse(localStorage.getItem("packing")) || [
            { name: "Passport", checked: false },
            { name: "Tickets", checked: false },
            { name: "Clothes", checked: false },
            { name: "Power Bank", checked: false },
            { name: "Medicines", checked: false },
        ];
    });

    useEffect(() => {
        localStorage.setItem("packing", JSON.stringify(items));
    }, [items]);

    const toggleItem = (index) => {
        const updated = [...items];
        updated[index].checked = !updated[index].checked;
        setItems(updated);
    };

    return (
        <div className="budget-card">
            <h2>Packing Checklist 🧳</h2>

            {items.map((item, index) => (
                <div key={index}>
                    <label>
                        <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggleItem(index)}
                        />
                        {" "}{item.name}
                    </label>
                </div>
            ))}
        </div>
    );
}

export default PackingChecklist;