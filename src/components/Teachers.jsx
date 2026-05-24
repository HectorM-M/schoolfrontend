import { useEffect, useState } from "react";

import API from "../services/api";

function Teachers() {

    const [teachers, setTeachers] = useState([]);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [specialty, setSpecialty] = useState("");

    const [editingId, setEditingId] =
        useState(null);

    const token = localStorage.getItem("token");

    const fetchTeachers = async () => {

        try {

            const response = await API.get(
                "/teachers",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setTeachers(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        fetchTeachers();

    }, []);

    const createTeacher = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                "/teachers",
                {
                    name,
                    email,
                    specialty
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setName("");
            setEmail("");
            setSpecialty("");

            fetchTeachers();

        } catch (error) {

            console.log(error);
        }
    };

    const updateTeacher = async (e) => {

        e.preventDefault();

        try {

            await API.put(
                `/teachers/${editingId}`,
                {
                    name,
                    email,
                    specialty
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setEditingId(null);

            setName("");
            setEmail("");
            setSpecialty("");

            fetchTeachers();

        } catch (error) {

            console.log(error);
        }
    };

    const deleteTeacher = async (id) => {

        try {

            await API.delete(
                `/teachers/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            fetchTeachers();

        } catch (error) {

            console.log(error);
        }
    };

    const editTeacher = (teacher) => {

        setEditingId(teacher.id);

        setName(teacher.name);

        setEmail(teacher.email);

        setSpecialty(teacher.specialty);
    };

    return (

        <div className="container mt-5">

            <h2>
                Teachers information
            </h2>

            <form
                onSubmit={
                    editingId
                        ? updateTeacher
                        : createTeacher
                }
                className="mb-4"
            >

                <input
                    type="text"
                    placeholder="Name"
                    className="form-control mb-2"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="text"
                    placeholder="Specialty"
                    className="form-control mb-2"
                    value={specialty}
                    onChange={(e) =>
                        setSpecialty(e.target.value)
                    }
                />

                <button
                    className="btn btn-primary"
                >
                    {
                        editingId
                            ? "Update Teacher"
                            : "Add Teacher"
                    }
                </button>

            </form>

            <table className="table">

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Specialty</th>
                    <th>Action</th>
                </tr>

                </thead>

                <tbody>

                {
                    teachers.map(teacher => (

                        <tr key={teacher.id}>

                            <td>{teacher.id}</td>

                            <td>{teacher.name}</td>

                            <td>{teacher.email}</td>

                            <td>{teacher.specialty}</td>

                            <td>

                                <button
                                    className="btn btn-warning me-2"
                                    onClick={() =>
                                        editTeacher(teacher)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={() =>
                                        deleteTeacher(teacher.id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>
                    ))
                }

                </tbody>

            </table>

        </div>
    );
}

export default Teachers;