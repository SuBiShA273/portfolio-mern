import React, { useState } from "react";
import api from "../api";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending…");
    try {
      await api.post("/contact", form);
      setStatus("✅ Message sent!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("❌ " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <section>
      <h1>Contact</h1>
      <form onSubmit={onSubmit} className="form">
        <label>Name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>Email
          <input type="email" name="email" value={form.email} onChange={onChange} required />
        </label>
        <label>Message
          <textarea name="message" rows="5" value={form.message} onChange={onChange} required />
        </label>
        <button type="submit" className="btn">Send</button>
        {status && <p>{status}</p>}
      </form>
    </section>
  );
}
