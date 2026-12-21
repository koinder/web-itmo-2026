import React from 'react';
import Post from "../Post/Post";

const Index = ({posts, setPage}) => {
    return (
        <div>
            {posts.map((post) => (
                <Post key={post.id} post={post} setPage={setPage}/>
            ))}
        </div>
    );
};

export default Index;