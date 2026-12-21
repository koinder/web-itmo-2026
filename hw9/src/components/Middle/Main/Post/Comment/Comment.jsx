import React from 'react';

const Comment = ({comment}) => {
    return (
        <li>
            <strong>{comment.author}</strong>
            <p>{comment.text}</p>
        </li>
    );
};

export default Comment;
