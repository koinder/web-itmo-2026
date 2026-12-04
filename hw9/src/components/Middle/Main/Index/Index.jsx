import React from 'react';

const Index = ({posts}) => {
    return (
        <div>
            {posts.map((post) => (
                <article key={post.id}>
                    <h2 className="title">{post.title}</h2>
                    <div className="body"><p>{post.text}</p></div>
                    <div className="footer">
                        <span className="right">Comments: {post.comments?.length ?? 0}</span>
                    </div>
                </article>
            ))}
        </div>
    );
};

export default Index;