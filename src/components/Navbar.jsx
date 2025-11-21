import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import UserContext from '../context/UserContext';

function Navbar()
{
    const { user, setUser } = useContext(UserContext);

    const handleLogout = () =>
    {
        setUser(null);
        window.location.reload();
    }

    return (
        <header>
            <nav className="navbar">
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
                <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
                <NavLink to="/orders" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Orders</NavLink>
                <div className="spacer" />
                {
                    user ? (
                        <>
                            <span className="welcome">Welcome {user.userName}</span>
                            <button className="logout-button" onClick={handleLogout} >Logout</button>
                        </>

                    ) : (
                        <>
                            <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Login</NavLink>
                            <NavLink to="/register" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Register</NavLink>
                        </>
                    )
                }
            </nav>
        </header>
    )
}

export default Navbar