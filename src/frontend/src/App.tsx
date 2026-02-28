import { useEffect, useState } from "react";
import type { T__2 } from "./backend.d";
import BottomDock from "./components/BottomDock";
import StatusBar from "./components/StatusBar";
import ExploreScreen from "./components/screens/ExploreScreen";
import FeedScreen from "./components/screens/FeedScreen";
import NotificationsScreen from "./components/screens/NotificationsScreen";
import PostDetailScreen from "./components/screens/PostDetailScreen";
import ProfileScreen from "./components/screens/ProfileScreen";
import { useActor } from "./hooks/useActor";

export type Screen = "feed" | "explore" | "notifications" | "profile" | "post";

export interface AppNavState {
  screen: Screen;
  selectedPost?: T__2 | null;
}

export default function App() {
  const [navState, setNavState] = useState<AppNavState>({ screen: "feed" });
  const { actor } = useActor();

  // Seed data on mount
  useEffect(() => {
    if (actor) {
      actor.seedData().catch(() => {});
    }
  }, [actor]);

  const navigate = (screen: Screen, post?: T__2) => {
    setNavState({ screen, selectedPost: post });
  };

  const currentTab = navState.screen === "post" ? "feed" : navState.screen;

  return (
    <div className="min-h-screen bg-[#E8E8EE] flex items-start justify-center py-0 sm:py-8">
      {/* Phone frame */}
      <div
        className="relative w-full max-w-[390px] min-h-screen sm:min-h-0 sm:h-auto bg-[var(--cream)] sm:rounded-[2.5rem] overflow-hidden"
        style={{ boxShadow: "var(--shadow-phone)" }}
      >
        {/* Status bar */}
        <StatusBar />

        {/* Screen content */}
        <div className="relative pb-24">
          {navState.screen === "feed" && <FeedScreen navigate={navigate} />}
          {navState.screen === "explore" && (
            <ExploreScreen navigate={navigate} />
          )}
          {navState.screen === "notifications" && <NotificationsScreen />}
          {navState.screen === "profile" && (
            <ProfileScreen navigate={navigate} />
          )}
          {navState.screen === "post" && navState.selectedPost && (
            <PostDetailScreen
              post={navState.selectedPost}
              navigate={navigate}
            />
          )}
        </div>

        {/* Floating bottom dock */}
        <BottomDock activeTab={currentTab} navigate={navigate} />
      </div>
    </div>
  );
}
