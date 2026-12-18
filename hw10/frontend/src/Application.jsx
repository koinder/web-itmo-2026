import './App.css';
import React, {useEffect, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import axios from "axios";
import Index from "./components/Middle/Main/Index/Index";

function Application({page, login, setLogin, postsVersion, reloadPosts}) {

    const [posts, setPosts] = useState(null)
    const [postsError, setPostsError] = useState(false)

    useEffect(() => {
        let active = true
        axios.get("/api/posts")
            .then((response) => {
                if (!active) return
                setPosts(response.data)
                setPostsError(false)
            })
            .catch((error) => {
                if (!active) return
                setPostsError(true)
                console.log(error)
            })
        return () => { active = false }
    }, [postsVersion]);


    return (
        <div>
            <Header setLogin={setLogin} login={login}/>
            <Middle
                posts={posts}
                page={page ?? <Index posts={posts} error={postsError} reloadPosts={reloadPosts}/>}
            />
            <Footer/>
        </div>
    );
}

export default Application;
