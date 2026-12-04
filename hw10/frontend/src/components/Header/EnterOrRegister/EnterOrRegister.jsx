import React, {useState} from 'react';
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";

const EnterOrRegister = ({login, setLogin}) => {

    const router = useNavigate()

    return (
        <div className="enter-or-register-box">
            {login
                ?
                <>
                    {login}
                    <a href="#" onClick={(event) => {
                        setLogin(null)
                        localStorage.removeItem("jwt")
                        event.preventDefault()
                    }}>
                        Logout
                    </a>
                </>
                :
                <>
                    <a href="#" onClick={(event) => {
                        router("/enter")
                        event.preventDefault()
                    }}>Enter</a>
                    <Link to="/register">Register</Link>
                </>
            }
        </div>
    );
};

export const Register = ({setLogin}) => {
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const router = useNavigate()

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (submitting) return
        const form = event.currentTarget
        const data = new FormData(form)
        const login = data.get('login')
        const password = data.get('password')

        if (login.length < 2 || login.length > 30) {
            setError('Login must contain 2 to 30 characters')
            return
        }
        if (!/^[a-z]+$/.test(login)) {
            setError('Login must contain only lowercase English letters')
            return
        }
        if (password.length < 1 || password.length > 60) {
            setError('Password must contain 1 to 60 characters')
            return
        }

        setSubmitting(true)
        try {
            const response = await axios.post('/api/users', {login, password})
            if (!form.isConnected) return
            localStorage.setItem('jwt', response.data)
            setLogin(login)
            router('/', {replace: true})
        } catch (error) {
            const message = error.response?.data
            setError(typeof message === 'string' ? message : 'Could not register. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="register form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit} onChange={() => setError('')}>
                    <div className="field">
                        <div className="name"><label htmlFor="register-login">Login</label></div>
                        <div className="value"><input id="register-login" name="login" autoComplete="username" autoFocus/></div>
                    </div>
                    <div className="field">
                        <div className="name"><label htmlFor="register-password">Password</label></div>
                        <div className="value"><input id="register-password" name="password" type="password" autoComplete="new-password"/></div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value="Register" disabled={submitting}/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EnterOrRegister;