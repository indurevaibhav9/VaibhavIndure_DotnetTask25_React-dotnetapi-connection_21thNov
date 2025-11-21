import React from 'react'
import { register } from '../Api/EcomerceApi';
import UserContext from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

function Register()
{
    const { setUser } = React.useContext(UserContext);
    const navigate = useNavigate();
    const handleSubmit = async (e) =>
    {
        e.preventDefault();
        // Handle registration logic here
        const result = await register({
            name: e.target.name.value,
            email: e.target.email.value,
            phone: e.target.phone.value,
            userName: e.target.userName.value,
            password: e.target.password.value
        });
        if (result)
        {
            alert('Registration successful!');
            setUser(result);
            navigate('/');

        }
        else
        {
            alert('Registration failed. Please try again.');
        }
    }

    return (
        <div className="container app-main">
            <h2 className="page-title">Register</h2>
            <form className="form-card" onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text" name="name" required />
                </div>
                <div>
                    <label>Email:</label>
                    <input type="email" name="email" required />
                </div>
                <div>
                    <label>Phone:</label>
                    <input type="tel" name="phone" />
                </div>
                <div>
                    <label>User Name:</label>
                    <input type="text" name="userName" required />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" name="password" required />
                </div>
                <div className="mt-1">
                    <button type="submit">Register</button>
                </div>
            </form>
        </div>
    )
}

export default Register