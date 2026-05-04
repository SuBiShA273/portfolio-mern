import React, { useEffect, useState } from "react";
import api from "../api";

const empty = { title: "", description: "", techStack: "", githubLink: "", liveLink: "" };

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const loadProjects = () => {
    api.get("/projects").then((res) => setProjects(res.data));
  };

  useEffect(() => { if (token) loadProjects(); }, [token]);

  const login = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { password });
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setPassword("");
    } catch (err) {
      setMsg("Login failed: " + (err.response?.data?.error || err.message));
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      techStack: form.techStack.split(",").map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
        setMsg("Updated ✓");
      } else {
        await api.post("/projects", payload);
        setMsg("Added ✓");
      }
      setForm(empty);
      setEditingId(null);
      loadProjects();
    } catch (err) {
      setMsg(err.response?.data?.error || err.message);
    }
  };

  const edit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || "",
      description: p.description || "",
      techStack: (p.techStack || []).join(", "),
      githubLink: p.githubLink || "",
      liveLink: p.liveLink || "",
    });
  };

  const remove = async (id) => {
    if (!confirm("Delete this project?")) return;
    await api.delete(`/projects/${id}`);
    loadProjects();
  };

  if (!token) {
    return (
      <section>
        <h1>Admin Login</h1>
        <form onSubmit={login} className="form">
          <label>Password
            <input type="password" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button className="btn" type="submit">Login</button>
          {msg && <p className="error">{msg}</p>}
        </form>
      </section>
    );
  }

  return (
    <section>
      <div className="row">
        <h1>Admin Panel</h1>
        <button className="btn ghost" onClick={logout}>Logout</button>
      </div>

      <h2>{editingId ? "Edit Project" : "Add Project"}</h2>
      <form onSubmit={submit} className="form">
        <label>Title
          <input name="title" value={form.title} onChange={onChange} required />
        </label>
        <label>Description
          <textarea name="description" rows="3" value={form.description} onChange={onChange} required />
        </label>
        <label>Tech Stack (comma separated)
          <input name="techStack" value={form.techStack} onChange={onChange} />
        </label>
        <label>GitHub Link
          <input name="githubLink" value={form.githubLink} onChange={onChange} />
        </label>
        <label>Live Link
          <input name="liveLink" value={form.liveLink} onChange={onChange} />
        </label>
        <div className="cta">
          <button className="btn" type="submit">{editingId ? "Update" : "Add"}</button>
          {editingId && (
            <button type="button" className="btn ghost"
              onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>
          )}
        </div>
        {msg && <p>{msg}</p>}
      </form>

      <h2>Existing Projects</h2>
      <ul className="admin-list">
        {projects.map((p) => (
          <li key={p._id}>
            <strong>{p.title}</strong>
            <div>
              <button className="btn small" onClick={() => edit(p)}>Edit</button>
              <button className="btn small ghost" onClick={() => remove(p._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
