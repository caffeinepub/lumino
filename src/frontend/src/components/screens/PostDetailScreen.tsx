import {
  Bookmark,
  ChevronLeft,
  Heart,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Screen } from "../../App";
import type { T__2 } from "../../backend.d";
import {
  MOCK_USERS,
  formatCount,
  formatTimeAgo,
  getUserForPost,
  useAddComment,
  useComments,
} from "../../hooks/useQueries";
import { useToggleLike } from "../../hooks/useQueries";

interface PostDetailScreenProps {
  post: T__2;
  navigate: (screen: Screen) => void;
}

export default function PostDetailScreen({
  post,
  navigate,
}: PostDetailScreenProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [bookmarked, setBookmarked] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [heartAnim, setHeartAnim] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleLike = useToggleLike(post.id);
  const { data: comments } = useComments(post.id);
  const addComment = useAddComment(post.id);
  const user = getUserForPost(post);

  const handleLike = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount((prev) => (newLiked ? prev + 1n : prev - 1n));
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 300);
    toggleLike.mutate();
  };

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    addComment.mutate(commentText.trim());
    setCommentText("");
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Back header */}
      <header className="flex items-center gap-3 px-4 py-3 sticky top-8 z-40 bg-[var(--cream)]/80 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => navigate("feed")}
          className="press-effect flex items-center justify-center w-9 h-9 rounded-full bg-white/80"
          style={{ boxShadow: "0 1px 4px rgba(51,65,85,0.1)" }}
        >
          <ChevronLeft
            size={20}
            strokeWidth={1.5}
            className="text-[var(--slate)]"
          />
        </button>
        <div className="flex-1">
          <p className="text-[14px] font-semibold text-[var(--slate)]">Post</p>
        </div>
        <button type="button" className="press-effect">
          <MoreHorizontal
            size={20}
            strokeWidth={1.5}
            className="text-[var(--slate-light)]"
          />
        </button>
      </header>

      {/* Author row */}
      <div className="flex items-center gap-3 px-4 py-2">
        <img
          src={user.avatar}
          alt={user.displayName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="text-[14px] font-semibold text-[var(--slate)]">
            {user.displayName}
          </p>
          {post.location && (
            <div className="flex items-center gap-1">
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
      </div>

      {/* Image */}
      <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center px-4 py-3">
        <div className="flex items-center gap-4 flex-1">
          <button
            type="button"
            onClick={handleLike}
            className={`press-effect flex items-center gap-1.5 ${heartAnim ? "animate-heart-pop" : ""}`}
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
          <button
            type="button"
            onClick={() => inputRef.current?.focus()}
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
          <button type="button" className="press-effect">
            <Send size={21} strokeWidth={1.5} className="text-[var(--slate)]" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setBookmarked((p) => !p)}
          className="press-effect"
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
      <div className="px-4 pb-2">
        <p className="text-[13px] text-[var(--slate)] leading-relaxed">
          <span className="font-semibold mr-1">{user.username}</span>
          {post.caption}
        </p>
        <p className="text-[11px] text-[var(--slate-light)] mt-1">
          {formatTimeAgo(post.createdAt)}
        </p>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-[var(--border-subtle)] my-2" />

      {/* Comments */}
      <div className="px-4 flex-1 pb-20">
        <h3 className="text-[12px] font-semibold text-[var(--slate-light)] uppercase tracking-wider mb-3">
          Comments
        </h3>
        <div className="flex flex-col gap-4">
          {(comments ?? []).map((comment) => {
            const commentUser =
              MOCK_USERS.find(
                (u) =>
                  typeof comment.authorId === "object" &&
                  "toText" in comment.authorId &&
                  (comment.authorId as { toText: () => string }).toText() ===
                    u.username,
              ) ?? MOCK_USERS[0];

            return (
              <div key={comment.id.toString()} className="flex gap-3">
                <img
                  src={commentUser.avatar}
                  alt={commentUser.displayName}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5"
                />
                <div className="flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[13px] font-semibold text-[var(--slate)]">
                      {commentUser.username}
                    </span>
                    <span className="text-[11px] text-[var(--slate-light)]">
                      {formatTimeAgo(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--slate)] mt-0.5 leading-relaxed">
                    {comment.text}
                  </p>
                </div>
                <button type="button" className="press-effect self-start mt-1">
                  <Heart
                    size={14}
                    strokeWidth={1.5}
                    className="text-[var(--slate-light)]"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comment input - pinned */}
      <div
        className="sticky bottom-20 left-0 right-0 px-4 py-3 bg-[var(--cream)]/90 backdrop-blur-sm border-t"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/avatar-1.dim_200x200.jpg"
            alt="You"
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmitComment();
              }}
              className="flex-1 px-4 py-2 rounded-full text-[13px] text-[var(--slate)] placeholder:text-[var(--slate-light)] outline-none"
              style={{
                background: "white",
                border: "1.5px solid var(--border-subtle)",
              }}
            />
            <button
              type="button"
              onClick={handleSubmitComment}
              disabled={!commentText.trim()}
              className="press-effect w-9 h-9 rounded-full flex items-center justify-center disabled:opacity-40 transition-opacity"
              style={{ background: "var(--violet)" }}
            >
              <Send size={14} strokeWidth={2} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
