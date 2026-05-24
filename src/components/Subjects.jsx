import { useEffect, useState } from "react";

import API from "../services/api";

function Subjects() {

    const [subjects, setSubjects] = useState([]);

    const [name, setName] = useState("");

    const [code, setCode] = useState("");

    const [credits, setCredits] = useState("");

    const [editingId, setEditingId] =
        useState(null);

    const token = localStorage.getItem("token");

    const fetchSubjects = async () => {

        try {

            const response = await API.get(
                "/subjects",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setSubjects(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        fetchSubjects();

    }, []);

    const createSubject = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                "/subjects",
                {
                    name,
                    code,
                    credits
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setName("");
            setCode("");
            setCredits("");

            fetchSubjects();

        } catch (error) {

            console.log(error);
        }
    };

    const updateSubject = async (e) => {

        e.preventDefault();

        try {

            await API.put(
                `/subjects/${editingId}`,
                {
                    name,
                    code,
                    credits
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
            setCode("");
            setCredits("");

            fetchSubjects();

        } catch (error) {

            console.log(error);
        }
    };

    const deleteSubject = async (id) => {

        try {

            await API.delete(
                `/subjects/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            fetchSubjects();

        } catch (error) {

            console.log(error);
        }
    };

    const editSubject = (subject) => {

        setEditingId(subject.id);

        setName(subject.name);

        setCode(subject.code);

        setCredits(subject.credits);
    };

    return (

        <div className="container mt-5">

            <h2>
                Subjects CRUD 🔥
            </h2>

            <form
                onSubmit={
                    editingId
                        ? updateSubject
                        : createSubject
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
                    type="text"
                    placeholder="Code"
                    className="form-control mb-2"
                    value={code}
                    onChange={(e) =>
                        setCode(e.target.value)
                    }
                />

                <input
                    type="number"
                    placeholder="Credits"
                    className="form-control mb-2"
                    value={credits}
                    onChange={(e) =>
                        setCredits(e.target.value)
                    }
                />

                <button
                    className="btn btn-primary"
                >
                    {
                        editingId
                            ? "Update Subject"
                            : "Add Subject"
                    }
                </button>

            </form>

            <table className="table">

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Code</th>
                    <th>Credits</th>
                    <th>Action</th>
                </tr>

                </thead>

                <tbody>

                {
                    subjects.map(subject => (

                        <tr key={subject.id}>

                            <td>{subject.id}</td>

                            <td>{subject.name}</td>

                            <td>{subject.code}</td>

                            <td>{subject.credits}</td>

                            <td>

                                <button
                                    className="btn btn-warning me-2"
                                    onClick={() =>
                                        editSubject(subject)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={() =>
                                        deleteSubject(subject.id)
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

export default Subjects;
