# Landing experience

The home route shows Veil working, not described. Every product section is a
looping recording of the real app, made with real accounts talking to each
other, and cropped to the part of the screen the section is about.

## The story the copy tells

Work gets scattered and decisions get lost between tools. Veil keeps people,
talk and files in one Space (hero, Space), keeps a conversation private when it
should be (Private), asks for less of your attention (Inbox, the Attention-less
Inbox), lets each team shape the Space around how it works (Channels, Your
Space your way), reaches partners without adding guests (Cross-Space) and takes
in the tools a team already uses (Apps). Headings and body copy start from the
problem; the clips are the proof. The copy never compares Veil with other
products, and never narrates the people in a clip (Studio North is demo data).

## Sections, in order

1. **Hero** — the whole app window: three people reviewing a print proof.
2. **Space** (`#space`) — Chat, Whiteboard and Meeting. On desktop the steps
   scroll past a pinned frame that swaps its clip; on narrow screens each step
   carries its own clip.
3. **Private** (`#private`) — a private chat and a call started from it.
4. **Inbox** (`#inbox`) — mentions landing under Attention required.
5. **Channels** (`#channels`) — the six channel types and the create-channel flow.
6. **Cross-Space** (`#cross-space`) — a channel shared between Studio North and
   Paper & Pulp, with a connector line drawn as you scroll.
7. **Make it yours** (`#make-it-yours`) — themes switching the real app.
8. **Apps** (`#apps`) — the app catalogue and a webhook posting into a channel.
9. Privacy band, FAQ (with its `FAQPage` JSON-LD) and the closing call to action.

## Clips

`public/showcase/<name>-light` and `<name>-dark`, each as a VP9 `.webm`, an HEVC
`.mp4` for Safari, and a `.webp` poster. `src/components/landing/clip.tsx` picks
the files for the page theme, so toggling the theme swaps every clip. Clips load
nothing until they near the screen, then autoplay on a loop with no controls.
With reduced motion a clip stays on its poster.

The clips were recorded from the dev stack with Playwright: one persistent
browser profile per person (Mali, Krit, Sam, June) driving the app, and two
extra camera profiles for Mali (light and dark) recording through CDP
screencast at 2x. Each loop crossfades its last second into its first. Loading states (message
skeletons, call connecting, the screen-share spinner) were trimmed out, so a
re-record has to trim them again.
To re-record one, keep the crop and length similar so the frame ratios in
`src/content/site.ts` still match.

## Motion

- Headings rise line by line out of a mask, once, when they enter.
- Clip frames grow into place and lose a slight backwards tilt as they scroll
  toward the middle of the screen (`useScroll` → `useTransform` → `useSpring`).
- The hero window flattens as the page starts to scroll.
- The private call card drifts against the chat at a different speed.
- The Cross-Space line draws with scroll; the app names run in a marquee.

Reduced motion removes all of it: no transforms, no marquee, paused clips.

## Product boundaries

- Private chats and Space chats are end-to-end encrypted, and so is a call
  started from a private chat. Whiteboards, tasks and posts are not.
- The whiteboard is powered by Excalidraw; the Space step and the channel list
  both say so.
- Apps never read messages; members choose what to send them. That sentence is
  the app's own.
- Cross-Space: the partner owner connects from a link, and neither Space gains
  members.

## Verification targets

- Desktop and 390px mobile, light and dark, no horizontal scroll
- Theme toggle swaps clips without losing scroll position
- Reduced motion
- `/`, `/contact`, `/terms-of-service`, `/privacy-policy`, and the not-found route
- `pnpm lint` and `pnpm build`
