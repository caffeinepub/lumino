import { Settings, UserCheck } from "lucide-react";
import { useState } from "react";
import type { Screen } from "../../App";
import type { T__2 } from "../../backend.d";
import { MOCK_POSTS, useProfile } from "../../hooks/useQueries";

interface ProfileScreenProps {
  navigate: (screen: Screen, post?: T__2) => void;
}

function formatStatNum(n: bigint): string {
  const num = Number(n);
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

const STATS = [
  { key: "posts", label: "Posts" },
  { key: "followers", label: "Followers" },
  { key: "following", label: "Following" },
] as const;

// Cycle posts for the 3-col grid
const GRID_POSTS = [
  ...MOCK_POSTS,
  MOCK_POSTS[0],
  MOCK_POSTS[1],
  MOCK_POSTS[2],
].slice(0, 9);

export default function ProfileScreen({ navigate }: ProfileScreenProps) {
  const { data: profile } = useProfile();
  const [following, setFollowing] = useState(false);

  if (!profile) return null;

  const statValues = {
    posts: profile.postCount,
    followers: profile.followerCount,
    following: profile.followingCount,
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-3">
        <h1 className="text-[16px] font-semibold text-[var(--slate)] tracking-tight">
          {profile.username}
        </h1>
        <button type="button" className="press-effect">
          <Settings
            size={22}
            strokeWidth={1.5}
            className="text-[var(--slate-light)]"
          />
        </button>
      </header>

      {/* Avatar + info */}
      <div className="flex flex-col items-center px-5 pb-4">
        {/* Avatar with story ring */}
        <div
          className="mb-3"
          style={{
            background:
              "conic-gradient(from 0deg, #7C3AED 0%, #a855f7 25%, #ec4899 50%, #f59e0b 75%, #7C3AED 100%)",
            borderRadius: "50%",
            padding: 3,
            width: 100,
            height: 100,
          }}
        >
          <div
            className="rounded-full overflow-hidden"
            style={{
              width: "100%",
              height: "100%",
              padding: 2,
              background: "var(--cream)",
            }}
          >
            <img
              src={profile.avatarUrl}
              alt={profile.displayName}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        <h2 className="text-[18px] font-bold text-[var(--slate)]">
          {profile.displayName}
        </h2>
        <p className="text-[14px] text-[var(--slate-light)] mb-2">
          @{profile.username}
        </p>
        <p className="text-[13px] text-[var(--slate)] text-center max-w-[260px] leading-relaxed line-clamp-2 mb-4">
          {profile.bio}
        </p>

        {/* Stats */}
        <div
          className="flex items-center w-full max-w-[300px] bg-white rounded-2xl py-4 px-2 mb-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          {STATS.map((stat, i) => (
            <div key={stat.key} className="flex items-center flex-1">
              {i > 0 && (
                <div className="w-px h-8 bg-[var(--border-subtle)] mr-auto ml-auto flex-shrink-0" />
              )}
              <div className="flex-1 flex flex-col items-center gap-0.5">
                <span className="text-[18px] font-bold text-[var(--slate)]">
                  {formatStatNum(statValues[stat.key])}
                </span>
                <span className="text-[11px] text-[var(--slate-light)]">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 w-full">
          <button
            type="button"
            onClick={() => setFollowing((p) => !p)}
            className="press-effect flex-1 py-2.5 rounded-full text-[13px] font-semibold transition-all flex items-center justify-center gap-2"
            style={
              following
                ? {
                    border: "1.5px solid var(--border-subtle)",
                    color: "var(--slate)",
                    background: "white",
                  }
                : {
                    background: "var(--violet)",
                    color: "white",
                  }
            }
          >
            {following && <UserCheck size={15} strokeWidth={2} />}
            {following ? "Following" : "Edit Profile"}
          </button>
          <button
            type="button"
            className="press-effect flex-1 py-2.5 rounded-full text-[13px] font-semibold"
            style={{
              border: "1.5px solid var(--border-subtle)",
              color: "var(--slate)",
              background: "white",
            }}
          >
            Share Profile
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-[var(--border-subtle)] mb-1" />

      {/* Photo grid */}
      <div className="grid grid-cols-3 gap-0.5 px-0.5">
        {GRID_POSTS.map((post) => (
          <button
            key={`grid-${post.id}-${post.imageUrl}`}
            type="button"
            onClick={() => navigate("post", post)}
            className="press-effect relative overflow-hidden aspect-square"
          >
            <img
              src={post.imageUrl}
              alt={post.caption}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
