import './App.css';
import React, {useEffect, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import axios from "axios";
import Index from "./components/Middle/Main/Index/Index";

function Application({page, login, setLogin}) {

    const [posts, setPosts] = useState(null)
    const [postsError, setPostsError] = useState(false)

    useEffect(() => {
        axios.get("/api/posts").then((response)=>{
            setPosts(response.data)
        }).catch((error)=>{
            setPostsError(true)
            console.log(error)
        })
    }, []);


    return (
        <div>
            <Header setLogin={setLogin} login={login}/>
            <Middle
                posts={posts}
                page={page ?? <Index posts={posts} error={postsError}/>}
            />
            <Footer/>
        </div>
    );
}

export default Application;
