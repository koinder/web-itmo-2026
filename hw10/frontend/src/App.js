import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import React, {useEffect, useState} from "react";
import {BrowserRouter, Route, Routes, Navigate, Link} from "react-router-dom";
import Application from "./Application";
import axios from "axios";
import User from "./components/Middle/Main/User/User";
import {Register} from "./components/Header/EnterOrRegister/EnterOrRegister";

function App() {

    const [login, setLogin] = useState(undefined)
    useEffect(() => {
        const jwt = localStorage.getItem("jwt")
        if (jwt) {
            axios.get("/api/jwt", {
                params: {
                    jwt: jwt
                }
            }).then((response)=>{
                if (localStorage.getItem("jwt") !== jwt || !response.data?.login) return
                localStorage.setItem("login", response.data.login);
                setLogin(response.data.login)
            }).catch((error)=>{
                console.log(error)
            }).finally(() => setLogin((currentLogin) => currentLogin ?? null))
        } else {
            setLogin(null)
        }
    }, []);

    let usersPage = <Navigate to="/enter" replace/>
    if (login === undefined) {
        usersPage = <p>Checking login...</p>
    } else if (login) {
        usersPage = <Application setLogin={setLogin} login={login} page={<User/>}/>
    }

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route
                        index={true}
                        element={<Application setLogin={setLogin} login={login}/>}
                    />
                    <Route
                        exact path={'/enter'}
                        element={<Application login={login} page={<Enter setLogin={setLogin}/>}/>}
                    />
                    <Route
                        path="/register"
                        element={<Application setLogin={setLogin} login={login} page={<Register setLogin={setLogin}/>}/>}
                    />
                    <Route
                        path="/users"
                        element={usersPage}
                    />
                    <Route path="/404" element={
                        <main>
                            <h1>404. Page not found</h1>
                            <Link to="/">Home</Link>
                        </main>
                    }/>
                    <Route path="*" element={<Navigate to="/404" replace/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
