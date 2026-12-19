# Social App Prototype Plan

## Product summary

Build a modern, minimal, mobile-first Instagram-style social app for iOS and Android. It is a working prototype for live demos, backed by Clerk and Convex, with fixed demo users and posts so new users have content to explore immediately.

The app uses Expo Router native tabs and NativeWind. Real users authenticate with Google or Apple, create a profile, follow accounts, publish one photo or short video per post, like and comment, and exchange one-to-one text messages.

## Agreed scope and behavior

### In scope

- Sign up and sign in with Google and Apple. Show both provider buttons on iOS and Android.
- First-run profile setup with required unique username and display name, plus optional bio and avatar.
- Four primary tabs: Home, Messages, Explore, and Profile.
- Home feed of followed accounts' posts in newest-first order, with live updates. If the user follows nobody, show suggested demo accounts and follow actions.
- Explore with a grid of recent public posts and user search.
- Post creation with one media item selected from the device library, an optional caption, and a publish action. Accept images and videos up to 60 seconds and 25 MB per upload.
- Post detail screen with the full post, likes, and comments. Users can like/unlike, add comments, and delete their own comments.
- Profile pages with avatar, bio, follower/following counts, follow/message actions, and a post grid. Users can edit their own profile and delete their own posts.
- One-to-one text conversations started from a profile or Messages tab. Create a conversation when the first message is sent; update messages live.
- Messaging seeded accounts is allowed, but show a clear notice that demo accounts do not reply.
- Account deletion removes the user's posts, comments, likes, uploaded media, sent messages, and conversations.
- Fixed demo profiles and posts in the demo development environment. Demo profiles can be followed and interacted with but cannot authenticate.
- Online-only operation with visible loading, empty, and retry/error states.

### Out of scope for v1

- Push notifications, activity inbox, and interaction counters/badges.
- Private accounts, blocking, reporting, or moderation tools.
- Offline viewing or queuing posts/messages for later send.
- Multiple media items per post, hashtags, location, post editing, and media capture in-app.
- Web support, monetization, production release infrastructure, or automated demo replies.

## Screen flows

1. **Authentication:** Signed-out launch shows a custom NativeWind sign-in/sign-up screen with Google and Apple actions. After Clerk confirms the session, route to profile setup if the Convex profile does not exist; otherwise open Home.
2. **Profile setup:** Collect username and display name; allow optional bio and avatar. Enforce username uniqueness. Save the app profile in Convex and continue to Home.
3. **Home:** Query followed users' posts newest-first. Render a media-first feed card with author, timestamp, like control/count, and comment entry. If no followed profiles exist, show seeded suggestions. New posts and follow/unfollow changes update the feed live.
4. **Create post:** Open the system media library picker, validate item type, duration, and byte size, show a preview, accept an optional caption, upload media, then publish. Keep the composer open with a retryable error if upload or publish fails.
5. **Post detail:** Open from a feed card or Explore grid item. Display media, author, caption, likes, and comments; support like/unlike and comment creation/deletion.
6. **Explore:** Show recent public posts and a user search input. Search results open profile pages; post tiles open post detail.
7. **Profile:** Own profile includes edit and delete controls; other profiles include follow/unfollow and message actions. Show counts and a grid of that profile's posts.
8. **Messages:** Show conversations ordered by most recent message. Opening a profile's message action opens an existing conversation or a new unsent thread. The thread appears in the inbox after the first message. A seeded recipient displays the no-reply notice. Messages update live.
9. **Account deletion:** Require an explicit confirmation in account settings, then invoke a backend cleanup operation and sign out/return to the signed-out screen after completion.

## Data model and source of truth

Convex is the source of truth for application data and media storage. Clerk is the source of truth for authentication identity and provider credentials. Do not copy OAuth secrets into Convex or the client.

Suggested Convex tables:

- **profiles:** Clerk subject/user ID, unique normalized username, display name, optional bio, optional avatar storage ID, seeded/demo flag, creation/update times.
- **posts:** author profile ID, media storage ID, media kind, optional caption, creation time, optional duration/size metadata.
- **follows:** follower profile ID, followed profile ID, creation time; one directed relationship per pair.
- **likes:** user profile ID, post ID, creation time; one like per user/post.
- **comments:** author profile ID, post ID, body, creation time.
- **conversations:** participant profile IDs, creation time, latest-message metadata; exactly two participants for v1.
- **messages:** conversation ID, sender profile ID, text body, creation time.

Use Convex storage IDs for post and avatar media. Keep account ownership and all authorization decisions on the Convex backend. Every authenticated mutation must derive the actor from the verified Clerk identity rather than trusting a client-supplied user ID.

Account deletion must remove the profile's authored posts and their media, comments, likes, follows, messages, conversations that become invalid, and avatar media. For conversations with another real user, delete the deleted user's messages and remove the account from the conversation. This matches the selected policy that sent messages are deleted and the account is removed from conversations.

Seeded profiles are data records marked as demo accounts, not Clerk users. Seed a fixed set of profiles, posts, and Convex media in the one development/demo deployment. Never seed demo accounts into a future production deployment by default.

## Architecture and implementation sequence

### 1. Confirm the Expo and styling compatibility baseline

- Preserve the existing Expo SDK 58 line (`expo ~58.1.4`) and Expo Router (`~58.1.1`) unless a package's official compatibility requirements force a documented adjustment.
- Use Expo Router's `expo-router/native-tabs` for the four native tabs. The repository currently has a root Stack and placeholder index route; create route groups/layouts for auth/onboarding and the signed-in tab shell.
- Keep screen routes under `src/app/` and shared UI, hooks, and data helpers outside route files, per repository instructions.
- Before installing NativeWind, verify its current stable version against Expo SDK 58, React Native 0.88, and Reanimated 4. The current NativeWind installation page explicitly describes SDK 57 support; do not assume SDK 58 compatibility without verifying. Keep NativeWind as the chosen styling system; resolve any setup issue within that constraint.
- Use `npx expo install` for Expo and native modules. This repository has `package-lock.json` and no `bun.lock`, so follow npm-based project commands.

### 2. Add app providers, environment configuration, and authentication

- Add Clerk Expo and its required secure token storage/OAuth dependencies using Expo-compatible package resolution.
- Add Convex and configure a `ConvexReactClient`; wrap the app with Clerk first and the Clerk-aware Convex provider so Convex functions receive Clerk-authenticated identity.
- Configure the Clerk-to-Convex auth issuer/audience and the Convex development deployment.
- Implement the custom NativeWind Google/Apple sign-in screen. Configure provider support in Clerk and the required platform redirect/deep-link settings. Confirm the selected Clerk custom OAuth approach supports both provider buttons on both mobile platforms; use provider-supported browser/native handoff as required by the current Clerk SDK.
- Store publishable keys and public deployment URLs in documented Expo environment variables. Keep secret keys and deployment credentials out of source control. Add an example environment file with names/placeholders only.
- Protect signed-in routes, route new accounts to onboarding, and restore an authenticated session on app relaunch.

### 3. Build the Convex schema, auth helpers, and core operations

- Add the schema and indexes for profiles, posts, follows, likes, comments, conversations, and messages.
- Add shared backend helpers that require authentication, resolve the current profile, enforce ownership, and distinguish seeded profiles.
- Implement profile create/update, profile lookup/search, follow/unfollow, paginated feed and Explore queries, post creation/deletion, like/unlike, comment create/delete, conversation lookup/create, message send/list, and account deletion.
- Enforce uniqueness for normalized usernames, user/post likes, follow pairs, and conversation participant pairs. Reject self-follow and invalid conversation participants.
- Use Convex reactive queries for feed and conversation updates. Paginate feed, Explore, comments, and messages rather than loading all records at once.
- For media upload, generate an upload URL in Convex, upload bytes from the client, then create the post referencing the returned storage ID. Validate media metadata and size/duration before publish; handle upload failures without creating an orphaned visible post.
- Keep seeded profiles non-authenticating. Permit follows, likes, comments, and messages to them; surface the no-reply notice in their conversation UI.

### 4. Implement the mobile UI

- Establish a compact NativeWind design system with typography, spacing, colors, buttons, inputs, cards, loading states, and error states. Support safe areas and accessible labels/touch targets on both platforms.
- Build auth and profile onboarding first, followed by the native tab shell and each tab screen.
- Use efficient list/grid rendering, stable keys, image sizing/caching appropriate to feed cells, and avoid loading full-resolution media into list thumbnails.
- Add empty states, pull-to-refresh/retry affordances where useful, optimistic likes/follows where safe, and rollback/error feedback when a mutation fails.
- For the media library picker, configure only required photo/video access. Explain denied/restricted permissions and provide a path to system settings if needed. No camera permission is needed because capture is out of scope.
- Keep the interface mobile-first and platform-compatible; use platform-specific differences only where native tabs, provider sign-in, or media permissions require them.

### 5. Seed demo content and configure development builds

- Provide a repeatable seed operation/script for fixed demo profiles and posts, safe to rerun without duplicating rows.
- Include enough seeded users/posts to populate Home after following suggestions and to populate Explore. Ensure seeded content uses the same post/profile shapes as real data.
- Create iOS and Android development builds for the native dependencies and test on both platforms. Expo Go is not the acceptance target for native OAuth/development-build dependencies.
- Document required Clerk dashboard configuration, Convex deployment setup, environment variables, seed procedure, and local run/build commands.

### 6. Validate against acceptance criteria

- Run `npx expo lint` and `npx tsc --noEmit` before calling the implementation complete, as required by the repository instructions.
- Verify on iOS and Android development builds: sign in/up with both providers, onboarding/profile uniqueness, tabs, feed ordering and empty state, follow/unfollow live changes, media selection/validation/upload, post detail and comments, like/unlike, profile edit, DMs including seeded-recipient notice, and account deletion cleanup.
- Verify signed-out access is blocked from private app operations, unauthorized users cannot mutate another user's content, duplicate likes/follows are prevented, and slow/failing network requests show retryable errors.
- Verify seed setup is repeatable and only targets the development/demo deployment.

## Interfaces and public API changes

- No public API is exposed outside the mobile client in v1. Convex functions form the app's internal client/backend contract.
- Add typed Convex query/mutation interfaces for the operations listed above, plus shared TypeScript types for profile, post, comment, conversation, and message records.
- Add Expo route groups for signed-out/auth/onboarding screens and signed-in native tabs; retain typed route support.

## Assumptions and defaults

- Every app feature requires an authenticated user; Explore content is public to signed-in app users.
- Username uniqueness is case-insensitive after normalization; exact allowed character set and length should be selected during implementation and documented in validation errors.
- A profile has one avatar; a post has one image or one video and an optional caption.
- A media item is limited to 25 MB, and videos are limited to 60 seconds.
- Likes/follows are unique per user/object or directed user pair; conversations are one-to-one and unique per pair.
- Users may send text messages to any real or seeded account. Seeded accounts never reply automatically.
- Account deletion permanently removes the selected content and message history rather than anonymizing it.
- There is one Convex development deployment for the prototype; a separate production deployment is deferred.
- No push notifications, moderation tools, offline mode, or web client are required for prototype completion.

## Open risks and setup dependencies

- **NativeWind and SDK 58:** Verify current NativeWind compatibility with this repository's Expo SDK 58 / React Native 0.88 / Reanimated 4 versions before implementation. If the current stable line is incompatible, keep NativeWind and determine a compatible setup/version rather than silently replacing the styling stack.
- **OAuth/provider setup:** Real Google and Apple sign-in requires Clerk dashboard configuration, provider credentials, and correct iOS/Android redirect/deep-link configuration. Apple credential configuration and cross-platform Apple sign-in need an implementation-time check against Clerk's current supported flow.
- **External project access:** Clerk and Convex project credentials/deployments are not present in the repository. The owner will need to provide/configure them before live auth and backend demos can run.
- **Media limits:** Confirm Convex storage and upload behavior for the selected 25 MB cap and video types. Compressing/transcoding is not in v1; if raw source media causes slow uploads, revisit this after the demo baseline.
- **Account deletion:** The cleanup must account for Convex storage references and shared conversations so deletion is complete and idempotent, including retry after partial failure.
- **Demo account messaging:** Sending messages to seeded users intentionally has no reply path; the UI must set that expectation clearly before the first send.
- **Release method:** The chosen delivery target is iOS/Android development builds. EAS profiles, signing, and any distribution channel (internal testers vs local devices) remain to be chosen when implementation begins.

## Version-checked references

- [Expo SDK 58 versioned documentation](https://docs.expo.dev/versions/v58.0.0/)
- [Expo Router native tabs for SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/router/native-tabs/)
- [Expo SDK 58 ImagePicker](https://docs.expo.dev/versions/v58.0.0/sdk/imagepicker/)
- [Expo guide for Clerk](https://docs.expo.dev/guides/using-clerk/)
- [Convex and Clerk integration](https://docs.convex.dev/auth/clerk)
- [NativeWind installation and compatibility notes](https://www.nativewind.dev/docs/getting-started/installation)
