import React, {useRef, useState} from 'react';
import {useNavigate} from "react-router-dom";

const WritePost = ({createPost}) => {

    const titleInputRef = useRef(null)
    const textInputRef = useRef(null)
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const router = useNavigate()

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (submitting) return
        const title = titleInputRef.current.value
        const text = textInputRef.current.value
        if (title.trim().length === 0 || text.trim().length === 0) {
            setError('Title or text can not be empty')
            return
        }
        setSubmitting(true)
        try {
            await createPost({title, text})
            if (titleInputRef.current) router("/")
        } catch (error) {
            const message = error.response?.data
            setError(typeof message === 'string' ? message : 'Could not publish the post')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="form">
            <div className="header">Write Post</div>
            <div className="body">
                <form method="post" action="" onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="writePost"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="title">Title</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="title"
                                maxLength={60}
                                name="title"
                                ref={titleInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="text">Text</label>
                        </div>
                        <div className="value">
                            <textarea
                                id="text"
                                maxLength={65000}
                                name="text"
                                ref={textInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="button-field">
                        <input type="submit" value="Write" disabled={submitting}/>
                    </div>
                    {error
                        ? <div className={'error'} role="alert">{error}</div>
                        : null
                    }
                </form>
            </div>
        </div>
    );
};

export default WritePost;