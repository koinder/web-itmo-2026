import React, {useState} from 'react';

const Post = ({post, setPage, showComments = false, addComment}) => {
    const comments = post.comments ?? []
    const [text, setText] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const comment = text.trim()
        if (!comment) return
        addComment(post.id, comment)
        setText('')
    }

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
                    {addComment ? (
                        <form onSubmit={handleSubmit}>
                            <label htmlFor="comment-text">Comment</label>
                            <textarea id="comment-text" value={text} onChange={(event) => setText(event.target.value)}/>
                            <button type="submit" disabled={!text.trim()}>Add comment</button>
                        </form>
                    ) : <p>Sign in to comment.</p>}
                </section>
            )}
        </article>
    );
};

export default Post;