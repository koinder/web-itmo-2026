import React, {useState} from 'react';

const EnterOrRegister = ({user, setUser, setPage}) => {

    return (
        <div className="enter-or-register-box">
            {user
                ?
                <>
                    {user.name} ({user.login})
                    <a href="#" onClick={(event) => {
                        setUser(null)
                        event.preventDefault()
                    }}>
                        Logout
                    </a>
                </>
                :
                <>
                    <a href="" onClick={(event) => {
                        setPage('enter')
                        event.preventDefault()
                    }}>Enter</a>
                    <a href="" onClick={(event) => {
                        setPage('register')
                        event.preventDefault()
                    }}>Register</a>
                </>
            }
        </div>
    );
};

export const Register = ({users, createUser, setPage}) => {
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const login = data.get('login')
        const name = data.get('name')

        if (login.length < 3 || login.length > 16) {
            setError('Login must contain 3 to 16 characters')
            return
        }
        const lowercaseLetters = /^[a-z]+$/
        if (!lowercaseLetters.test(login)) {
            setError('Login must contain only lowercase English letters')
            return
        }
        if (users.some((user) => user.login === login)) {
            setError('Login is already taken')
            return
        }
        if (name.trim().length === 0 || [...name].length > 32) {
            setError('Name must contain 1 to 32 characters')
            return
        }
        createUser({login, name: name.trim()})
        setPage('enter')
    }

    return (
        <div className="register form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit} onChange={() => setError('')}>
                    <div className="field">
                        <div className="name"><label htmlFor="register-login">Login</label></div>
                        <div className="value"><input id="register-login" name="login" autoFocus/></div>
                    </div>
                    <div className="field">
                        <div className="name"><label htmlFor="register-name">Name</label></div>
                        <div className="value"><input id="register-name" name="name"/></div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EnterOrRegister;