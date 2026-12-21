import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState, useMemo} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import {Register} from "./components/Header/EnterOrRegister/EnterOrRegister";
import User from "./components/Middle/Main/User/User";
import Post from "./components/Middle/Main/Post/Post";

function App({users: initialUsers, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [users, setUsers] = useState(initialUsers)
    const sortedPosts = useMemo(() => [...posts].sort((a, b) => b.id - a.id), [posts])

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(0, ...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const addComment = useCallback((postId, text) => {
        setPosts((posts) => posts.map((post) => {
            if (post.id !== postId) return post

            const comments = post.comments ?? []
            let maxId = 0
            for (const comment of comments) {
                maxId = Math.max(maxId, comment.id)
            }
            const newComment = {id: maxId + 1, author: user.login, text}
            const updatedComments = [...comments, newComment]
            return {...post, comments: updatedComments}
        }))
    }, [user])

    const createUser = useCallback((user) => {
        setUsers((users) => {
            const id = Math.max(0, ...users.map((user) => user.id)) + 1
            return [...users, {...user, id}]
        })
    }, [])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={sortedPosts} setPage={setPage}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'users':
                return (<User users={users}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            default: {
                const post = sortedPosts.find((post) => post.id === page)
                return post ? (<Post key={post.id} post={post} showComments addComment={user ? addComment : null}/>) : (<p>Page not found.</p>)
            }
        }
    }, [users, createUser, createPost, sortedPosts, user, addComment])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={sortedPosts}
                setPage={setPage}
                page={getPage(page)}
            />
            <Footer userCount={users.length} postCount={posts.length}/>
        </div>
    );
}

export default App;
