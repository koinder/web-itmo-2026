import React from 'react';
import {PostArticle} from "../Post/Post";

const Index = ({posts, error, reloadPosts}) => {
    if (error) return <p role="alert">Could not load posts. <button onClick={reloadPosts}>Try again</button></p>
    if (posts === null) return <p>Loading posts...</p>
    if (posts.length === 0) return <p>No posts yet.</p>

    return (
        <div>
            {posts.map((post) => (
                <PostArticle key={post.id} post={post}/>
            ))}
        </div>
    )
};

export default Index;