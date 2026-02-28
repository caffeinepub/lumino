import { Search } from "lucide-react";
import { useState } from "react";
import type { Screen } from "../../App";
import type { T__2 } from "../../backend.d";
import { MOCK_POSTS } from "../../hooks/useQueries";

interface ExploreScreenProps {
  navigate: (screen: Screen, post?: T__2) => void;
}

const TRENDING_TAGS = [
  "#travel",
  "#photography",
  "#minimal",
  "#tokyo",
  "#architecture",
  "#golden hour",
  "#film",
  "#street",
];

// Masonry layout: alternate heights
const MASONRY_HEIGHTS = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[3/5]",
  "aspect-square",
];

export default function ExploreScreen({ navigate }: ExploreScreenProps) {
  const [query, setQuery] = useState("");

  const filtered = MOCK_POSTS.filter(
    (p) =>
      query === "" ||
      p.caption.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase()),
  );

  // Split into 2 columns
  const col1 = filtered.filter((_, i) => i % 2 === 0);
  const col2 = filtered.filter((_, i) => i % 2 === 1);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="px-5 py-3 pb-2">
        <h1 className="text-[22px] font-display font-bold text-[var(--slate)] tracking-tight mb-3">
          Explore
        </h1>

        {/* Search bar */}
        <div className="relative">
          <Search
            size={16}
            strokeWidth={1.5}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--slate-light)]"
          />
          <input
            type="text"
            placeholder="Search places, people, tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full text-[14px] text-[var(--slate)] placeholder:text-[var(--slate-light)] outline-none transition-all"
            style={{
              background: "white",
              border: "1.5px solid var(--border-subtle)",
              boxShadow: "0 1px 4px rgba(51,65,85,0.06)",
            }}
          />
        </div>
      </header>

      {/* Trending hashtags */}
      <div
        className="flex gap-2 overflow-x-auto scrollbar-hide scroll-touch px-5 py-2"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {TRENDING_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setQuery(tag.slice(1))}
            className="press-effect flex-shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors"
            style={{
              background: "var(--violet-light)",
              color: "var(--violet)",
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Section label */}
      <div className="px-5 py-2 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--slate)]">
          {query ? `Results for "${query}"` : "Trending Now"}
        </span>
        <span className="text-[12px] text-[var(--slate-light)]">
          {filtered.length} posts
        </span>
      </div>

      {/* Masonry grid */}
      <div className="px-3 pb-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Search
              size={40}
              strokeWidth={1}
              className="text-[var(--slate-xlight)]"
            />
            <p className="text-[14px] text-[var(--slate-light)]">
              No results found
            </p>
          </div>
        ) : (
          <div className="flex gap-2">
            {/* Column 1 */}
            <div className="flex-1 flex flex-col gap-2">
              {col1.map((post, i) => (
                <button
                  key={post.id.toString()}
                  type="button"
                  onClick={() => navigate("post", post)}
                  className={`press-effect w-full rounded-xl overflow-hidden ${MASONRY_HEIGHTS[i * 2] ?? "aspect-square"}`}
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

            {/* Column 2 */}
            <div className="flex-1 flex flex-col gap-2 mt-6">
              {col2.map((post, i) => (
                <button
                  key={post.id.toString()}
                  type="button"
                  onClick={() => navigate("post", post)}
                  className={`press-effect w-full rounded-xl overflow-hidden ${MASONRY_HEIGHTS[i * 2 + 1] ?? "aspect-square"}`}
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
        )}
      </div>
    </div>
  );
}
