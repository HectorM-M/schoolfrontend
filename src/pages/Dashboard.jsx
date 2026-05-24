import { useNavigate }
from "react-router-dom";

import Students from "../components/Students";

import Teachers from "../components/Teachers";

function Dashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/");
    };

    return (

        <div
            className="min-vh-100 py-5"
            style={{
                background:
                    "linear-gradient(to right, #141e30, #243b55)"
            }}
        >

            <div className="container">

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        mb-5
                    "
                >

                    <div className="text-white">

                        <h1
                            className="
                                fw-bold
                                display-5
                            "
                        >
                            School Management System 
                        </h1>

                        <p className="fs-5">

                            Manage students,
                            subjects, grades
                            and teachers

                        </p>

                    </div>

                    <button
                        className="
                            btn
                            btn-danger
                            px-4
                            py-2
                            fw-bold
                        "
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

                <div
                    className="
                        bg-white
                        p-4
                        rounded
                        shadow-lg
                        mb-5
                    "
                >

                    <Students />

                </div>

                <div
                    className="
                        bg-white
                        p-4
                        rounded
                        shadow-lg
                    "
                >

                    <Teachers />

                </div>

            </div>

        </div>
    );
}

export default Dashboard;