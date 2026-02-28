import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { T, T__1, T__2, T__3 } from "../backend.d";
import { useActor } from "./useActor";

// ─── Mock Data ───────────────────────────────────────────────────────────────

export const MOCK_USERS = [
  {
    username: "emiko.sato",
    displayName: "Emiko Sato",
    avatar: "/assets/generated/avatar-1.dim_200x200.jpg",
  },
  {
    username: "rafael.m",
    displayName: "Rafael Morales",
    avatar: "/assets/generated/avatar-2.dim_200x200.jpg",
  },
  {
    username: "cleo.j",
    displayName: "Cleo Jung",
    avatar: "/assets/generated/avatar-3.dim_200x200.jpg",
  },
];

export const MOCK_POSTS: T__2[] = [
  {
    id: 1n,
    authorId: { toText: () => "emiko.sato" } as never,
    createdAt: BigInt(Date.now() - 2 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-1.dim_800x1000.jpg",
    caption: "Serenity found between ancient stones and golden light. ✦",
    location: "Kyoto, Japan",
    likeCount: 2841n,
    commentCount: 47n,
  },
  {
    id: 2n,
    authorId: { toText: () => "rafael.m" } as never,
    createdAt: BigInt(Date.now() - 5 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-2.dim_800x1000.jpg",
    caption: "Paris never gets old. Every cobblestone tells a story.",
    location: "Marais, Paris",
    likeCount: 1923n,
    commentCount: 31n,
  },
  {
    id: 3n,
    authorId: { toText: () => "cleo.j" } as never,
    createdAt: BigInt(Date.now() - 9 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-3.dim_800x1000.jpg",
    caption: "Morning light. Still coffee. A perfect Saturday.",
    location: "Copenhagen",
    likeCount: 3104n,
    commentCount: 62n,
  },
  {
    id: 4n,
    authorId: { toText: () => "emiko.sato" } as never,
    createdAt: BigInt(Date.now() - 24 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-4.dim_800x1000.jpg",
    caption: "Where the ocean meets the edge of the world.",
    location: "Big Sur, California",
    likeCount: 4521n,
    commentCount: 89n,
  },
  {
    id: 5n,
    authorId: { toText: () => "rafael.m" } as never,
    createdAt: BigInt(Date.now() - 36 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-5.dim_800x1000.jpg",
    caption: "Neon and rain. The city never sleeps, neither do I.",
    location: "Shinjuku, Tokyo",
    likeCount: 5832n,
    commentCount: 113n,
  },
];

export const MOCK_STORIES: T__1[] = [
  {
    id: 1n,
    authorId: { toText: () => "emiko.sato" } as never,
    createdAt: BigInt(Date.now() - 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-1.dim_800x1000.jpg",
  },
  {
    id: 2n,
    authorId: { toText: () => "rafael.m" } as never,
    createdAt: BigInt(Date.now() - 2 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-2.dim_800x1000.jpg",
  },
  {
    id: 3n,
    authorId: { toText: () => "cleo.j" } as never,
    createdAt: BigInt(Date.now() - 4 * 3600 * 1000) * 1000000n,
    imageUrl: "/assets/generated/post-photo-3.dim_800x1000.jpg",
  },
];

export const MOCK_PROFILE: T = {
  username: "emiko.sato",
  displayName: "Emiko Sato",
  bio: "Photographer & wanderer. Tokyo → everywhere. I shoot with my soul.",
  avatarUrl: "/assets/generated/avatar-1.dim_200x200.jpg",
  postCount: 247n,
  followerCount: 18400n,
  followingCount: 312n,
};

export const MOCK_COMMENTS: T__3[] = [
  {
    id: 1n,
    postId: 1n,
    authorId: { toText: () => "rafael.m" } as never,
    createdAt: BigInt(Date.now() - 30 * 60 * 1000) * 1000000n,
    text: "Absolutely breathtaking! The light in this photo is just perfection. 🌿",
  },
  {
    id: 2n,
    postId: 1n,
    authorId: { toText: () => "cleo.j" } as never,
    createdAt: BigInt(Date.now() - 60 * 60 * 1000) * 1000000n,
    text: "I can almost hear the silence here. Magic.",
  },
  {
    id: 3n,
    postId: 1n,
    authorId: { toText: () => "emiko.sato" } as never,
    createdAt: BigInt(Date.now() - 90 * 60 * 1000) * 1000000n,
    text: "Thank you all! Kyoto at sunrise is truly another world 🍂",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getUserForPost(post: T__2) {
  const key =
    typeof post.authorId === "object" && "toText" in post.authorId
      ? (post.authorId as { toText: () => string }).toText()
      : String(post.authorId);
  return MOCK_USERS.find((u) => u.username === key) ?? MOCK_USERS[0];
}

export function formatTimeAgo(createdAt: bigint): string {
  const ms =
    Number(createdAt) > 1e15
      ? Number(createdAt) / 1_000_000
      : Number(createdAt);
  const diff = Date.now() - ms;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

export function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toLocaleString();
}

// ─── Queries ─────────────────────────────────────────────────────────────────

export function useFeed() {
  const { actor, isFetching } = useActor();
  return useQuery<T__2[]>({
    queryKey: ["feed"],
    queryFn: async () => {
      if (!actor) return MOCK_POSTS;
      try {
        const result = await actor.getFeed(0n, 20n);
        return result.length > 0 ? result : MOCK_POSTS;
      } catch {
        return MOCK_POSTS;
      }
    },
    enabled: !isFetching,
    initialData: MOCK_POSTS,
    staleTime: 30_000,
  });
}

export function useStories() {
  const { actor, isFetching } = useActor();
  return useQuery<T__1[]>({
    queryKey: ["stories"],
    queryFn: async () => {
      if (!actor) return MOCK_STORIES;
      try {
        const result = await actor.getStories();
        return result.length > 0 ? result : MOCK_STORIES;
      } catch {
        return MOCK_STORIES;
      }
    },
    enabled: !isFetching,
    initialData: MOCK_STORIES,
  });
}

export function useComments(postId: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<T__3[]>({
    queryKey: ["comments", postId.toString()],
    queryFn: async () => {
      if (!actor) return MOCK_COMMENTS.filter((c) => c.postId === postId);
      try {
        const result = await actor.getCommentsForPost(postId);
        return result.length > 0
          ? result
          : MOCK_COMMENTS.filter((c) => c.postId === postId);
      } catch {
        return MOCK_COMMENTS.filter((c) => c.postId === postId);
      }
    },
    enabled: !isFetching,
    initialData: MOCK_COMMENTS.filter((c) => c.postId === postId),
  });
}

export function useProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<T>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return MOCK_PROFILE;
      try {
        const result = await actor.getCallerUserProfile();
        return result ?? MOCK_PROFILE;
      } catch {
        return MOCK_PROFILE;
      }
    },
    enabled: !isFetching,
    initialData: MOCK_PROFILE,
  });
}

export function useToggleLike(postId: bigint) {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) return true;
      return actor.toggleLike(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
  });
}

export function useAddComment(postId: bigint) {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      if (!actor) return 0n;
      return actor.addComment(postId, text);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", postId.toString()],
      });
    },
  });
}
