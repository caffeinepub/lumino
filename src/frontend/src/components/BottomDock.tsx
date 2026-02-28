import { Bell, Home, Plus, Search, User } from "lucide-react";
import type { Screen } from "../App";
import type { T__2 } from "../backend.d";

interface BottomDockProps {
  activeTab: Screen;
  navigate: (screen: Screen, post?: T__2) => void;
}

const NAV_TABS = [
  { id: "feed" as Screen, icon: Home, label: "Home" },
  { id: "explore" as Screen, icon: Search, label: "Search" },
  { id: "notifications" as Screen, icon: Bell, label: "Notifications" },
  { id: "profile" as Screen, icon: User, label: "Profile" },
];

export default function BottomDock({ activeTab, navigate }: BottomDockProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-2 z-50">
      <nav
        className="glass-dock rounded-3xl px-2 py-2 flex items-center justify-around"
        style={{ boxShadow: "var(--shadow-dock)" }}
      >
        {/* First 2 tabs */}
        {NAV_TABS.slice(0, 2).map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className="press-effect flex flex-col items-center gap-0.5 px-3 py-1.5 relative"
              aria-label={tab.label}
            >
              <Icon
                size={22}
                strokeWidth={1.5}
                className={
                  isActive
                    ? "text-[var(--violet)]"
                    : "text-[var(--slate-light)]"
                }
              />
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[var(--violet)] absolute -bottom-0.5" />
              )}
            </button>
          );
        })}

        {/* Center create button */}
        <button
          type="button"
          className="press-effect flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--violet)] -mt-1"
          style={{ boxShadow: "0 4px 16px rgba(124,58,237,0.4)" }}
          aria-label="Create post"
        >
          <Plus size={22} strokeWidth={2} className="text-white" />
        </button>

        {/* Last 2 tabs */}
        {NAV_TABS.slice(2).map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className="press-effect flex flex-col items-center gap-0.5 px-3 py-1.5 relative"
              aria-label={tab.label}
            >
              <Icon
                size={22}
                strokeWidth={1.5}
                className={
                  isActive
                    ? "text-[var(--violet)]"
                    : "text-[var(--slate-light)]"
                }
              />
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[var(--violet)] absolute -bottom-0.5" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
