/**
 * Central portfolio content configuration.
 * Update values here as details are provided.
 */
const PORTFOLIO_DATA = {
  meta: {
    title: "Amit Vasava — Full-Stack Developer",
    description: "Personal portfolio of Amit Vasava, a Full-Stack Developer based in Anand, Gujarat, India.",
  },
  profile: {
    firstName: "Amit",
    lastName: "Vasava",
    fullName: "Amit Vasava",
    monogram: "AV",
    role: "Full-Stack Developer",
    availability: "Open to internship & full-time roles",
    location: "Anand, Gujarat, India",
    tagline:
      "I build responsive, full-stack web applications using React.js, Node.js, Express, and MongoDB.",
    about: [
      "I'm Amit Vasava, a Full-Stack Developer based in Anand, Gujarat, India, with a Diploma in Computer Engineering completed in 2023. I enjoy turning ideas into fast, responsive, and user-friendly web applications.",
      "On the frontend, I craft clean interfaces with HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, and React.js. On the backend, I build reliable server logic and APIs using Node.js, Express.js, and MongoDB—and I'm currently open to internship and full-time opportunities."
    ],
    highlights: [
      { label: "Focus", value: "Full-Stack (MERN) Web Apps" },
      { label: "Education", value: "Diploma in Computer Engg (2023)" },
      { label: "Location", value: "Anand, Gujarat, India" }
    ],
    avatarUrl: "", // Optional path e.g. "assets/avatar.jpg"
    resumeUrl: "#" // Optional path e.g. "assets/resume.pdf"
  },
  skills: [
    {
      category: "Frontend",
      items: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "JavaScript", "React.js"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js"]
    },
    {
      category: "Database",
      items: ["MongoDB"]
    }
  ],
  projects: [
    {
      title: "ShopEase — Stripe E-Commerce",
      category: "Full-Stack",
      year: "2026",
      description:
        "Full-stack e-commerce platform with JWT authentication, product catalog, cart drawer, order tracking, and Stripe Hosted Checkout plus an instant test simulator.",
      tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      liveUrl: "",
      repoUrl: "https://github.com/Amit11022/stripe-ecommerce",
      accent: "indigo"
    },
    {
      title: "Flipkart Clone (MERN)",
      category: "Full-Stack",
      year: "2026",
      description:
        "Full-stack e-commerce clone featuring a React + Vite frontend and an Express/MongoDB backend with JWT auth, validation, and Multer uploads.",
      tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      liveUrl: "https://flipkart-clone-two-pi.vercel.app",
      repoUrl: "https://github.com/Amit11022/flipkart-clone",
      accent: "emerald"
    },
    {
      title: "DataTable Manager",
      category: "Full-Stack",
      year: "2026",
      description:
        "Server-rendered data management web application built with Node.js, Express, EJS templates, Express Validator, and Mongoose/MongoDB.",
      tags: ["Node.js", "Express", "EJS", "MongoDB"],
      liveUrl: "https://data-table-node-js.vercel.app",
      repoUrl: "https://github.com/Amit11022/DataTable-NodeJs",
      accent: "indigo"
    },
    {
      title: "Movies Library",
      category: "Frontend",
      year: "2026",
      description:
        "Interactive movie catalog web app built with React, Redux, React Router, Axios, and Bootstrap for browsing and managing movie collections.",
      tags: ["React", "Redux", "Bootstrap", "Axios"],
      liveUrl: "https://movies-library-blue.vercel.app",
      repoUrl: "https://github.com/Amit11022/Movies_Library",
      accent: "amber"
    },
    {
      title: "JWT Auth Lab",
      category: "Backend",
      year: "2026",
      description:
        "RESTful authentication backend implementing password hashing with bcryptjs, JSON Web Tokens, custom auth middleware, and Mongoose user models.",
      tags: ["Node.js", "Express", "MongoDB", "JWT", "bcryptjs"],
      liveUrl: "",
      repoUrl: "https://github.com/Amit11022/jwt-lab",
      accent: "emerald"
    },
    {
      title: "Blog Project",
      category: "Frontend",
      year: "2026",
      description:
        "Multi-page blog frontend built with React, Vite, and React Router DOM for clean client-side navigation and responsive reading layouts.",
      tags: ["React", "Vite", "React Router", "JavaScript"],
      liveUrl: "",
      repoUrl: "https://github.com/Amit11022/Blog_Project",
      accent: "amber"
    }
  ],
  experience: [
    {
      role: "Your Current or Most Recent Role",
      organization: "Company or University Name",
      period: "2024 — Present",
      summary:
        "Brief overview of your primary responsibilities, leadership, or academic focus.",
      bullets: [
        "Built and shipped key features with measurable improvements in speed or usability.",
        "Collaborated across design and engineering to deliver reliable releases."
      ]
    },
    {
      role: "Diploma in Computer Engineering",
      organization: "College / Polytechnic Name (To be updated)",
      period: "Completed 2023",
      summary:
        "Built a strong foundation in programming, web technologies, database systems, and software fundamentals.",
      bullets: [
        "Learned core computer engineering concepts and full-stack web development fundamentals.",
        "Applied HTML, CSS, JavaScript, and backend concepts across academic and personal projects."
      ]
    }
  ],
  contact: {
    email: "hello@example.com",
    heading: "Let's build something together.",
    subtext:
      "Have a project in mind, a role to discuss, or just want to connect? My inbox is always open.",
    socials: [
      { label: "GitHub", url: "https://github.com/Amit11022", icon: "github" },
      { label: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
      { label: "X / Twitter", url: "https://x.com", icon: "twitter" }
    ]
  }
};
