import { useState } from "react";

import { useNavigate, Link }
from "react-router-dom";

import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(
                "/auth/login",
                {
                    username,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            alert("Login failed");
        }
    };

    return (

        <div
            className="
                d-flex
                justify-content-center
                align-items-center
                vh-100
                bg-dark
            "
        >

            <div
                className="
                    card
                    p-5
                    shadow-lg
                    border-0
                "
                style={{
                    width: "400px",
                    borderRadius: "20px"
                }}
            >

                <h1
                    className="
                        text-center
                        mb-4
                        fw-bold
                    "
                >
                    School management system
                </h1>

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Username"
                        className="
                            form-control
                            mb-3
                            p-3
                        "
                        value={username}
                        onChange={(e) =>
                            setUsername(
                                e.target.value
                            )
                        }
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="
                            form-control
                            mb-4
                            p-3
                        "
                        value={password}
                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }
                    />

                    <button
                        className="
                            btn
                            btn-primary
                            w-100
                            p-3
                            fw-bold
                        "
                    >
                        Login
                    </button>

                </form>

                <p
                    className="
                        text-center
                        mt-4
                    "
                >

                    Don't have an account?

                    <Link
                        to="/register"
                        className="
                            ms-2
                            text-decoration-none
                            fw-bold
                        "
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Login;