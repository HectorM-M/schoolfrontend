import { useEffect, useState } from "react";

import API from "../services/api";

function Students() {

    const [students, setStudents] = useState([]);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [career, setCareer] = useState("");

    const [subject, setSubject] = useState("");

    const [grade, setGrade] = useState("");

    const [editingId, setEditingId] =
        useState(null);

    const token = localStorage.getItem("token");

    const fetchStudents = async () => {

        try {

            const response = await API.get(
                "/students",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setStudents(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        fetchStudents();

    }, []);

    const createStudent = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                "/students",
                {
                    name,
                    email,
                    career,
                    subject,
                    grade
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
            setCareer("");
            setSubject("");
            setGrade("");

            fetchStudents();

        } catch (error) {

            console.log(error);
        }
    };

    const updateStudent = async (e) => {

        e.preventDefault();

        try {

            await API.put(
                `/students/${editingId}`,
                {
                    name,
                    email,
                    career,
                    subject,
                    grade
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
            setCareer("");
            setSubject("");
            setGrade("");

            fetchStudents();

        } catch (error) {

            console.log(error);
        }
    };

    const deleteStudent = async (id) => {

        try {

            await API.delete(
                `/students/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            fetchStudents();

        } catch (error) {

            console.log(error);
        }
    };

    const editStudent = (student) => {

        setEditingId(student.id);

        setName(student.name);

        setEmail(student.email);

        setCareer(student.career);

        setSubject(student.subject);

        setGrade(student.grade);
    };

    return (

        <div className="container mt-5">

            <h2>
                Students Management 
            </h2>

            <form
                onSubmit={
                    editingId
                        ? updateStudent
                        : createStudent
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
                    placeholder="Career"
                    className="form-control mb-2"
                    value={career}
                    onChange={(e) =>
                        setCareer(e.target.value)
                    }
                />

                <input
                    type="text"
                    placeholder="Subject"
                    className="form-control mb-2"
                    value={subject}
                    onChange={(e) =>
                        setSubject(e.target.value)
                    }
                />

                <input
                    type="number"
                    placeholder="Grade"
                    className="form-control mb-2"
                    value={grade}
                    onChange={(e) =>
                        setGrade(e.target.value)
                    }
                />

                <button
                    className="btn btn-primary"
                >
                    {
                        editingId
                            ? "Update Student"
                            : "Add Student"
                    }
                </button>

            </form>

            <table className="table">

                <thead>

                <tr>

                    <th>ID</th>

                    <th>Name</th>

                    <th>Email</th>

                    <th>Career</th>

                    <th>Subject</th>

                    <th>Grade</th>

                    <th>Action</th>

                </tr>

                </thead>

                <tbody>

                {
                    students.map(student => (

                        <tr key={student.id}>

                            <td>{student.id}</td>

                            <td>{student.name}</td>

                            <td>{student.email}</td>

                            <td>{student.career}</td>

                            <td>{student.subject}</td>

                            <td>{student.grade}</td>

                            <td>

                                <button
                                    className="btn btn-warning me-2"
                                    onClick={() =>
                                        editStudent(student)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={() =>
                                        deleteStudent(student.id)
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

export default Students;