# UI Design Generation Prompt

Copy the prompt below into your image-generation or UI-design tool. Replace `[APP NAME]` if you have chosen a product name.

```text
Create a complete, cohesive mobile UI design system and high-fidelity screen design set for Codexgram, a modern photo-and-video social app for iOS and Android. The app lets authenticated users discover public posts, follow people, publish one image or short video with an optional caption, like and comment, manage a profile, and send one-to-one text messages. The product is a polished, realistic prototype for live demos with seeded demo profiles and posts.

DESIGN DIRECTION
- Modern, clean, minimal, mobile-first, premium editorial social product.
- Make the app feel expressive, welcoming, and photo-led, with a distinctive identity rather than a clone of an existing social network.
- Light mode first, generous white space, crisp off-white surfaces, deep charcoal text, soft gray secondary text, and a confident cobalt-blue accent for primary actions and active states. Use restrained warm-neutral details and subtle teal only for secondary emphasis.
- Large, immersive photography; rounded cards around 16–20 px; subtle elevation; pill-shaped action buttons and filter chips; polished native-feeling tab navigation.
- Use a refined sans-serif similar to SF Pro or Inter with a clear editorial hierarchy. Keep body text comfortably readable and labels short.
- Use realistic posts and believable profile details. Photos should feel like authentic, high-quality everyday travel, food, portrait, and lifestyle photography, not stock-photo collages.
- Keep controls thumb-friendly, accessible, high contrast, and consistent across every screen. Respect mobile safe areas and the native iOS/Android feel.

DESIGN SYSTEM BOARD
Show a compact visual style guide alongside the app screens: color swatches with hex labels, typography scale, spacing rhythm, corner-radius examples, button and chip styles, input fields, post cards, avatars, icon treatment, and loading/empty/error state examples. Use one consistent icon style and one coherent component system throughout.

SCREENS TO DESIGN
1. SIGN IN / WELCOME
   - A polished welcome screen with a simple [APP NAME] wordmark and a strong social-photo hero image.
   - Exact headline: “Share what moves you.”
   - Short supporting line about discovering people and places through their posts.
   - Clear “Continue with Google” and “Continue with Apple” buttons, plus a subtle sign-in/sign-up prompt. These provider actions are available on both iOS and Android.
   - Keep the layout focused and avoid extra authentication methods.

2. PROFILE SETUP
   - Avatar upload affordance, required display-name and unique-username fields, optional bio field, progress indication, and a clear “Continue” action.
   - Include a concise inline username validation state without making the form feel technical.

3. HOME FEED
   - Native bottom tabs labeled Home, Messages, Explore, and Profile, with Home active.
   - A clean top bar with the app mark and a subtle create-post action.
   - A vertically scrolling feed of followed accounts, newest first. Each post card has an avatar, display name, username, timestamp, large image/video, optional caption, like button/count, and comment entry.
   - Show one populated feed state and one empty Following state with suggested seeded profiles and clear follow buttons.

4. CREATE POST
   - A focused composer showing selected image/video preview, a caption field, clear remove/replace-media action, and a prominent “Share” button.
   - Communicate the one-media-item limit. Show a clear validation state for media over 25 MB or a video over 60 seconds.

5. EXPLORE
   - Native tabs with Explore active.
   - Search field for people, plus a visually balanced grid of recent public image/video posts.
   - Include a user-search results state with profile rows and follow actions. Keep search and content discovery clear and uncluttered.

6. POST DETAIL AND COMMENTS
   - Full post view with author header, media, caption, like action/count, and a readable comments list.
   - Include a simple add-comment composer and a subtle delete action on the signed-in user's own comment only.

7. OTHER USER PROFILE
   - Large avatar, display name, username, optional bio, follower/following counts, follow/unfollow action, and message action.
   - Show the user's posts in a clean three-column image grid.

8. OWN PROFILE AND EDIT PROFILE
   - Native tabs with Profile active; show avatar, name, username, bio, follower/following counts, and a three-column post grid.
   - Include clear edit-profile and account-settings entry points. Show the edit screen with display name, username, optional bio, avatar editor, save action, and inline validation.

9. MESSAGES INBOX
   - Native tabs with Messages active.
   - Conversation rows with avatar, display name, latest message preview, and timestamp. Keep the list calm and readable, with an inviting empty state.

10. MESSAGE THREAD
   - A polished one-to-one text chat with clear sender/recipient hierarchy, comfortable message bubbles, composer, and send action.
   - Include a seeded-demo-recipient version with a small, friendly notice that demo accounts do not reply.

11. DELETE ACCOUNT CONFIRMATION
   - A clear, restrained confirmation screen or sheet that explains account deletion permanently removes the user's posts, comments, likes, uploaded media, and sent messages. Use a destructive red action, a safe cancel action, and no alarming visual treatment.

LAYOUT AND PRESENTATION
- Show each screen as a separate, complete, front-facing modern iPhone-style device mockup with realistic status bar, native safe areas, and consistent dimensions. Keep screen content inside the device; do not crop navigation, buttons, or important text.
- Arrange the screens as a clear product-design presentation with labeled screen names and enough spacing to compare components. Include the design-system board as a separate section of the presentation.
- Keep the four-tab navigation identical wherever it appears. Use detail, edit, composer, and confirmation screens as pushed or modal screens without inventing extra primary tabs.
- Make the populated screens feel real but keep all copy concise and legible. Use the exact screen labels and button text specified above.
- Give every screen the same visual language, photo treatment, spacing, typography, icon family, and interaction styling.

AVOID
- Travel-planning features, AI chat/planning, maps, budgets, hotels, flights, or destination discovery.
- Stories, Reels-style controls, shopping, ads, follower recommendations mixed into a populated Following feed, or unrequested features.
- Private-account controls, report/block flows, push-notification center, activity badges, offline queues, or group chats.
- Dense dashboards, tiny unreadable text, excessive gradients, heavy glassmorphism, hard shadows, neon colors, generic template styling, inconsistent tab bars, duplicated screens, device perspective angles, watermarks, or logos from existing social apps.

OUTPUT GOAL
The result should look like a coherent, premium App Store social app concept that a product and engineering team can use as a clear visual reference for implementing the agreed prototype. Prioritize consistent screen structure and believable mobile UX over decorative effects.
```
