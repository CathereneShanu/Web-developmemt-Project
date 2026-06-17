import { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setStatus('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all fields before sending your message.');
      return;
    }

    setStatus('Your message has been sent successfully. We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="form-card">
          <h3 className="mb-3">Contact Us</h3>
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <h6>Office</h6>
              <p className="mb-1">123 Health Avenue</p>
              <p>City Center, India</p>
            </div>
            <div className="col-md-4">
              <h6>Email</h6>
              <p className="mb-1">support@bloodbank.com</p>
              <p>admin@bloodbank.com</p>
            </div>
            <div className="col-md-4">
              <h6>Emergency</h6>
              <p className="mb-1">+91 91111 22334</p>
              <p>Available 24/7</p>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            {status && <div className="alert alert-success">{status}</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="col-12">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="5"
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-danger mt-4">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
