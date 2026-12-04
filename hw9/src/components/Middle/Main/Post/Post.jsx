import React from 'react';

const Post = ({post, setPage, showComments = false}) => {
    const comments = post.comments ?? []

    return (
        <article>
            {showComments ? (
                <h1 className="title">{post.title}</h1>
            ) : (
                <h2 className="title"><a href="#" onClick={(event) => {
                    event.preventDefault()
                    setPage(post.id)
                }}>{post.title}</a></h2>
            )}
            <div className="body"><p>{post.text}</p></div>
            <div className="footer">
                <span className="right">Comments: {comments.length}</span>
            </div>
            {showComments && (
                <section>
                    <h2>Comments</h2>
                    {comments.length === 0 ? <p>No comments yet.</p> : (
                        <ul>
                            {comments.map((comment) => (
                                <li key={comment.id}>
                                    <strong>{comment.author}</strong>
                                    <p>{comment.text}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            )}
        </article>
    );
};

export default Post;