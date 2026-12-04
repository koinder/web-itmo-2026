import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import {Register} from "./components/Header/EnterOrRegister/EnterOrRegister";
import User from "./components/Middle/Main/User/User";

function App({users: initialUsers, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [users, setUsers] = useState(initialUsers)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const createUser = useCallback((user) => {
        setUsers((users) => {
            const id = Math.max(0, ...users.map((user) => user.id)) + 1
            return [...users, {...user, id}]
        })
    }, [])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'users':
                return (<User users={users}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
        }
    }, [users, createUser, createPost])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
            />
            <Footer userCount={users.length} postCount={posts.length}/>
        </div>
    );
}

export default App;
