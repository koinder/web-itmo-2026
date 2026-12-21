import React, {useEffect, useState} from 'react';
import {Navigate, useParams} from "react-router-dom";
import axios from "axios";

export const PostArticle = ({post}) => (
    <article>
        <h2 className="title">{post.title}</h2>
        <div className="information">
            By {post.user.login}{post.creationTime && ', ' + new Date(post.creationTime).toLocaleString()}
        </div>
        <div className="body"><p>{post.text}</p></div>
    </article>
);

const Post = () => {
    const {id} = useParams()
    const [post, setPost] = useState(null)
    const [error, setError] = useState(false)
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        let active = true
        setPost(null)
        setError(false)
        setNotFound(false)

        axios.get(`/api/posts/${id}`)
            .then((response) => {
                if (!active) return
                setPost(response.data)
            })
            .catch((err) => {
                if (!active) return
                const status = err.response?.status
                if (status === 404 || status === 400) {
                    setNotFound(true)
                } else {
                    setError(true)
                }
            })

        return () => { active = false }
    }, [id])

    if (notFound) return <Navigate to="/404" replace/>
    if (error) return <p role="alert">Could not load post.</p>
    if (post === null) return <p>Loading post...</p>

    return <PostArticle post={post}/>
};

export default Post;
