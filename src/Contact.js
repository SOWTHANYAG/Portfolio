import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
    const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    
    emailjs.sendForm(
      'your_service_id',     
      'your_template_id',    
      form.current,
      'your_public_key'      
    )

    .then((result) => {
        alert("Message sent successfully!");
        form.current.reset(); // Clear the form after submission
    }, (error) => {
        alert("Failed to send message. Please try again.");
        console.log(error.text);
    });
  };
  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Me</h1>
      
      <div className="contact-container">
        {/* Left: Contact Form */}
          <form ref={form} onSubmit={sendEmail} className="contact-form">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" placeholder="Enter your full name" required />

          <label htmlFor="email">Email address</label>
          <input type="email" id="email" name="email" placeholder="Enter your email" required />
          <small>We'll never share your email with anyone else.</small>

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="4" placeholder="Your message here..." required></textarea>

          <button type="submit" className="submit-btn">Submit</button>
        </form>

        {/* Right: Google Map */}
        <div className="map">
          <iframe
  title="Tiruchengode"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.4462376452566!2d77.890965775034!3d11.379028749326269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96191aa62873b%3A0xcbcc6272306596d2!2sTiruchengode%2C%20Tamil%20Nadu%20637211!5e0!3m2!1sen!2sin!4v1721470254719!5m2!1sen!2sin"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
        </div>
      </div>

      {/* Footer Section */}
      <div className="get-started-section">
        <p className="get-started-text">Ready to Get started?<br />Talk to us today</p>
        <button className="get-started-btn">Get Started</button>
      </div>
    </div>
  );
};

export default Contact;
