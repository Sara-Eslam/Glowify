import React from "react";


export default function Contact() {
  return (
    <div className="contact-page">
      <h2 className="page-title">Get in Touch</h2>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button className="shop-btn" type="submit">Send Message</button>
      </form>
    </div>
  );
}
