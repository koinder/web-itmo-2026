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
        const controller = new AbortController()
        let timer

        async function loadPosts(firstLoad = false) {
            try {
                const response = await axios.get("/api/posts", {timeout: 10000, signal: controller.signal})
                if (controller.signal.aborted) return
                setPosts(response.data)
                setPostsError(false)
            } catch (error) {
                if (controller.signal.aborted) return
                if (firstLoad) setPostsError(true)
                console.log(error)
            }
            timer = setTimeout(loadPosts, 2000)
        }

        loadPosts(true)
        return () => {
            controller.abort()
            clearTimeout(timer)
        }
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
