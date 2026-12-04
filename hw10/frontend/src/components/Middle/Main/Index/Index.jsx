import React from 'react';

const Index = ({posts, error, reloadPosts}) => {
    if (error) return <p role="alert">Could not load posts. <button onClick={reloadPosts}>Try again</button></p>
    if (posts === null) return <p>Loading posts...</p>
    if (posts.length === 0) return <p>No posts yet.</p>

    return (
        <div>
            {posts.map((post) => (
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