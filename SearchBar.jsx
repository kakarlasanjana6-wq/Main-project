import { useState } from "react";

function SearchBar() {
    const [search, setSearch] = useState("");

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search Trips..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;