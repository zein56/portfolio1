// Mock data for portfolio

export const personalInfo = {
  name: "Zein",
  title: "Full Stack Developer",
  bio: "Passionate developer creating modern web applications with a nostalgic Windows 95 aesthetic. Specialized in React, Node.js, and creative UI design.",
  email: "zein80045@gmail.com",
  github: "https://github.com/zein56",
  linkedin: "https://www.linkedin.com/in/m-zein-zammar-a6b27130a/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3B0Md4MMQ7RUiNRxR5vV%2FXlA%3D%3D",
  location: "Istanbul, Turkey"
};

export const projects = [
  {
    id: 1,
    title: "Her Yer Temiz",
    description: "Nature is our home, and how we care for it shapes our future. The Her Yer Temiz (Clean Everywhere) project is more than just a cleanup initiative; it is a journey to build a greener and more conscious society.From our city streets to our coastlines, and from parks to forests, we aim to spark a movement of environmental awareness. We believe that change begins with a single step, but grows through collective action. Join us in making the world shine!",
    techStack: ["node.js", "react.js", "Mysql"],
    githubUrl: "https://heryertemiz.com.tr/",
    liveUrl: "https://heryertemiz.com.tr/",
    imageUrl: "https://heryertemiz.com.tr/static/media/logo4.e7a053863fda7f57d5e3.png"
  },
  {
    id: 2,
    title: "tetris",
    description: "Collaborative task manager with real-time updates and team features",
    techStack: ["JS", "HTML", "CSS"],
    githubUrl: "https://github.com/zein56/tetris-.",
    liveUrl: "https://zein56.github.io/tetris-./",
    imageUrl: "https://img.icons8.com/?size=100&id=UIyvnunKH4yM&format=png&color=000000"
  },
  {
    id: 3,
    title: "moon Game",
    description: "Beautiful weather app with forecasts and location-based alerts",
    techStack: ["JS", "HTML", "CSS"],
    githubUrl: "https://github.com/zein56/moon-game-.",
    liveUrl: "https://zein56.github.io/moon-game-./",
    imageUrl: "https://github.com/zein56/moon-game-./blob/main/GameTitle.gif?raw=true"
  },
  {

    id: 4,
    title: "tic-tac-toe",
    description: "Full-stack e-commerce application with payment integration and admin dashboard",
    techStack: ["JS", "HTML", "CSS"],
    githubUrl: "https://github.com/zein56/tic-tac-.",
    liveUrl: "https://zein56.github.io/tic-tac-./",
    imageUrl: "https://a0.anyrgb.com/pngimg/1104/1804/tic-tac-toe-tic-tac-tic-8bit-black-m-games-recreation-video-game-point-game.png"
  }

];

export const skills = [
  // Frontend
  { id: 1, name: "React", level: 90, category: "frontend" },
  { id: 2, name: "JavaScript/TypeScript", level: 95, category: "frontend" },
  { id: 3, name: "HTML/CSS", level: 95, category: "frontend" },
  // { name: "Vue.js", level: 75, category: "frontend" },
  // { name: "Next.js", level: 80, category: "frontend" },

  // Backend
  { id: 4, name: "Node.js", level: 85, category: "backend" },
  { id: 5, name: "C++", level: 80, category: "backend" },
  { id: 6, name: "MongoDB", level: 35, category: "backend" },
  { id: 7, name: "ASP.NET", level: 65, category: "backend" },
  // { name: "PostgreSQL", level: 70, category: "backend" },
  // { name: "REST APIs", level: 85, category: "backend" },

  // Tools
  { id: 9, name: "Git", level: 90, category: "tools" },
  { id: 10, name: "Docker", level: 65, category: "tools" },
  { id: 11, name: "AWS", level: 60, category: "tools" },
  { id: 12, name: "Figma", level: 80, category: "tools" },
  { id: 13, name: "VS Code", level: 95, category: "tools" }
];

export const dashboardStats = {
  totalProjects: projects.length,
  totalSkills: skills.length,
  yearsExperience: 3
};

export const recentActivities = [
  { id: 1, text: "Completed E-Commerce Platform", icon: "📁", timestamp: new Date('2024-01-05') },
  { id: 2, text: "Added new skill: Docker", icon: "🎯", timestamp: new Date('2024-01-03') },
  { id: 3, text: "Updated portfolio design", icon: "🎨", timestamp: new Date('2024-01-01') },
  { id: 4, text: "Started Task Management project", icon: "📁", timestamp: new Date('2023-12-28') }
];