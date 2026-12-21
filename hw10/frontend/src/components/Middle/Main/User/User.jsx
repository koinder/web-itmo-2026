import React, {useEffect, useState} from 'react';
import axios from "axios";

const User = () => {
    const [users, setUsers] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        axios.get("/api/users", {
            headers: {Authorization: "Bearer " + localStorage.getItem("jwt")}
        })
            .then((response) => setUsers(response.data))
            .catch(() => setError(true))
    }, [])

    if (error) return <p role="alert">Could not load users.</p>
    if (users === null) return <p>Loading users...</p>

    return (
        <div className="datatable">
            <table>
                <caption className="caption">Users</caption>
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Login</th>
                        <th scope="col">Registered</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length === 0 && <tr><td colSpan="3">No users yet.</td></tr>}
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.login}</td>
                            <td>{user.creationTime ? new Date(user.creationTime).toLocaleString() : ''}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default User;