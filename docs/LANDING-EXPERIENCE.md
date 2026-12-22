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

1. **Hero** — the headline frames a communication device. Scrolling opens it into
   layers, then its display becomes the app: three people reviewing a print proof.
2. **Space** (`#space`) — Chat, Whiteboard and Meeting float apart and close into
   one window. On desktop the steps bring each tab to the front; on narrow screens
   each step carries its own clip.
3. **Private** (`#private`) — a pale and a graphite device with one signal between
   them, and a private chat with the call started from it.
4. **Inbox** (`#inbox`) — a pager panel full of signals goes quiet until one is
   left. The panel closes to a strip and the real Inbox opens beneath it.
5. **Channels** (`#channels`) — six modules on a rack. Choosing one moves its key
   from its socket into the housing, beside the create-channel flow.
6. **Cross-Space** (`#cross-space`) — two docks at opposite edges and one Vermilion
   cable, with a message travelling each way.
7. **Make it yours** (`#make-it-yours`) — theme presets as finish samples. Choosing
   one recolours the app around the recording.
8. **Apps** (`#apps`) — a patch field: every provider has a jack, wired into one channel.
9. Encryption band (a core enclosed by smoked layers), FAQ (with its `FAQPage`
   JSON-LD), and the closing call to action with a link to the separate pricing page.

## Clips

`public/showcase/<name>-light` and `<name>-dark`, each as a VP9 `.webm`, an HEVC
`.mp4` for Safari, and a `.webp` poster. `src/components/landing/clip.tsx` picks
the files for the page theme, so toggling the theme swaps every clip. The hero
loads eagerly and starts six seconds into the recording to match the print
proof on the poster. Each subsequent loop includes the full conversation.
Other clips load their poster and preload metadata near the viewport,
play muted while visible and pause offscreen or in a hidden tab. A WebM decode
failure retries the MP4. If both fail, the poster remains. Reduced motion
keeps clips on their posters and omits the video sources.

The clips were recorded from the dev stack with Playwright: one persistent
browser profile per person (Mali, Krit, Sam, June) driving the app, and two
extra camera profiles for Mali (light and dark) recording through CDP
screencast at 2x. Each loop crossfades its last second into its first. Loading states (message
skeletons, call connecting, the screen-share spinner) were trimmed out, so a
re-record has to trim them again.
The existing footage shows the English app. The landing site supplies localized
accessible descriptions for both languages.

To re-record one, keep the crop and length similar so the frame ratios in
`src/content/site.ts` still match.

## Visual language

A modern communication product with an analog soul: matte polymer shells, smoked
display glass, perforation, dot matrix, keys and sockets. Recordings of the app
always sit in a frame and stay readable. The rules:

- Vermilion marks a signal, a physical action or a selected state. Nothing else.
  Other colours appear only in theme presets and inside recordings.
- Dot matrix belongs to displays. Headings and copy stay in IBM Plex Sans.
- Each section has its own composition and its own mechanism. Do not repeat a
  mechanism in a second section, and do not add objects that explain nothing.
- Small-radius squares for pixels, keys and indicators, never circles or pills.
- Links, fields and buttons look like Veil's own controls, not like hardware.

## Light and background

Light comes from something on the page, and each background says something about
its section. Decoration stays under the canvas and the content, takes no pointer
events and is `aria-hidden` or a pseudo-element.

- **Hero and closing** — a lit wall with a printed dot field. CSS draws the dots;
  `SignalField` in `scene/light.tsx` raises them under the pointer and as a signal
  leaves the device. Both use a 20px pitch from the same corner: change them together.
- **Space** — daylight through a louvre, crossing the wall as the page scrolls.
- **Private** — each device lights its side of the wall, and an arriving signal
  lights the device it reaches.
- **Inbox** — the panel lights the room, which dims as the signals go quiet.
- **Channels** — rack rails. **Cross-Space** — two grounds that never meet.
- **Themes** — the chosen finish throws its colour on the wall.
- **Encryption** — the layers around the core carry on into the wall.
- Apps and FAQ stay plain on purpose.

The key light follows the pointer in the hero. `Lamp` is one shared point light
that the object on screen sets through `pulse.lamp`; keep it at one, because the
number of lights is compiled into every material.

## Motion

Framer Motion drives all DOM motion with the values in `src/lib/landing-motion.ts`:
`mechanism` (critically damped spring for parts), `detents` (stepped easing for
displays) and `shutter` (type opening through a row of slits). The opening plays
once per session, and a direct section link or reduced motion skips it.

`choreography.ts` holds the scroll poses as pure functions shared by the DOM and
the canvas, so reverse scrolling retraces the same path. Hero and Inbox pin only
when `PINNED` matches. The same media query is repeated in `hero.css` and
`veil-landing.css`; change all of them together. Smaller or shorter windows use
ordinary scrolling.

## 3D

`spatial-stage.tsx` lazy-loads `scene/stage.tsx` after the first paint. One fixed
React Three Fiber canvas sits above section backgrounds and below section content.
Anything sticky that must cover it needs its own `z-index: 2`.

- One world unit is one CSS pixel at z = 0. Objects find their place through DOM
  elements marked `data-object`, read by `scene/anchor.ts`.
- `scene/kit.ts` builds all geometry, materials and the studio lighting in code.
  `scene/pager.tsx` is the device, `scene/objects.tsx` the Inbox panel, the
  private link, the cable and the vault, `scene/matrix.ts` the dot-matrix shader,
  `scene/light.tsx` the lamp and the dot field.
- The hero display shows the same `<video>` as the DOM stage. Once the device is
  face-on the DOM version takes over, so the text is sharp and controls work.
- The pointer opens perforations in the hero shell. `trail.ts` records the stroke.
- Rendering is on demand. Scrolling and pointer movement request frames; displays
  tick only while they are on screen, and nothing renders in a hidden tab. Slow
  devices drop to a pixel ratio of 1, then lose the canvas.
- Narrow screens use lighter geometry, no shadow map and a lower pixel ratio.

The `has-scene` class on `<main>` hides the CSS and image stand-ins. They cover
loading, missing WebGL, a lost context, reduced motion, forced colors, data saver
and low device memory. `public/device/{pale,graphite}.webp` are renders of the
device; make new ones if its shape changes. `public/showcase/finish-*.webp` is a
frame of the theme recording with a transparent window for the preset colour.

## Product boundaries

- Private chats and calls are end-to-end encrypted. Space chats and meeting
  media use end-to-end encryption when on MLS. Whiteboards, tasks, and posts use
  keys managed by Veil.
- The whiteboard is powered by Excalidraw; the Space step and the channel list
  both say so.
- Apps never read messages; members choose what to send them. That sentence is
  the app's own.
- Cross-Space: the partner owner connects from a link, and neither Space gains
  members.

## Verification targets

- 320, 390, 768, 1024, 1440 and 2560 CSS pixels, light and dark, no page overflow
- Theme toggle swaps clips without losing scroll position
- Reduced motion
- Both languages across `/`, `/contact`, `/terms-of-service`, `/privacy-policy`,
  pricing, and the not-found route. Test language switching with a section link.
- `pnpm lint`, `pnpm build`, and `node --test src/content/*.test.mjs src/components/landing/*.test.mjs src/lib/*.test.mjs`
