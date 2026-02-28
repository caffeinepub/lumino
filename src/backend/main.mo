import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  module UserProfile {
    public type T = {
      username : Text;
      displayName : Text;
      avatarUrl : Text;
      bio : Text;
      followerCount : Nat;
      followingCount : Nat;
      postCount : Nat;
    };

    public func compare(a : T, b : T) : Order.Order {
      Text.compare(a.username, b.username);
    };
  };

  module Post {
    public type T = {
      id : Nat;
      authorId : Principal;
      imageUrl : Text;
      caption : Text;
      location : Text;
      likeCount : Nat;
      commentCount : Nat;
      createdAt : Time.Time;
    };

    public func compareByCreatedAt(a : T, b : T) : Order.Order {
      Int.compare(b.createdAt, a.createdAt);
    };
  };

  module Comment {
    public type T = {
      id : Nat;
      postId : Nat;
      authorId : Principal;
      text : Text;
      createdAt : Time.Time;
    };
  };

  module Story {
    public type T = {
      id : Nat;
      authorId : Principal;
      imageUrl : Text;
      createdAt : Time.Time;
    };

    public func compareByCreatedAt(a : T, b : T) : Order.Order {
      Int.compare(b.createdAt, a.createdAt);
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextPostId = 1;
  var nextCommentId = 1;
  var nextStoryId = 1;

  let userProfiles = Map.empty<Principal, UserProfile.T>();
  let posts = Map.empty<Nat, Post.T>();
  let comments = Map.empty<Nat, Comment.T>();
  let stories = Map.empty<Nat, Story.T>();
  let likes = Map.empty<Nat, Set.Set<Principal>>();
  let followers = Map.empty<Principal, Set.Set<Principal>>();
  let following = Map.empty<Principal, Set.Set<Principal>>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile.T {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their profile");
    };
    userProfiles.get(caller);
  };

  public query func getUserProfile(user : Principal) : async ?UserProfile.T {
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile.T) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func createPost(imageUrl : Text, caption : Text, location : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create posts");
    };
    let post : Post.T = {
      id = nextPostId;
      authorId = caller;
      imageUrl;
      caption;
      location;
      likeCount = 0;
      commentCount = 0;
      createdAt = Time.now();
    };
    posts.add(nextPostId, post);
    nextPostId += 1;
    post.id;
  };

  public query func getFeed(page : Nat, pageSize : Nat) : async [Post.T] {
    let allPosts = posts.values().toArray().sort(Post.compareByCreatedAt);
    let start = page * pageSize;
    if (start >= allPosts.size()) {
      return [];
    };
    let end = Nat.min(start + pageSize, allPosts.size());
    allPosts.sliceToArray(start, end);
  };

  public query func getPostById(postId : Nat) : async ?Post.T {
    posts.get(postId);
  };

  public query func getPostsByUser(user : Principal) : async [Post.T] {
    posts.values().toArray().filter(
      func(p) { p.authorId == user }
    );
  };

  public shared ({ caller }) func toggleLike(postId : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can like posts");
    };
    var currentLikes = switch (likes.get(postId)) {
      case (null) { Set.empty<Principal>() };
      case (?l) { l };
    };

    if (currentLikes.contains(caller)) {
      currentLikes.remove(caller);
      likes.add(postId, currentLikes);
      false;
    } else {
      currentLikes.add(caller);
      likes.add(postId, currentLikes);
      true;
    };
  };

  public query ({ caller }) func hasLiked(postId : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check like status");
    };
    switch (likes.get(postId)) {
      case (null) { false };
      case (?l) { l.contains(caller) };
    };
  };

  public shared ({ caller }) func addComment(postId : Nat, text : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add comments");
    };
    let comment : Comment.T = {
      id = nextCommentId;
      postId;
      authorId = caller;
      text;
      createdAt = Time.now();
    };
    comments.add(nextCommentId, comment);
    nextCommentId += 1;
    comment.id;
  };

  public query func getCommentsForPost(postId : Nat) : async [Comment.T] {
    comments.values().toArray().filter(
      func(c) { c.postId == postId }
    );
  };

  public shared ({ caller }) func followUser(userToFollow : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can follow others");
    };
    var currentFollowers = switch (followers.get(userToFollow)) {
      case (null) { Set.empty<Principal>() };
      case (?f) { f };
    };
    currentFollowers.add(caller);
    followers.add(userToFollow, currentFollowers);

    var currentFollowing = switch (following.get(caller)) {
      case (null) { Set.empty<Principal>() };
      case (?f) { f };
    };
    currentFollowing.add(userToFollow);
    following.add(caller, currentFollowing);
  };

  public shared ({ caller }) func unfollowUser(userToUnfollow : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unfollow others");
    };
    switch (followers.get(userToUnfollow)) {
      case (null) { Runtime.trap("User has no followers") };
      case (?f) {
        f.remove(caller);
        followers.add(userToUnfollow, f);
      };
    };

    switch (following.get(caller)) {
      case (null) { };
      case (?f) {
        f.remove(userToUnfollow);
        following.add(caller, f);
      };
    };
  };

  public query ({ caller }) func isFollowing(user : Principal) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check follow status");
    };
    switch (followers.get(user)) {
      case (null) { false };
      case (?f) { f.contains(caller) };
    };
  };

  public query func getFollowers(user : Principal) : async [Principal] {
    switch (followers.get(user)) {
      case (null) { [] };
      case (?f) { f.toArray() };
    };
  };

  public query func getFollowing(user : Principal) : async [Principal] {
    switch (following.get(user)) {
      case (null) { [] };
      case (?f) { f.toArray() };
    };
  };

  public shared ({ caller }) func addStory(imageUrl : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add stories");
    };
    let story : Story.T = {
      id = nextStoryId;
      authorId = caller;
      imageUrl;
      createdAt = Time.now();
    };
    stories.add(nextStoryId, story);
    nextStoryId += 1;
    story.id;
  };

  public query func getStories() : async [Story.T] {
    let now = Time.now();
    stories.values().toArray().filter(
      func(s) { now - s.createdAt <= 24 * 60 * 60 * 1_000_000_000 }
    ).sort(Story.compareByCreatedAt);
  };

  public shared ({ caller }) func seedData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed data");
    };
    let users = [
      {
        username = "alice";
        displayName = "Alice Wonderland";
        avatarUrl = "https://randomuser.me/api/portraits/women/1.jpg";
        bio = "Explorer of magical places 🌍";
        followerCount = 150;
        followingCount = 120;
        postCount = 10;
      },
      {
        username = "bob";
        displayName = "Bob Builder";
        avatarUrl = "https://randomuser.me/api/portraits/men/2.jpg";
        bio = "Building cool things 🛠️";
        followerCount = 200;
        followingCount = 180;
        postCount = 15;
      },
    ];

    for (user in users.values()) {
      userProfiles.add(caller, user);
    };

    let samplePosts = [
      {
        id = nextPostId;
        authorId = caller;
        imageUrl = "https://images.unsplash.com/photo-1";
        caption = "Beautiful sunset at the beach 🏖️";
        location = "Malibu, CA";
        likeCount = 50;
        commentCount = 10;
        createdAt = Time.now();
      },
      {
        id = nextPostId + 1;
        authorId = caller;
        imageUrl = "https://images.unsplash.com/photo-2";
        caption = "Hiking in the mountains 🥾";
        location = "Rocky Mountains";
        likeCount = 70;
        commentCount = 15;
        createdAt = Time.now();
      },
    ];

    for (post in samplePosts.values()) {
      posts.add(post.id, post);
      nextPostId += 1;
    };
  };
};
