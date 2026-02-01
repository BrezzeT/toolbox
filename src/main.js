import "./style.css";

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Fullstack",
  "Node.js",
  "Git",
  "Tools",
  "Database",
];

const projects = [
  // --- FRONTEND ---
  {
    id: "nextjs",
    name: "Next.js",
    subtitle: "App Router & TypeScript",
    icon: "⚡",
    color: "#ffffff",
    category: "Fullstack",
    commands: [
      { label: "Create App", code: "npx create-next-app@latest" },
      { label: "Start Dev", code: "npm run dev" },
    ],
    features: ["React 19", "Server Actions", "NextAuth"],
    structure: `app/
├── (auth)/
├── api/
├── components/
│   ├── ui/
│   └── shared/
├── lib/
└── hooks/`,
  },
  {
    id: "vite-react",
    name: "Vite + React",
    subtitle: "Fast Modern Frontend",
    icon: "⚛️",
    color: "#61DAFB",
    category: "Frontend",
    commands: [
      {
        label: "Create Vite",
        code: "npm create vite@latest . -- --template react-ts",
      },
      { label: "Install", code: "npm install" },
    ],
    features: ["Fast Refresh", "ESBuild", "Tailwind Ready"],
    structure: `src/
├── assets/
├── components/
├── hooks/
├── services/
├── App.tsx
└── main.tsx`,
  },

  // --- NODE.JS / BACKEND ---
  {
    id: "express",
    name: "Express.js",
    subtitle: "Minimalist Node.js Server",
    icon: "🚂",
    color: "#ffffff",
    category: "Node.js",
    commands: [
      { label: "Init", code: "npm init -y" },
      { label: "Install", code: "npm install express" },
      {
        label: "TypeScript Setup",
        code: "npm install -D typescript @types/express @types/node ts-node-dev",
      },
    ],
    features: ["Middleware", "Routing", "TypeScript Support"],
    structure: `src/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
└── index.ts`,
  },
  {
    id: "nestjs",
    name: "NestJS",
    subtitle: "Scalable Node.js Server",
    icon: "😻",
    color: "#e0234e",
    category: "Backend",
    commands: [
      { label: "New Project", code: "nest new project-name" },
      { label: "Generate Controller", code: "nest g co user" },
    ],
    features: ["Dependency Injection", "Modularity", "TypeScript Native"],
    structure: `src/
├── app.module.ts
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
└── main.ts`,
  },

  // --- GIT ---
  {
    id: "git-basics",
    name: "Git Cheat Sheet",
    subtitle: "Essential Git Workflow",
    icon: "🌴",
    color: "#F05032",
    category: "Git",
    commands: [
      {
        label: "Init & First Commit",
        code: 'git init && git add . && git commit -m "initial commit"',
      },
      {
        label: "Push to Remote",
        code: "git remote add origin URL && git branch -M main && git push -u origin main",
      },
      { label: "Undo Last Commit", code: "git reset --soft HEAD~1" },
    ],
    features: ["Branches", "Merging", "Reverting"],
  },

  // --- TOOLS ---
  {
    id: "docker-node",
    name: "Docker (Node.js)",
    subtitle: "Containerize your app",
    icon: "🐳",
    color: "#2496ED",
    category: "Tools",
    commands: [
      { label: "Build Image", code: "docker build -t my-app ." },
      { label: "Run Container", code: "docker run -p 3000:3000 my-app" },
    ],
    features: ["Isolated Env", "Easy Deploy", "Scalability"],
    structure: `# Dockerfile Template
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "start"]`,
  },
  {
    id: "husky",
    name: "Husky & Prettier",
    subtitle: "Better DX & Code Quality",
    icon: "🐶",
    color: "#ffffff",
    category: "Tools",
    commands: [
      { label: "Install", code: "npm install -D husky prettier lint-staged" },
      { label: "Enable Husky", code: "npx husky install" },
      {
        label: "Add Preorder",
        code: 'npx husky add .husky/pre-commit "npx lint-staged"',
      },
    ],
    features: ["Git Hooks", "Auto Format", "Anti-junk"],
  },

  // --- DATABASE ---
  {
    id: "prisma-setup",
    name: "Prisma + SQLite",
    subtitle: "Local Quick Database",
    icon: "💎",
    color: "#ffffff",
    category: "Database",
    commands: [
      {
        label: "Init Prisma",
        code: "npx prisma init --datasource-provider sqlite",
      },
      { label: "Migrate", code: "npx prisma migrate dev --name init" },
      { label: "Prisma Studio", code: "npx prisma studio" },
    ],
    features: ["Auto Schema", "Type Safety", "Visual GUI"],
  },
];

// Resources List
const resources = [
  { name: "Google Fonts", url: "https://fonts.google.com", desc: "Typography" },
  { name: "Lucide Icons", url: "https://lucide.dev", desc: "Modern SVG Icons" },
  { name: "Coolors", url: "https://coolors.co", desc: "Color Palettes" },
  { name: "Vercel", url: "https://vercel.com", desc: "Hosting" },
  { name: "Supabase", url: "https://supabase.com", desc: "BaaS & Database" },
];

let currentCategory = "All";
let searchQuery = "";

const app = document.querySelector("#app");

function render() {
  app.innerHTML = `
    <nav>
      <div class="logo-text">
        <div class="logo-icon">>_</div>
        DevBox.hub
      </div>
      <div class="nav-links">
        <span class="badge">HELPER v3.0</span>
      </div>
    </nav>

    <header>
      <h1>Dev Toolbox.</h1>
      <p class="subtitle">Quick commands, templates, and folder structures to save your time and keep your projects clean.</p>
    </header>

    <div class="controls">
      <div class="search-wrapper">
        <span class="search-icon">🔍</span>
        <input type="text" id="search-input" placeholder="Framework, Git, Docker, Commands..." value="${searchQuery}">
      </div>
      <div class="categories">
        ${categories
          .map(
            (cat) => `
          <button class="cat-btn ${currentCategory === cat ? "active" : ""}" data-cat="${cat}">
            ${cat}
          </button>
        `,
          )
          .join("")}
      </div>
    </div>

    <main>
      <div class="tech-grid" id="tech-grid"></div>

      <div id="overlay" class="overlay"></div>
      <section id="command-display" class="command-panel"></section>

      <section class="quick-links">
        <h2 style="margin-bottom: 2rem; font-size: 1.5rem">Essential Resources</h2>
        <div class="links-grid">
          ${resources
            .map(
              (res) => `
            <a href="${res.url}" target="_blank" class="link-card">
              <div>
                <strong>${res.name}</strong>
                <p>${res.desc}</p>
              </div>
              <span>↗</span>
            </a>
          `,
            )
            .join("")}
        </div>
      </section>
    </main>
  `;

  setupEventListeners();
  updateGrid();
}

function updateGrid() {
  const grid = document.getElementById("tech-grid");
  const filtered = projects.filter((p) => {
    const matchesCat =
      currentCategory === "All" ||
      p.category === currentCategory ||
      (currentCategory === "Node.js" && p.category === "Backend");
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.commands.some((c) =>
        c.code.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    return matchesCat && matchesSearch;
  });

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="tech-card" data-id="${p.id}">
      <div class="tech-icon" style="background: ${p.color}15; color: ${p.color}">${p.icon}</div>
      <div class="tech-info">
        <h3>${p.name}</h3>
        <p>${p.subtitle}</p>
        <div style="margin-top: 0.5rem; display: flex; gap: 0.3rem">
          <span class="badge" style="font-size: 0.6rem; opacity: 0.7;">${p.category}</span>
          ${p.structure ? '<span class="badge" style="font-size: 0.6rem; color: var(--accent); border-color: var(--accent)">Structure</span>' : ""}
        </div>
      </div>
    </div>
  `,
    )
    .join("");

  grid.querySelectorAll(".tech-card").forEach((card) => {
    card.addEventListener("click", () => showProject(card.dataset.id));
  });

  document.getElementById("overlay").addEventListener("click", closePanel);
}

function closePanel() {
  const panel = document.getElementById("command-display");
  const overlay = document.getElementById("overlay");
  panel.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    updateGrid();
  });

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.cat;
      document
        .querySelectorAll(".cat-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateGrid();
    });
  });
}

function showProject(id) {
  const project = projects.find((p) => p.id === id);
  const panel = document.getElementById("command-display");
  const overlay = document.getElementById("overlay");

  panel.classList.add("active");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  panel.innerHTML = `
    <div class="command-header">
      <div class="command-title">
        <div class="tech-icon" style="background: ${project.color}15; color: ${project.color}; width: 32px; height: 32px; font-size: 1rem;">${project.icon}</div>
        <div>
          <h2 style="font-size: 1.1rem">${project.name}</h2>
        </div>
      </div>
      <button class="badge" id="close-btn" style="cursor: pointer; padding: 0.5rem 1rem;">Close</button>
    </div>

    ${project.commands
      .map(
        (cmd) => `
      <div style="margin-bottom: 1.25rem">
        <p style="font-size: 0.75rem; font-weight: 600; color: var(--accent); margin-bottom: 0.4rem; text-transform: uppercase;">
          ${cmd.label}
        </p>
        <div class="command-block">
          <code class="command-text">${cmd.code}</code>
          <button class="copy-btn" onclick="copyToClipboard('${cmd.code}', this)">Copy</button>
        </div>
      </div>
    `,
      )
      .join("")}

    ${
      project.structure
        ? `
      <div style="margin-top: 1.5rem">
        <p style="font-size: 0.75rem; font-weight: 600; color: #a1a1aa; margin-bottom: 0.4rem; text-transform: uppercase;">
          Recommended Structure
        </p>
        <div class="command-block" style="background: rgba(255,255,255,0.02)">
          <pre class="command-text" style="white-space: pre-wrap; margin: 0; line-height: 1.4;">${project.structure}</pre>
        </div>
      </div>
    `
        : ""
    }

    <div style="display: flex; gap: 0.5rem; margin-top: 1.5rem; flex-wrap: wrap;">
      ${project.features.map((f) => `<span class="badge" style="background: ${project.color}10; border-color: ${project.color}30">${f}</span>`).join("")}
    </div>
  `;

  document.getElementById("close-btn").addEventListener("click", closePanel);
}

window.copyToClipboard = (text, btn) => {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = btn.innerText;
    btn.innerText = "Copied!";
    btn.style.color = "var(--success)";
    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.color = "var(--text-secondary)";
    }, 2000);
  });
};

render();
