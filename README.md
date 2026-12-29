<div align="center">

# Sendio

**Real-time messaging application focused on fast, reliable, and secure communication with persistent state.**

<p>
  <a href="https://nikolalmn.com/projects/sendio"><img src="https://img.shields.io/badge/Case_Study-nikolalmn.com-000000?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=000000&color=ffffff" alt="Case Study" /></a>
  <a href="https://github.com/marovichn/ChatApp.NEXT"><img src="https://img.shields.io/badge/Source-GitHub-000000?style=for-the-badge&logo=github&logoColor=white&labelColor=000000&color=ffffff" alt="GitHub Repository" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Node.js-000000?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-000000?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Communication-Real--Time-000000?style=flat-square&labelColor=000000&color=ffffff" alt="Real-Time Messaging" />
</p>

</div>

---

## Overview

Modern messaging demands immediate conversation updates without sacrificing reliability or losing application state between sessions.

**Sendio** addresses this by pairing a responsive **Next.js** client with a dedicated **Node.js** messaging backend and **MongoDB** persistence — delivering fast, secure, real-time messaging while ensuring conversations and application state remain consistently stored and available.

### Key Highlights

- **Real-time conversation updates** — low-latency message delivery coordinated between client and backend.
- **Persistent state & message history** — conversations and application state stored durably in MongoDB.
- **Reliable & security-focused design** — structured communication flow built for consistent, trustworthy messaging.
- **Clear full-stack separation** — decoupled Next.js frontend and Node.js backend layers for easier maintenance and extension.

---

## Architecture

Sendio follows a three-part flow that keeps live updates fast and persisted state consistent:


| Layer | Responsibility |
| :--- | :--- |
| **Client (`Next.js`)** | Renders conversations, handles user interactions, and keeps UI state synchronized with live updates. |
| **Messaging Backend (`Node.js`)** | Coordinates real-time message delivery, enforces secure communication flows, and manages persistence calls. |
| **Database (`MongoDB`)** | Persists message history and application state reliably across sessions and reloads. |

---

## Tech Stack

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=nextjs,nodejs,mongodb&theme=light" />
  <img src="https://skillicons.dev/icons?i=nextjs,nodejs,mongodb&theme=dark" alt="Next.js, Node.js, MongoDB" height="40" />
</picture>

- **Frontend:** Next.js
- **Backend:** Node.js
- **Database:** MongoDB
- **Messaging:** Real-time communication layer *(specify library/protocol here, e.g., WebSockets / Socket.IO)*

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **npm** (or your preferred package manager)
- **MongoDB** instance (local or hosted, e.g., MongoDB Atlas)

### Local Setup

```bash
# 1. Clone the repository
git clone REPLACE_WITH_GITHUB_URL
cd sendio

# 2. Install dependencies
npm install
# (If frontend and backend live in separate folders, install in each directory.)

# 3. Configure environment variables
# Copy your example env file and fill in your MongoDB connection string and app secrets
cp .env.example .env

# 4. Run the development server
npm run dev
```


---

## Links

- **Case Study:** [nikolalmn.com/projects/sendio](https://nikolalmn.com/projects/sendio)
- **Repository:** [https://github.com/marovichn/ChatApp.NEXT](https://github.com/marovichn/ChatApp.NEXT)

---

## Author

**Nikola Marović** — Software Engineering Student (FTN Novi Sad · PSI)

- Portfolio: [nikolalmn.com/portfolio](https://nikolalmn.com/portfolio)
- GitHub: [@marovichn](https://github.com/marovichn)
- Email: [nikolamarovic.11@gmail.com](mailto:nikolamarovic.11@gmail.com)
