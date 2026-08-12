export const projects = [
  {
    id: 1,
    title: "EdgeGuard",
    description:
      "An AI-powered Edge IoT framework that detects concept drift and automatically retrains deployed machine learning models. Combines hybrid drift detection with resource-aware adaptation to ensure reliable real-time predictions. (Ongoing Research Project)",
    image: "/projects/edgeguard.png",
    featured: true,
    status: "Ongoing",
    technologies: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "Edge AI",
      "IoT",
      "SQLite",
    ],
    github: "https://github.com/Aswathi-m7/EdgeGuard",
    demo: "",
  },

  {
    id: 2,
    title: "AI PDF Summarizer",
    description:
      "An AI-powered web application that extracts text from PDF documents and generates structured summaries using Google Gemini AI. Supports fast PDF processing with a responsive Next.js interface.",
    image: "/projects/ai-pdf-summarizer.png",
    featured: true,
    status: "Completed",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Gemini AI",
      "React",
      "Vercel",
    ],
    github: "https://github.com/Aswathi-m7/ai-pdf-summarizer",
    demo: "https://ai-pdf-summarizer-rosy.vercel.app",
  },

  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A responsive developer portfolio built using Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    image: "/images/portfolio.png",
    featured: false,
    status: "Ongoing",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    github: "https://github.com/Aswathi-m7/portfolio-website",
    demo: "",
  },

  {
    id: 4,
    title: "AI-Agent — Python Chatbot",
    description:
      "A lightweight Python chatbot that interacts with large language models through the Hugging Face Inference API. Features an interactive CLI, environment-based API configuration, and a modular design that can be extended with new models and tools.",
    image: "/projects/ai-agent.png",
    featured: false,
    status: "Completed",
    technologies: [
      "Python",
      "Hugging Face API",
      "Requests",
      "python-dotenv",
      "uv",
    ],
    github: "https://github.com/Aswathi-m7/AI-Agent",
    demo: "",
  },

  {
    id: 5,
    title: "Telco Customer Churn Prediction",
    description:
      "A stacked ensemble machine learning system that combines XGBoost, a Neural Network, and a Meta-Model to predict customer churn. Includes a Streamlit dashboard, probability calibration, and Gemini-powered retention recommendations for business decision-making.",
    image: "/projects/telco-churn.png",
    featured: true,
    status: "Completed",
    technologies: [
      "Python",
      "XGBoost",
      "Neural Networks",
      "Scikit-learn",
      "Streamlit",
      "Gemini AI",
    ],
    github:
      "https://github.com/ap2ko5/telco-customer-churn-prediction",
    demo: "",
  },

  {
    id: 6,
    title: "Faculty Allocation System",
    description:
      "A full-stack web application for intelligent faculty-to-course allocation using optimization algorithms. Combines constraint-based allocation, workload balancing, faculty preferences, and course expertise through a React frontend and Flask/PostgreSQL backend.",
    image: "/projects/faculty-allocation.png",
    featured: true,
    status: "Ongoing",
    technologies: [
      "React",
      "Python",
      "Flask",
      "PostgreSQL",
      "TypeScript",
      "PuLP",
      "Docker",
    ],
    github:
      "https://github.com/ap2ko5/Faculty-Allocation-System",
    demo: "",
  },

  {
    id: 7,
    title: "Full Stack To-Do List",
    description:
      "A full-stack task management application with secure user authentication and complete CRUD functionality. Built with React, Django REST Framework, and MySQL, featuring REST APIs, user-specific task management, and cloud deployment.",
    image: "/projects/todo-list.png",
    featured: false,
    status: "Completed",
    technologies: [
      "React",
      "Django",
      "Django REST Framework",
      "MySQL",
      "REST API",
      "Netlify",
      "Render",
    ],
    github:
      "https://github.com/Aswathi-m7/To_do_list",
    demo: "https://my-todo-app-abc.netlify.app",
  },

  {
    id: 8,
    title: "Task Manager",
    description:
      "A full-stack task management application that enables users to create, update, organize, and track tasks with priority levels and status management. Built using React, Django REST Framework, and MySQL with RESTful APIs and cloud deployment.",
    image: "/projects/task-manager.png",
    featured: false,
    status: "Completed",
    technologies: [
      "React",
      "Django",
      "Django REST Framework",
      "MySQL",
      "REST API",
      "Netlify",
      "Render",
    ],
    github:
      "https://github.com/Aswathi-m7/task-manager",
    demo: "https://task77manager.netlify.app",
  },
];