function Settings() {
    return (
        <div className="dashboard-content">
            <h1>Settings</h1>

            <div className="budget-card">
                <h3>Theme</h3>

                <select>
                    <option>Light</option>
                    <option>Dark</option>
                </select>

                <br />

                <h3>Currency</h3>

                <select>
                    <option>INR ₹</option>
                    <option>USD $</option>
                    <option>EUR €</option>
                </select>

                <br />

                <button>Save Settings</button>
            </div>
        </div>
    );
}

export default Settings;