import {
  Bell,
  Bookmark,
  Heart,
  MapPin,
  MessageCircle,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Send,
} from "lucide-react";
import { useRef, useState } from "react";
import type { Screen } from "../../App";
import type { T__2 } from "../../backend.d";
import {
  MOCK_USERS,
  formatCount,
  formatTimeAgo,
  getUserForPost,
  useFeed,
  useStories,
  useToggleLike,
} from "../../hooks/useQueries";

interface FeedScreenProps {
  navigate: (screen: Screen, post?: T__2) => void;
}

// ─── Story Bubble ─────────────────────────────────────────────────────────────

function StoryBubble({
  user,
  isViewed,
}: {
  user: { username: string; displayName: string; avatar: string };
  isViewed?: boolean;
}) {
  return (
    <button
      type="button"
      className="press-effect flex flex-col items-center gap-1.5 flex-shrink-0"
    >
      <div
        className={`story-ring ${isViewed ? "opacity-50" : ""}`}
        style={{
          width: 68,
          height: 68,
          background: isViewed
            ? "conic-gradient(from 0deg, #CBD5E1 0%, #E2E8F0 100%)"
            : "conic-gradient(from 0deg, #7C3AED 0%, #a855f7 25%, #ec4899 50%, #f59e0b 75%, #7C3AED 100%)",
          borderRadius: "50%",
          padding: 2,
        }}
      >
        <div
          className="rounded-full overflow-hidden bg-[var(--cream)]"
          style={{ width: 60, height: 60, padding: 2 }}
        >
          <img
            src={user.avatar}
            alt={user.displayName}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>
      <span className="text-[10px] font-medium text-[var(--slate)] max-w-[64px] truncate text-center leading-tight">
        {user.username.split(".")[0]}
      </span>
    </button>
  );
}

// ─── Add Story Button ─────────────────────────────────────────────────────────

function AddStoryButton() {
  return (
    <button
      type="button"
      className="press-effect flex flex-col items-center gap-1.5 flex-shrink-0"
    >
      <div className="relative" style={{ width: 68, height: 68 }}>
        <div
          className="w-full h-full rounded-full flex items-center justify-center"
          style={{
            border: "2px dashed var(--violet)",
            background: "var(--violet-light)",
          }}
        >
          <div
            className="flex items-center justify-center rounded-full bg-[var(--violet)]"
            style={{ width: 24, height: 24 }}
          >
            <Plus size={14} strokeWidth={2.5} className="text-white" />
          </div>
        </div>
      </div>
      <span className="text-[10px] font-medium text-[var(--slate-light)] leading-tight">
        Your Story
      </span>
    </button>
  );
}

// ─── Post Card ────────────────────────────────────────────────────────────────

function PostCard({
  post,
  onPostClick,
}: {
  post: T__2;
  onPostClick: (post: T__2) => void;
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [bookmarked, setBookmarked] = useState(false);
  const [captionExpanded, setCaptionExpanded] = useState(false);
  const [heartAnim, setHeartAnim] = useState(false);
  const heartRef = useRef<HTMLButtonElement>(null);
  const toggleLike = useToggleLike(post.id);
  const user = getUserForPost(post);

  const handleLike = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount((prev) => (newLiked ? prev + 1n : prev - 1n));
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 300);
    toggleLike.mutate();
  };

  const handleDoubleTap = () => {
    if (!liked) handleLike();
  };

  return (
    <article
      className="bg-white rounded-2xl overflow-hidden animate-fade-in-up opacity-0"
      style={{ boxShadow: "var(--shadow-card)", animationFillMode: "forwards" }}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={user.avatar}
          alt={user.displayName}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-semibold text-[var(--slate)] leading-tight">
            {user.displayName}
          </p>
          {post.location && (
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin
                size={10}
                strokeWidth={1.5}
                className="text-[var(--slate-light)]"
              />
              <span className="text-[11px] text-[var(--slate-light)]">
                {post.location}
              </span>
            </div>
          )}
        </div>
        <button type="button" className="press-effect p-1 -mr-1">
          <MoreHorizontal
            size={18}
            strokeWidth={1.5}
            className="text-[var(--slate-light)]"
          />
        </button>
      </div>

      {/* Photo */}
      <button
        type="button"
        className="relative overflow-hidden w-full block"
        style={{ aspectRatio: "4/5" }}
        onDoubleClick={handleDoubleTap}
        onClick={() => onPostClick(post)}
        aria-label={`View post: ${post.caption}`}
      >
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Inner shadow overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 -40px 40px -20px rgba(0,0,0,0.08)",
          }}
        />
      </button>

      {/* Actions */}
      <div className="flex items-center px-4 py-3">
        <div className="flex items-center gap-4 flex-1">
          {/* Like */}
          <button
            type="button"
            ref={heartRef}
            onClick={handleLike}
            className={`press-effect flex items-center gap-1.5 ${heartAnim ? "animate-heart-pop" : ""}`}
            aria-label={liked ? "Unlike" : "Like"}
          >
            <Heart
              size={22}
              strokeWidth={1.5}
              className={
                liked
                  ? "text-[var(--violet)] fill-[var(--violet)]"
                  : "text-[var(--slate)]"
              }
            />
            <span className="text-[13px] font-medium text-[var(--slate)]">
              {formatCount(likeCount)}
            </span>
          </button>

          {/* Comments */}
          <button
            type="button"
            onClick={() => onPostClick(post)}
            className="press-effect flex items-center gap-1.5"
          >
            <MessageSquare
              size={22}
              strokeWidth={1.5}
              className="text-[var(--slate)]"
            />
            <span className="text-[13px] font-medium text-[var(--slate)]">
              {formatCount(post.commentCount)}
            </span>
          </button>

          {/* Share */}
          <button type="button" className="press-effect">
            <Send size={21} strokeWidth={1.5} className="text-[var(--slate)]" />
          </button>
        </div>

        {/* Bookmark */}
        <button
          type="button"
          onClick={() => setBookmarked((p) => !p)}
          className="press-effect"
          aria-label={bookmarked ? "Unsave" : "Save"}
        >
          <Bookmark
            size={22}
            strokeWidth={1.5}
            className={
              bookmarked
                ? "text-[var(--violet)] fill-[var(--violet)]"
                : "text-[var(--slate)]"
            }
          />
        </button>
      </div>

      {/* Caption */}
      <div className="px-4 pb-1">
        <p className="text-[13px] text-[var(--slate)] leading-relaxed">
          <span className="font-semibold mr-1">{user.username}</span>
          <span className={captionExpanded ? "" : "line-clamp-2"}>
            {post.caption}
          </span>
          {!captionExpanded && post.caption.length > 60 && (
            <button
              type="button"
              onClick={() => setCaptionExpanded(true)}
              className="text-[var(--slate-light)] ml-1 text-[12px]"
            >
              more
            </button>
          )}
        </p>
      </div>

      {/* Timestamp */}
      <div className="px-4 pb-4 pt-1">
        <span className="text-[11px] text-[var(--slate-light)]">
          {formatTimeAgo(post.createdAt)}
        </span>
      </div>
    </article>
  );
}

// ─── Feed Screen ──────────────────────────────────────────────────────────────

export default function FeedScreen({ navigate }: FeedScreenProps) {
  const { data: posts, isLoading } = useFeed();
  useStories();

  return (
    <div className="flex flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 py-3">
        <h1 className="text-[22px] font-display font-bold text-[var(--violet)] tracking-tight">
          LUMINO
        </h1>
        <div className="flex items-center gap-3">
          <button type="button" className="press-effect relative">
            <Bell
              size={22}
              strokeWidth={1.5}
              className="text-[var(--slate-light)]"
            />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--violet)]" />
          </button>
          <button type="button" className="press-effect">
            <MessageCircle
              size={22}
              strokeWidth={1.5}
              className="text-[var(--slate-light)]"
            />
          </button>
        </div>
      </header>

      {/* Stories */}
      <div className="px-4 mb-4">
        <div
          className="flex gap-3 overflow-x-auto scrollbar-hide scroll-touch pb-1"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <AddStoryButton />
          {MOCK_USERS.map((user, i) => (
            <StoryBubble key={user.username} user={user} isViewed={i === 2} />
          ))}
          {/* Extra stories */}
          <StoryBubble
            user={{
              username: "mira.k",
              displayName: "Mira Kowalski",
              avatar: "/assets/generated/avatar-2.dim_200x200.jpg",
            }}
          />
          <StoryBubble
            user={{
              username: "jin.park",
              displayName: "Jin Park",
              avatar: "/assets/generated/avatar-3.dim_200x200.jpg",
            }}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-[var(--border-subtle)] mb-4" />

      {/* Posts */}
      <div className="flex flex-col gap-4 px-4">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 rounded-full border-2 border-[var(--violet)] border-t-transparent animate-spin" />
          </div>
        ) : (
          (posts ?? []).map((post, idx) => (
            <div
              key={post.id.toString()}
              className={`stagger-${Math.min(idx + 1, 5)}`}
            >
              <PostCard post={post} onPostClick={(p) => navigate("post", p)} />
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <footer className="px-4 py-6 text-center">
        <p className="text-[11px] text-[var(--slate-light)]">
          © {new Date().getFullYear()}. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            className="text-[var(--violet)] hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
