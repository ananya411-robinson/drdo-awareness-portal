import { Outlet, Link } from "react-router-dom";

function MainLayout() {

    return (
        <div>

            <nav>
                <Link to="/">Home</Link> | 
                <Link to="/about">About</Link> | 
                <Link to="/Login">Login</Link>
            </nav>

            <hr />

            <Outlet />

        </div>
    );
}

export default MainLayout;