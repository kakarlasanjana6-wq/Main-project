import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div
            style={{
                height: "80vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <h1 style={{ fontSize: "90px" }}>
                404
            </h1>

            <h2>Page Not Found</h2>

            <p>
                Sorry, the page you're looking for doesn't exist.
            </p>

            <Link to="/dashboard">
                <button style={{ marginTop: "20px" }}>
                    Go to Dashboard
                </button>
            </Link>
        </div>
    );
}

export default NotFound;