import React from 'react';
import {Navigate, useParams} from "react-router-dom";

const Index = ({posts, error, reloadPosts}) => {
    const {id} = useParams()
    if (error) return <p role="alert">Could not load posts. <button onClick={reloadPosts}>Try again</button></p>
    if (posts === null) return <p>Loading posts...</p>
    const visiblePosts = id ? posts.filter(post => String(post.id) === id) : posts
    if (id && visiblePosts.length === 0) return <Navigate to="/404" replace/>
    if (posts.length === 0) return <p>No posts yet.</p>

    return (
        <div>
            {visiblePosts.map((post) => (
                <article key={post.id}>
                    <h2 className="title">{post.title}</h2>
                    <div className="information">
                        By {post.user.login}{post.creationTime && ', ' + new Date(post.creationTime).toLocaleString()}
                    </div>
                    <div className="body"><p>{post.text}</p></div>
                </article>
            ))}
        </div>
    )
};

export default Index;