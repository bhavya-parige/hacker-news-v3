import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import "./styles.css";
import FeedTabs from "./components/FeedTabs";
import FeedPage from "./pages/FeedPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <>
      <Header />
      <FeedTabs />
      <Routes>
        <Route path="/" element={<FeedPage feed="newstories" />} />
        <Route path="/top" element={<FeedPage feed="topstories" />} />
        <Route path="/ask" element={<FeedPage feed="askstories" />} />
        <Route path="/show" element={<FeedPage feed="showstories" />} />
        <Route path="/jobs" element={<FeedPage feed="jobstories" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}