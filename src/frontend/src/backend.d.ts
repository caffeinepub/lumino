import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface T__3 {
    id: bigint;
    authorId: Principal;
    createdAt: Time;
    text: string;
    postId: bigint;
}
export type Time = bigint;
export interface T__2 {
    id: bigint;
    likeCount: bigint;
    authorId: Principal;
    createdAt: Time;
    imageUrl: string;
    caption: string;
    commentCount: bigint;
    location: string;
}
export interface T {
    bio: string;
    postCount: bigint;
    username: string;
    displayName: string;
    avatarUrl: string;
    followerCount: bigint;
    followingCount: bigint;
}
export interface T__1 {
    id: bigint;
    authorId: Principal;
    createdAt: Time;
    imageUrl: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addComment(postId: bigint, text: string): Promise<bigint>;
    addStory(imageUrl: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPost(imageUrl: string, caption: string, location: string): Promise<bigint>;
    followUser(userToFollow: Principal): Promise<void>;
    getCallerUserProfile(): Promise<T | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCommentsForPost(postId: bigint): Promise<Array<T__3>>;
    getFeed(page: bigint, pageSize: bigint): Promise<Array<T__2>>;
    getFollowers(user: Principal): Promise<Array<Principal>>;
    getFollowing(user: Principal): Promise<Array<Principal>>;
    getPostById(postId: bigint): Promise<T__2 | null>;
    getPostsByUser(user: Principal): Promise<Array<T__2>>;
    getStories(): Promise<Array<T__1>>;
    getUserProfile(user: Principal): Promise<T | null>;
    hasLiked(postId: bigint): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isFollowing(user: Principal): Promise<boolean>;
    saveCallerUserProfile(profile: T): Promise<void>;
    seedData(): Promise<void>;
    toggleLike(postId: bigint): Promise<boolean>;
    unfollowUser(userToUnfollow: Principal): Promise<void>;
}
