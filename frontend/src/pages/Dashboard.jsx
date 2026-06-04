import { useEffect, useState } from "react";

function Dashboard() {

    const [stats, setStats] = useState({

        users: 0,
        online: 0,
        sales: 0,
        status: "loading"

    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchStats = async () => {

            try {

                const response = await fetch(
                    "http://127.0.0.1:8080/api/stats"
                );

                const data = await response.json();

                setStats(data);

                setLoading(false);

            } catch (err) {

                console.error(
                    "Failed to fetch stats:",
                    err
                );

            }
        };

        /*
            Initial fetch
        */

        fetchStats();

        /*
            Poll every 5 seconds
        */

        const interval = setInterval(
            fetchStats,
            5000
        );

        /*
            Cleanup
        */

        return () => clearInterval(interval);

    }, []);

    if (loading) {

        return <h1>Loading dashboard...</h1>;

    }
    const cardStyle = {

    border: "1px solid #444",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: "#111",
    color: "white",
    minHeight: "120px"

};

    

       return (

    <div style={{ padding: "20px" }}>

        <h1>Live Dashboard</h1>

        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 250px)",
                gap: "20px",
                marginTop: "20px"
            }}
        >

            <div style={cardStyle}>
                <h2>Total Users</h2>
                <p>{stats.users}</p>
            </div>

            <div style={cardStyle}>
                <h2>Online Users</h2>
                <p>{stats.online}</p>
            </div>

            <div style={cardStyle}>
                <h2>Sales</h2>
                <p>{stats.sales}</p>
            </div>

            <div style={cardStyle}>
                <h2>Server Status</h2>
                <p>{stats.status}</p>
            </div>

        </div>

    </div>

);



}

export default Dashboard;