require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Project = require("./models/Project");

const sampleProjects = [
  {
    title: "WasteZero – Environmental Impact Management Platform",
    description:
      "Full-stack platform for NGOs, volunteers, and admins with multi-role dashboards, analytics, JWT auth, OTP verification, real-time communication via Socket.IO, and impact tracking with charts and event workflows.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    githubLink: "https://github.com/subisha/wastezero",
    liveLink: "",
  },
  {
    title: "Hospital Management System",
    description:
      "Backend system for managing patient records with REST APIs for storing and retrieving patient, doctor, and appointment data.",
    techStack: ["Spring Boot", "Java", "MySQL", "REST API"],
    githubLink: "https://github.com/subisha/hospital-management",
    liveLink: "",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A clean, minimal MERN-stack portfolio with an admin panel to manage projects and a contact form backed by MongoDB.",
    techStack: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    githubLink: "https://github.com/subisha/portfolio",
    liveLink: "",
  },
];

(async () => {
  await connectDB();
  await Project.deleteMany();
  await Project.insertMany(sampleProjects);
  console.log("✅ Sample projects inserted");
  await mongoose.disconnect();
})();
