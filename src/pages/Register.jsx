import { useState } from "react";

import API from "../services/api";

import {
    useNavigate,
    Link
} from "react-router-dom";

function Register() {

    const [username, setUsername] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                "/auth/register",
                {
                    username,
                    email,
                    password
                }
            );

            alert(
                "User registered successfully 🔥"
            );

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Register failed");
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
                    Create Account 
                </h1>

                <form onSubmit={handleRegister}>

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
                        type="email"
                        placeholder="Email"
                        className="
                            form-control
                            mb-3
                            p-3
                        "
                        value={email}
                        onChange={(e) =>
                            setEmail(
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
                            btn-success
                            w-100
                            p-3
                            fw-bold
                        "
                    >
                        Register
                    </button>

                </form>

                <p
                    className="
                        text-center
                        mt-4
                    "
                >

                    Already have an account?

                    <Link
                        to="/"
                        className="
                            ms-2
                            text-decoration-none
                            fw-bold
                        "
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Register;