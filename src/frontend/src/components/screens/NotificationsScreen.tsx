import { MOCK_USERS } from "../../hooks/useQueries";

interface Notification {
  id: number;
  type: "like" | "follow" | "comment" | "mention";
  user: (typeof MOCK_USERS)[number];
  text: string;
  timeAgo: string;
  thumbnail?: string;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: "like",
    user: MOCK_USERS[1],
    text: "liked your photo",
    timeAgo: "3m ago",
    thumbnail: "/assets/generated/post-photo-3.dim_800x1000.jpg",
  },
  {
    id: 2,
    type: "follow",
    user: MOCK_USERS[2],
    text: "started following you",
    timeAgo: "12m ago",
  },
  {
    id: 3,
    type: "comment",
    user: MOCK_USERS[0],
    text: 'commented: "Absolutely stunning!"',
    timeAgo: "1h ago",
    thumbnail: "/assets/generated/post-photo-1.dim_800x1000.jpg",
  },
  {
    id: 4,
    type: "mention",
    user: MOCK_USERS[1],
    text: "mentioned you in a comment",
    timeAgo: "3h ago",
    thumbnail: "/assets/generated/post-photo-2.dim_800x1000.jpg",
  },
  {
    id: 5,
    type: "like",
    user: MOCK_USERS[2],
    text: "and 23 others liked your photo",
    timeAgo: "5h ago",
    thumbnail: "/assets/generated/post-photo-4.dim_800x1000.jpg",
  },
  {
    id: 6,
    type: "follow",
    user: MOCK_USERS[0],
    text: "and mira.k started following you",
    timeAgo: "1d ago",
  },
  {
    id: 7,
    type: "comment",
    user: MOCK_USERS[2],
    text: 'commented: "The light here is so dreamy 🌙"',
    timeAgo: "2d ago",
    thumbnail: "/assets/generated/post-photo-5.dim_800x1000.jpg",
  },
];

const notifColor: Record<Notification["type"], string> = {
  like: "var(--violet)",
  follow: "#10B981",
  comment: "#F59E0B",
  mention: "#3B82F6",
};

const notifDot: Record<Notification["type"], string> = {
  like: "♥",
  follow: "+",
  comment: "💬",
  mention: "@",
};

function NotificationRow({ notif }: { notif: Notification }) {
  return (
    <button
      type="button"
      className="press-effect w-full flex items-center gap-3 px-5 py-3 hover:bg-white/60 transition-colors rounded-xl"
    >
      {/* Avatar with type indicator */}
      <div className="relative flex-shrink-0">
        <img
          src={notif.user.avatar}
          alt={notif.user.displayName}
          className="w-11 h-11 rounded-full object-cover"
        />
        <div
          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
          style={{ background: notifColor[notif.type] }}
        >
          {notifDot[notif.type]}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 text-left">
        <p className="text-[13px] text-[var(--slate)] leading-snug">
          <span className="font-semibold text-[var(--violet)]">
            {notif.user.username}
          </span>{" "}
          {notif.text}
        </p>
        <p className="text-[11px] text-[var(--slate-light)] mt-0.5">
          {notif.timeAgo}
        </p>
      </div>

      {/* Thumbnail */}
      {notif.thumbnail && (
        <img
          src={notif.thumbnail}
          alt="Post"
          className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
        />
      )}

      {/* Follow button for follow type */}
      {notif.type === "follow" && (
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="press-effect flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold text-white"
          style={{ background: "var(--violet)" }}
        >
          Follow
        </button>
      )}
    </button>
  );
}

export default function NotificationsScreen() {
  const todayNotifs = NOTIFICATIONS.filter((n) =>
    ["3m ago", "12m ago", "1h ago", "3h ago", "5h ago"].includes(n.timeAgo),
  );
  const olderNotifs = NOTIFICATIONS.filter((n) =>
    ["1d ago", "2d ago"].includes(n.timeAgo),
  );

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="px-5 py-3">
        <h1 className="text-[22px] font-display font-bold text-[var(--slate)] tracking-tight">
          Activity
        </h1>
      </header>

      {/* Today */}
      <div className="px-5 mb-1">
        <h2 className="text-[11px] font-semibold text-[var(--slate-light)] uppercase tracking-wider">
          Today
        </h2>
      </div>

      <div className="px-2">
        {todayNotifs.map((n, i) => (
          <div
            key={n.id}
            className={`animate-fade-in-up opacity-0 stagger-${Math.min(i + 1, 5)}`}
            style={{ animationFillMode: "forwards" }}
          >
            <NotificationRow notif={n} />
          </div>
        ))}
      </div>

      {/* Older */}
      <div className="px-5 mt-4 mb-1">
        <h2 className="text-[11px] font-semibold text-[var(--slate-light)] uppercase tracking-wider">
          This Week
        </h2>
      </div>

      <div className="px-2">
        {olderNotifs.map((n, i) => (
          <div
            key={n.id}
            className={`animate-fade-in-up opacity-0 stagger-${Math.min(i + 1, 3)}`}
            style={{ animationFillMode: "forwards" }}
          >
            <NotificationRow notif={n} />
          </div>
        ))}
      </div>
    </div>
  );
}
