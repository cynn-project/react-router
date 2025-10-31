import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Pesan terkirim! Terima kasih telah menghubungi EduCare 😊");
  };

  return (
    <div>
      <h2>Contact Us</h2>
      <p>Silakan kirim pesan jika kamu ingin memberi saran, bertanya, atau bekerja sama.</p>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px", width: "70%", margin: "auto" }}>
        <input type="text" name="name" placeholder="Your Name" required onChange={handleChange}
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #aac4ff" }} />

        <input type="email" name="email" placeholder="Your Email" required onChange={handleChange}
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #aac4ff" }} />

        <textarea name="message" rows="4" placeholder="Your Message" required onChange={handleChange}
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #aac4ff" }} ></textarea>

        <button type="submit" style={{ padding: "12px", background: "#6f8df7", color: "white", borderRadius: "8px", border: "none", cursor: "pointer" }}>
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
