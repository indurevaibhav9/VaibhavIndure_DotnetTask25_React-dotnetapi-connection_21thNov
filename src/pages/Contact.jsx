import React from 'react'

function Contact()
{
    const handleSubmit = (e) =>
    {
        e.preventDefault();
        const data = {
            name: e.target.name.value,
            email: e.target.email.value,
            message: e.target.message.value,
        };
        // For demo purposes just alert the payload
        alert('Message sent — ' + JSON.stringify(data));
        e.target.reset();
    };

    return (
        <div className="container app-main">
            <h2 className="page-title">Contact Us</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                <div>
                    <p>
                        If you have questions about the demo, reach out via the form or email
                        us at <strong>support@example.com</strong>.
                    </p>
                    <p>
                        Phone: <strong>+1 (555) 123-4567</strong>
                    </p>
                </div>

                <form className="form-card" onSubmit={handleSubmit}>
                    <label>Name</label>
                    <input name="name" type="text" required />

                    <label>Email</label>
                    <input name="email" type="email" required />

                    <label>Message</label>
                    <textarea name="message" rows="5" required />

                    <div className="mt-1">
                        <button type="submit">Send Message</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Contact