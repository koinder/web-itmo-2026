import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import React, {useEffect, useState} from "react";
import {BrowserRouter, Route, Routes, Navigate, Link} from "react-router-dom";
import Application from "./Application";
import axios from "axios";
import User from "./components/Middle/Main/User/User";
import {Register} from "./components/Header/EnterOrRegister/EnterOrRegister";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Post from "./components/Middle/Main/Post/Post";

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
                if (localStorage.getItem("jwt") !== jwt) return
                if (!response.data?.login) {
                    localStorage.removeItem("jwt")
                    localStorage.removeItem("login")
                    setLogin(null)
                    return
                }
                localStorage.setItem("login", response.data.login);
                setLogin(response.data.login)
            }).catch((error)=>{
                if (localStorage.getItem("jwt") === jwt && (error.response?.status === 401 || error.response?.status === 400)) {
                    localStorage.removeItem("jwt")
                    localStorage.removeItem("login")
                    setLogin(null)
                }
                console.log(error)
            }).finally(() => setLogin((currentLogin) => currentLogin ?? null))
        } else {
            setLogin(null)
        }
    }, []);

    const [postsVersion, setPostsVersion] = useState(0)

    function reloadPosts() {
        setPostsVersion(version => version + 1)
    }

    async function createPost(post) {
        await axios.post("/api/posts", post, {
            headers: {Authorization: "Bearer " + localStorage.getItem("jwt")}
        })
        reloadPosts()
    }

    function renderPage(page) {
        return <Application setLogin={setLogin} login={login} page={page} postsVersion={postsVersion} reloadPosts={reloadPosts}/>
    }

    function protectedPage(page) {
        if (login === undefined) return <p>Checking login...</p>
        if (!login) return <Navigate to="/enter" replace/>
        return renderPage(page)
    }

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route
                        index={true}
                        element={renderPage()}
                    />
                    <Route
                        path="/posts/:id"
                        element={renderPage(<Post/>)}
                    />
                    <Route
                        exact path={'/enter'}
                        element={renderPage(<Enter setLogin={setLogin}/>)}
                    />
                    <Route
                        path="/register"
                        element={renderPage(<Register setLogin={setLogin}/>)}
                    />
                    <Route
                        path="/users"
                        element={protectedPage(<User/>)}
                    />
                    <Route
                        path="/writePost"
                        element={protectedPage(<WritePost createPost={createPost}/>)}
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
