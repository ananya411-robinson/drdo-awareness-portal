import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { login } from "../services/api";

function Login() {

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const navigate =
        useNavigate();

    async function handleLogin() {

        try {

            setLoading(true);

            setError("");

            const response =
                await login();

            if (
                !response.startsWith("TOKEN:")
            ) {

                setError(response);

                return;
            }

            const token =
                response.replace(
                    "TOKEN:",
                    ""
                ).trim();

            localStorage.setItem(
                "token",
                token
            );

            navigate("/");

        } catch (err) {

            setError(
                "Login failed"
            );

        } finally {

            setLoading(false);
        }
    }

    return (

        <div>

            <h1>Login</h1>

            <button
                onClick={handleLogin}
            >
                {
                    loading
                    ? "Loading..."
                    : "Login"
                }
            </button>

            {
                error && (
                    <p>{error}</p>
                )
            }

        </div>
    );
}

export default Login;