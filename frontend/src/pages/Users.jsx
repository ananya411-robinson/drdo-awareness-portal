import { useEffect, useState } from "react";

function Users() {

    const [users, setUsers] = useState([]);

    const [page, setPage] = useState(1);

    const [query, setQuery] = useState("");

    const [loading, setLoading] = useState(true);

    /*
        Fetch paginated users
    */

    const fetchUsers = async () => {

        try {

            const response = await fetch(
                `http://127.0.0.1:8080/api/users?page=${page}&limit=5`
            );

            const data = await response.json();

            setUsers(data);

            setLoading(false);

        } catch (err) {

            console.error(
                "Failed to fetch users:",
                err
            );

        }
    };

    /*
        Search users
    */

    const searchUsers = async (searchQuery) => {

        if (searchQuery.trim() === "") {

            fetchUsers();

            return;
        }

        try {

            const response = await fetch(
                `http://127.0.0.1:8080/api/users/search/${searchQuery}`
            );

            const data = await response.json();

            setUsers(data);

        } catch (err) {

            console.error(
                "Search failed:",
                err
            );

        }
    };

    useEffect(() => {

        fetchUsers();

    }, [page]);

    return (

        <div>

            <h1>User Dashboard</h1>

            <input
                type="text"
                placeholder="Search users..."
                value={query}
                onChange={(e) => {

                    const value = e.target.value;

                    setQuery(value);

                    searchUsers(value);

                }}
            />

            <br />
            <br />

            {
                loading ? (

                    <h2>Loading users...</h2>

                ) : (

                    users.map((user) => (

                        <div
                            key={user.id}
                            style={{
                                border: "1px solid gray",
                                padding: "10px",
                                marginBottom: "10px"
                            }}
                        >

                            <h3>{user.name}</h3>

                            <p>Status: {user.status}</p>

                            <p>Score: {user.score}</p>

                        </div>

                    ))

                )
            }

            <button
                onClick={() => {

                    if (page > 1) {

                        setPage(page - 1);

                    }

                }}
            >
                Previous
            </button>

            <span style={{ margin: "10px" }}>
                Page {page}
            </span>

            <button
                onClick={() => {

                    setPage(page + 1);

                }}
            >
                Next
            </button>

        </div>

    );

}

export default Users;