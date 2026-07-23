# 🔍 GitHub Repositories Explorer

A modern, highly responsive, and high-performance **GitHub Repositories Explorer** web application built with **React**, **TypeScript**, and **Tailwind CSS**. 

This application was built as part of the **Maspion IT Developer** recruitment technical assessment.

---

## 🌐 Live Demo & Repository Links

- **Live Demo URL**: `https://github-repo-explorer.vercel.app` *(Replace with your deployed URL)*
- **GitHub Repository**: `https://github.com/[YourUsername]/github-repo-explorer`

---

## 🌟 Features & Highlights

1. **User Search (Max 5 Results)**
   - Search GitHub users by entering a username keyword in the search bar.
   - Triggers search on clicking the **Search** button or pressing **Enter**.
   - Displays up to **5 matching GitHub users** matching the search query as per requirement.
   - Client-side validation for empty inputs with clear feedback messages.
   - **Reset Button (`RotateCcw`)**: Added right next to the Search button to instantly clear the search query, reset search results, and return the application to its initial landing state.
   - **Clear Text Button (`X`)**: Easily clears text in the search input field.

2. **Collapsible User Accordion with Instant Repo Badges**
   - Click on any user row to open/close an interactive accordion panel.
   - Automatically fetches user repository counts on mount, displaying an instant **`X repos` badge** next to the accordion chevron without needing to expand first.
   - Displays **all public repositories** belonging to that specific user (sorted by recent update date).

3. **Repository Information Cards**
   - **Repository Title**: Direct link to open the repository on GitHub in a new tab.
   - **Repository Description**: Concise summary with fallback for missing descriptions.
   - **Star Rating (`★`)**: Prominent display of stargazers count with star icon badge.
   - **Extra Details**: Programming language indicator badge, fork count, and last updated timestamp.

4. **🔑 GitHub Personal Access Token (PAT) & Rate Limit Handling**
   - **Why it exists**: The GitHub REST API limits unauthenticated API requests to **60 requests/hour per IP address**. When reviewing or searching extensively, this limit can be reached quickly (resulting in an HTTP 403 error).
   - **How it works**: Clicking the **API Token** button in the header opens a modal to enter an optional Personal Access Token (PAT).
   - **Increased Quota**: Supplying a PAT increases the rate limit quota from **60 to 5,000 requests/hour**.
   - **Privacy & Storage**: Tokens are stored locally in the user's browser `localStorage` (`github_explorer_token`) and passed securely via the `Authorization: Bearer <TOKEN>` header.
   - **Fully Optional**: Users are not forced to enter a token; the application functions normally out-of-the-box using standard unauthenticated requests.

5. **Robust UX & Error Handling**
   - **Loading State**: Animated shimmer skeleton loaders while fetching users and repositories.
   - **Empty State**: Friendly messages when no users are found or when a user has no public repositories (`"Pengguna ini belum memiliki repositori"`).
   - **Error Banner**: Handles network disconnections, 404 errors, and rate limits gracefully with a "Try Again" button and direct link to open the Token Modal.
   - **Centered Modal**: Uses **React Portals** (`createPortal`) to ensure the Token Modal displays centered on the screen regardless of CSS backdrop filters.

6. **Responsive & Modern Design**
   - Fully responsive layout optimized for **Mobile**, **Tablet**, and **Desktop** viewports.
   - Modern glassmorphism UI styled with Tailwind CSS, custom scrollbars, smooth accordion transitions, and clean typography.
   - Keyboard accessible navigation.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 6/8](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icon Library**: [Lucide React](https://lucide.dev/)

---

## 🚀 Local Setup & Installation Guide

Follow these steps to run the application locally on your machine:

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` or `yarn` or `pnpm`

### Step 1: Clone the Repository
```bash
git clone https://github.com/[YourUsername]/github-repo-explorer.git
cd github-repo-explorer
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### Step 4: Build for Production
```bash
npm run build
```
The optimized production bundle will be generated inside the `dist/` directory.

---

## 📁 Project Structure

```
github-repo-explorer/
├── public/
├── src/
│   ├── components/
│   │   ├── ErrorMessage.tsx       # Error state banner with retry & token modal triggers
│   │   ├── Header.tsx             # Navbar with title & React Portal PAT token modal
│   │   ├── LoadingSkeleton.tsx    # Shimmer skeleton loader for users list
│   │   ├── RepositoryItem.tsx     # Card component for individual repository details
│   │   ├── SearchBar.tsx          # Search input with Search, Clear (X), & Reset buttons
│   │   └── UserAccordionItem.tsx  # Accordion row with auto-fetched repository count
│   ├── services/
│   │   └── githubApi.ts           # GitHub REST API service (searchUsers & getUserRepos)
│   ├── types/
│   │   └── github.ts              # TypeScript interfaces for API schemas & errors
│   ├── App.tsx                    # Main App orchestrator & state manager
│   ├── index.css                  # Tailwind CSS directives & glassmorphism classes
│   └── main.tsx                   # React root renderer
├── index.html                     # HTML template with SEO meta & Google Fonts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---