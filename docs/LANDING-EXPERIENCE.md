# Landing experience

The home route shows Veil working, not described. Every product section is a
looping recording of the real app, made with real accounts talking to each
other, and cropped to the part of the screen the section is about.

## The story the copy tells

Work gets scattered and decisions get lost between tools. Veil keeps people,
talk and files in one Space (hero, Space), keeps a conversation private when it
should be (Private), asks for less of your attention (Inbox, the Attention-less
Inbox), lets each team shape the Space around how it works (Channels, Your
Space your way), reaches customers without adding guests (Cross-Space) and takes
in the tools a team already uses (Apps). Headings and body copy start from the
problem; the clips are the proof. The copy never compares Veil with other
products, and never narrates the people in a clip (Fieldnorth and Pantry Lane are demo data).

## The journey

The page is Veil's own window, seen in depth. The hero opens a pager and finds
the app's window inside it. Its cover lifts past the reader, and everything until
the closing floats over one neutral surface: canvases in the app's 0.75rem frame,
portraits, channel tiles and Spaces. One hairline runs the whole way down, through
the gutters and between the two people and the two Spaces, and a short Vermilion
signal travels along it as the page scrolls. It ends at the closing device, whose
display wakes when the signal arrives.

## Sections, in order

1. **Hero** — the headline frames a communication device. Scrolling opens it into
   layers, one of them the app's window, then its display becomes the app: three
   people finding a checkout fault. While it is pinned, an arrow at the lower left fades
   in after a second, moves up and down three times to say that the page scrolls,
   then rests.
2. **Space** (`#space`) — Chat, Whiteboard and Meeting float apart and close into
   one canvas. On desktop the steps bring each tab to the front; on narrow screens
   each step carries its own clip.
3. **Private** (`#private`) — two portraits turn to each other across a private chat,
   and the call is started from it. A message passes each way on the line behind.
4. **Inbox** (`#inbox`) — messages pass as rows until only what needs an answer is
   left. The panel closes to that row and the real Inbox opens beneath it.
5. **Channels** (`#channels`) — six tiles and one canvas, which takes the shape each
   kind of channel needs. It shows channels being made until a tile is chosen.
6. **Cross-Space** (`#cross-space`) — two Spaces and the line between them, with a
   message travelling each way.
7. **Make it yours** (`#make-it-yours`) — theme presets. Choosing one recolours
   the window around the recording, as it does in the app.
8. **Apps** (`#apps`) — a patch field: every provider is wired into the canvas
   where an update arrives in a channel.
9. Encryption band (a core behind translucent veils), FAQ (with its `FAQPage`
   JSON-LD), and the closing call to action with a link to the separate pricing page.

## Clips

`public/showcase/<name>-light` and `<name>-dark`, each as a VP9 `.webm`, an HEVC
`.mp4` for Safari, and a `.webp` poster. `src/components/landing/clip.tsx` picks
the files for the page theme, so toggling the theme swaps every clip. The hero
loads eagerly. Other clips load their poster and preload metadata near the viewport,
play muted while visible and pause offscreen or in a hidden tab. A WebM decode
failure retries the MP4. If both fail, the poster remains. Reduced motion
keeps clips on their posters and omits the video sources.

The clips run at 24 fps and tell one story. Fieldnorth, a technology consultancy
(Mali, Krit, Sam), is about to launch an ordering system for Pantry Lane, a
grocery chain (June). Checkout breaks on Tuesday, the team traces and fixes it,
and the customer approves it in a shared channel.

They were recorded from the nightly build with Playwright: one persistent
browser profile per person driving the app, and two extra camera profiles for
Mali (light and dark) recording through CDP screencast at 2x. Each loop
crossfades its end into its start. Loading states (message skeletons, call
connecting, the screen-share spinner) were trimmed out, so a re-record has to
trim them again.
The footage shows the English app. The landing site supplies localized
accessible descriptions for both languages.

To re-record one, keep the crop and length similar so the frame ratios in
`src/content/site.ts` still match.
The hero clip never zooms: its “+” pins sit at fixed points on the picture. Recording
the theme clip needs Veil Plus on Mali's account.

## Visual language

`../veil/DESIGN.md` (Veil Flow) is the source. The landing page shows that system
in depth and adds motion to it; it does not have a look of its own. The rules:

- The page is `--window-bg` from header to footer. Sections have no background.
  Recordings sit on `--content-bg` in a frame with the canvas radius plus the inset.
- Fill, hairline, spacing and type carry the hierarchy. Floating frames use the
  overlay shadow. No texture, gradient, glow, bezel or printed decoration.
- Vermilion marks the forward action, a signal or a selected state. Nothing else.
  Other colours appear only in theme presets, portraits and inside recordings.
- The pager is the one object that is not from the app. It is matte and neutral
  with a single Vermilion key. Dot matrix belongs to its display only.
- Use the role radii: 4px details, 8px controls, 12px canvases, 30% portraits.
- Tiles and controls change fill when chosen and stay where they are.
- Do not add objects that explain nothing.

In the canvas, flat parts use unlit materials so a token looks the same there as
in CSS, and their sides are drawn in the hairline colour. Only the pager, the
portraits' sides and the encryption layers are lit. CSS colours the page;
`scene/board.tsx` adds just the shadows that fall on it and the line across it.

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
  `scene/pager.tsx` is the device, `scene/objects.tsx` the Inbox panel, the packets
  between the portraits, the line between Spaces and the vault, `scene/parts.tsx` the
  frames, portraits and channel tiles, `scene/matrix.ts` the pager's dot-matrix display.
- `scene/route.ts` lays the line from section edges and gutters, as pure geometry.
  Moving or adding a section means adding its corner in `corners`.
- `WALL` is how far the page's surface lies behind its content.
- `<Stage name="…">` in `sections/parts.tsx` marks a recording for a frame,
  mounted by a matching `<Display>` in `scene/stage.tsx`.
- The hero display shows the same `<video>` as the DOM stage. Once the device is
  face-on the DOM version takes over, so the text is sharp and controls work.
- The pointer opens perforations in the hero shell. `trail.ts` records the stroke.
- Rendering is on demand. Scrolling and pointer movement request frames; displays
  tick only while they are on screen, and nothing renders in a hidden tab. Slow
  devices drop to a pixel ratio of 1, then lose the canvas.
- Narrow screens use lighter geometry, no shadow map and a lower pixel ratio.

The header (`site-header.tsx`) uses the same parts. It arrives once per visit, a part at a
time. One hover tray and one selected-state underline glide between links on `mechanism`, and the
current underline follows the section in view. Labels roll to a copy of themselves, the Open Veil
arrow leaves and re-enters along its diagonal, and the wordmark folds into the mark once the page
is scrolled. Below 900px the menu is a sheet that wipes open and then its rows rise in turn, with
Features as an inline disclosure. Everything is solid and flat; under reduced motion the tray,
underline and sheet still change state but nothing travels.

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
- Cross-Space: the other owner connects from a link, and neither Space gains
  members.

## Verification targets

- 320, 390, 768, 1024, 1440 and 2560 CSS pixels, light and dark, no page overflow
- Theme toggle swaps clips without losing scroll position
- Reduced motion
- Both languages across `/`, `/contact`, `/terms-of-service`, `/privacy-policy`,
  pricing, and the not-found route. Test language switching with a section link.
- `pnpm lint`, `pnpm build`, and `node --test src/content/*.test.mjs src/components/landing/*.test.mjs src/components/landing/scene/*.test.mjs src/lib/*.test.mjs`
