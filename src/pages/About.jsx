import React from 'react'

function About()
{
    return (
        <div className="container app-main">
            <h2 className="page-title">About Us</h2>

            <section>
                <p>
                    Welcome to our e-commerce demo. This small app demonstrates connecting a
                    React front-end to a .NET backend with basic auth, product and order
                    listing, and simple error handling.
                </p>

                <h3 className="mt-2">Our mission</h3>
                <p>
                    To provide a minimal, clear example that helps you learn how to build
                    modern web apps using React and .NET APIs.
                </p>

                <h3 className="mt-2">Team</h3>
                <ul>
                    <li>Product: Demo Catalog</li>
                    <li>API: .NET backend</li>
                    <li>Frontend: React + Vite</li>
                </ul>
            </section>
        </div>
    )
}

export default About