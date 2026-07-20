import express from 'express';
import cors from 'cors';

const app = express();
let PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory store for contact form messages
const messagesStore = [];

// Sample project data endpoint
const projectsData = [
  {
    id: 1,
    title: "Budget Buddy",
    subtitle: "Personal Finance & Budget Tracker",
    description: "A comprehensive full-stack web application designed to empower users to track daily expenses, set category budgets, and analyze spending habits with interactive charts and insights.",
    category: "Full Stack",
    tags: ["React", "Node.js", "Express", "Tailwind CSS", "Finance"],
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
    badgeColor: "indigo",
    highlights: [
      "Dynamic expense logging and category management",
      "Visual financial breakdown charts",
      "Secure user settings and budget goal tracking"
    ]
  },
  {
    id: 2,
    title: "Roll the Dice Game",
    subtitle: "Interactive Logic & Strategy Web Game",
    description: "An engaging browser-based game built with HTML, CSS, and modern JavaScript logic. Features dynamic turn switching, score keeping, and fluid UI animations.",
    category: "Games",
    tags: ["JavaScript", "HTML5", "CSS3", "Interactive UI"],
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
    badgeColor: "purple",
    highlights: [
      "Real-time game state management",
      "Responsive dice animations and audio feedback",
      "Player vs Player custom round rules"
    ]
  },
  {
    id: 3,
    title: "AI Prompt & Learning Hub",
    subtitle: "Generative AI Developer Toolkit",
    description: "A developer dashboard designed during Full Stack & Gen AI studies at GNIOT to prompt, curate, and optimize web app code snippets with generative AI models.",
    category: "Full Stack",
    tags: ["React", "Gen AI", "Tailwind CSS", "REST API"],
    featured: false,
    liveUrl: "#",
    githubUrl: "#",
    badgeColor: "pink",
    highlights: [
      "GenAI prompt template manager",
      "Code snippet formatting and copy system",
      "Interactive learning modules"
    ]
  }
];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Projects Endpoint
app.get('/api/projects', (req, res) => {
  res.json({ success: true, projects: projectsData });
});

// Contact Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please fill in all required fields (Name, Email, Message).'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  const newEntry = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    subject: (subject || 'General Inquiry').trim(),
    message: message.trim(),
    date: new Date().toISOString()
  };

  messagesStore.push(newEntry);
  console.log(`[CONTACT RECEIVED] From: ${newEntry.name} <${newEntry.email}> - Subject: ${newEntry.subject}`);

  return res.status(200).json({
    success: true,
    message: `Thank you ${newEntry.name}! Your message has been sent successfully. Tanwi will get back to you shortly.`,
    entry: { id: newEntry.id, date: newEntry.date }
  });
});

function startServer(portToTry) {
  const server = app.listen(portToTry, () => {
    console.log(`🚀 Node.js Express server running on port ${portToTry}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`⚠️ Port ${portToTry} is in use, trying port ${portToTry + 1}...`);
      startServer(portToTry + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(PORT);
