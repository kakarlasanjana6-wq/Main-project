import { useState } from "react";

function UploadDocument({ addDocument }) {
    const [title, setTitle] = useState("");
    const [type, setType] = useState("Flight Ticket");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title) {
            alert("Please enter document name");
            return;
        }

        addDocument({
            title,
            type,
        });

        setTitle("");
        setType("Flight Ticket");
    };

    return (
        <div className="form-container">
            <h2>Upload Travel Document</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Document Name"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                >
                    <option>Flight Ticket</option>
                    <option>Hotel Booking</option>
                    <option>Passport</option>
                    <option>Visa</option>
                    <option>Insurance</option>
                    <option>Other</option>
                </select>

                <button type="submit">Add Document</button>
            </form>
        </div>
    );
}

export default UploadDocument;