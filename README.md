## 🚀 Hacker News V3

A modern, fast, and responsive Hacker News client built with React, TypeScript, and Vite, featuring virtualized feeds, client-side routing, and performance-first architecture.

---
## 📸 Preview

### Hacker News Screen
<img src="https://raw.githubusercontent.com/bhavya-parige/hacker-news-v3/main/src/assets/Preview.png" width="700" />

---


## ✨ Features

* ⚡ Blazing fast performance with Vite + React 19
* 📜 Multiple feeds support (Top, New, Best, Ask, Show, Jobs)
* 🔁 Client-side routing with React Router v7
* 📦 Virtualized lists using react-virtuoso for smooth scrolling at scale
* 🔄 Efficient data fetching with paginated story loading
* 🧠 Smart background polling with the Page Visibility API (document.hidden)
* 🆕 Live “New Stories Available” banner with manual refresh control
* 🎯 Reusable component architecture
* 🧠 Custom hooks for data management
* 🧪 Testing setup with Vitest + React Testing Library
* 🎨 Clean, minimal UI inspired by Hacker News but redesigned for usability

---

## 🛠️ Tech Stack

* React 19
* TypeScript
* Vite
* React Router v7
* React Virtuoso
* Vitest
* React Testing Library
* ESLint

---

## 📁 Project Structure

```text
hacker-news-v3/
│
├── src/
│   ├── components/      # UI components (StoryCard, FeedTabs, etc.)
│   ├── hooks/           # Custom hooks (useStories, etc.)
│   ├── pages/           # Route pages (Top, New, Ask, Show, etc.)
│   ├── api/             # Hacker News API integration
│   ├── types/           # TypeScript types
│   ├── App.tsx          # App routes
│   └── main.tsx         # Entry point
│
├── public/
├── index.html
└── vite.config.ts
```

---

## ⚙️ Getting Started

```bash
1. Clone the repository
git clone https://github.com/bhavya-parige/hacker-news-v3.git
cd hacker-news-v3
```
```bash
2. Install dependencies
npm install
```
```bash
3. Start development server
npm run dev
```
App will run at:

* http://localhost:5173

---

## 🧪 Running Tests

* This project uses Vitest + React Testing Library

* npx vitest 

* npx vitest --coverage (for coverage report)

---

## 🚀 Key Design Decisions

1. 📦 Virtualized Rendering

    We use react-virtuoso to efficiently render large story lists without performance degradation.

2. 🔄 Pagination Strategy

    Stories are loaded in chunks (batch-based fetching) to reduce API load, avoid large concurrent requests and improve perceived performance.

3. 🧠 Custom Hooks

    Data logic is isolated into reusable hooks like:

    * useStories(feed)
    * useInfiniteScroll
    * useFeedType
    * useDebounce(value)

5. 🔔 Smart Polling System

    The app includes an intelligent polling system for detecting newly published stories.

    Features:
   
    * Polls for updates every 60 seconds 
    * Automatically pauses polling when the browser tab is inactive
    * Resumes polling when the user returns
    * Instantly refreshes on tab focus
    * Prevents unnecessary background API requests

    Implemented using the browser Page Visibility API: 

    **document.hidden**

    This improves:
    * performance
    * battery efficiency
    * network usage
    * backend scalability

6. 🔁 Routing Structure

    Each feed is mapped to a route:

    /top

    /new

    /best

    /ask

    /show

    /jobs

---

## 🎯 Performance Highlights

* ⚡ Virtualized rendering with React Virtuoso
* 🔄 Batched API fetching
* 🧠 Visibility-aware polling system
* 🆕 Incremental feed updates with banner-based refresh
* 🚫 Reduced unnecessary re-renders
* 📦 Optimized hook-based architecture
* ⚡ Fast development builds with Vite

## 📌 Future Improvements

* 🔍 Search functionality
* ❤️ Upvote/comment interaction UI
* 🌙 Dark mode toggle
* 📱 Mobile-first UI refinements
* 💾 Offline caching (PWA support)

---

## 👨‍💻 Author

Built as a frontend engineering challenge project focused on:

* Scalable React architecture
* Performance optimization
* Clean code practices
* Real-world API integration

---

## ⭐ Support

If you like this project, consider giving it a **star** on GitHub!
