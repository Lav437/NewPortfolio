import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_8dnnm0j',   // EmailJS Service ID
      'template_7cmeoen',  // EmailJS Template ID
      formData,            // formData contains name, email, subject, message
      'AiYaA6dVvCR3gqxTV'    // EmailJS Public Key
    )
    .then(() => {
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    })
    .catch(() => setStatus('Failed to send message. Try again later.'));
  };

  return (
    <section id="contact" className="p-8 md:p-16 lg:p-24 bg-gray-100 mt-16">
      <div className="w-full max-w-md mx-auto p-8 bg-[#E7DCCF] border border-gray-300 shadow-md">
        <h2 className="text-3xl font-serif font-bold text-center mb-6 text-gray-800">Get in Touch</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name *"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-400 focus:outline-none focus:border-blue-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-400 focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full p-2 border border-gray-400 focus:outline-none focus:border-blue-500"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-2 border border-gray-400 focus:outline-none focus:border-blue-500"
          />
          <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-full hover:bg-[#E7DCCF] border-2 border-blue-500 hover:text-black transition duration-300 ease-in-out font-semibold">
            Send Message
          </button>
        </form>
        {status && <p className="mt-4 text-center text-green-600">{status}</p>}
      </div>
    </section>
  );
};

export default Contact;
