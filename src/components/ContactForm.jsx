function ContactForm() {
    const [formData, setFormData] = useState({ email: '', subject: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/contact/', formData);
            setStatus('Message sent successfully!');
            setFormData({ email: '', subject: '', message: '' });
        } catch (err) {
            setStatus('Failed to send message.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
            <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required />
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" required />
            <button type="submit">Send Message</button>
            {status && <p>{status}</p>}
        </form>
    );
}

export default ContactForm