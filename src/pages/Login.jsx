import React, { useContext, useState } from 'react'
import { login } from '../Api/EcomerceApi';
import UserContext from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

function Login()
{
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();
    const handleSubmit = async (e) =>
    {
        e.preventDefault();
        // Handle login logic here
        const result = await login({
            userName: e.target.userName.value,
            Password: e.target.Password.value
        });

        console.log('Login result:', result);
        if (result)
        {
            localStorage.setItem('token', JSON.stringify(result));
            alert('Login successful!');
            setUser(result);
            navigate('/');
        } else
        {
            alert('Login failed. Please check your credentials.');
        }
    }
    return (
        <div className="container app-main">
            <h2 className="page-title">Login</h2>
            <form className="form-card" onSubmit={handleSubmit}>
                <label>Username:</label>
                <input type="text" name="userName" required />

                <label>Password:</label>
                <input type="password" name="Password" required />

                <div className="mt-1">
                    <button type="submit">Login</button>
                </div>
            </form>
        </div>
    )
}

export default Login