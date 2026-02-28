# Lumino — Mobile Social Media App

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Mobile-first social media app with brutalist-lite aesthetic
- Home feed with high-resolution photography in rounded containers
- Post cards with user avatar, username, location tag, photo, like/comment/share actions
- Stories row at top of feed (horizontal scroll)
- Floating bottom navigation dock with thin-line icons (Home, Search, Create, Notifications, Profile)
- User profile page with grid photo layout
- Explore/search page with masonry-style photo grid
- Notifications page with activity feed
- Post detail view with comments
- Top app bar with logo and message/notification icons

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Create Motoko canister with posts, users, likes, comments, follows data models and CRUD APIs
2. Frontend: Build mobile-constrained (max-w-sm centered) React app with 5 main screens
3. Feed screen: stories row + post cards with photo, metadata, interaction buttons
4. Explore screen: masonry photo grid with search input
5. Notifications screen: activity list
6. Profile screen: avatar, stats, photo grid
7. Floating bottom dock navigation
8. Apply brutalist-lite design: cream/slate/electric-violet palette, glassmorphism dock, Inter typography, generous white space, rounded photo containers
9. Seed with sample posts featuring high-quality photography (placeholder images via unsplash)
