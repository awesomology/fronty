import { useState } from 'react';
import api from '../api/axiosConfig';

function NewsletterForm() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');

    const handleSubscribe = async (e) => {
        e.preventDefault();
        try {
            await api.post('/subscribe/', { email });
            setStatus('Subscribed successfully!');
            setEmail('');
        } catch (err) {
            setStatus(err.response?.data?.error || 'Something went wrong.');
        }
    };

    return (
        <form onSubmit={handleSubscribe}>
            <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="Email address" 
                required 
            />
            <button type="submit">Subscribe</button>
            {status && <p>{status}</p>}
        </form>
    );
}

export default NewsletterForm