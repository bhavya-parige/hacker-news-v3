import { NavLink } from "react-router-dom";

const tabs = [
  { label: "Latest", path: "/" },
  { label: "Top", path: "/top" },
  { label: "Ask", path: "/ask" },
  { label: "Show", path: "/show" },
  { label: "Jobs", path: "/jobs" },
];

export default function FeedTabs() {
  return (
    <div className="feed-tabs">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          end={tab.path === "/"}
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}