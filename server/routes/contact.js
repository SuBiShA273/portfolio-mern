const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

// POST /api/contact — save contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ error: "All fields required" });

    const saved = await Contact.create({ name, email, message });
    res.status(201).json({ ok: true, id: saved._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
