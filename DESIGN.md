# DESIGN.md

Design memory for Motion Learning Client. Fill in before building. Update whenever a token changes. Components must use these tokens, never raw values.

## 1. Product and audience
- **Product:** Motion Learning Client - lightweight client for JEE/NEET test preparation
- **Users and context:** Students preparing for competitive exams, using phone in study sessions, often with one hand, sometimes poor network
- **Primary job of the main screen:** Login with OTP, then browse and take tests (AITS, PYQ, Practice)
- **Domain tone:** Trust and clarity - education app needs reliability, calm focus, clear hierarchy

## 2. Direction
> A **calm trustworthy** interface for **exam aspirants**, remembered for **moss green focus color that feels like study nature**.

- **Chosen direction:** Trust and clarity (from references/directions.md) with Material 3 Expressive
- **Defining decisions:**
  1. Moss green accent throughout - calming, associated with growth/learning
  2. Large tap targets (56dp minimum) for thumb-zone access during study
  3. Skeleton loading + optimistic UI for perceived speed on slow networks
- **Rationale:** Students need focus, not distraction. Moss green is distinctive but calm. Trust direction ensures accessibility and clarity.
- **Anti-goals:** No gamified neon colors, no dense admin tables, no playful bounce animations, no hidden actions

## 3. Color (Material 3 from seed #4A7C1E - Moss Green)
| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #FDFDF8 | #1C1E1A | page background |
| surface | #FFFFFF | #282A25 | panels, cards |
| surface-container | #F5F5F0 | #2E302B | elevated surfaces |
| surface-container-high | #EAEAE5 | #383A35 | higher elevation |
| border | #D0D0CB | #4A4C47 | dividers, inputs |
| outline | #858580 | #A0A09B | input borders |
| text | #1C1E1A | #F0F0EB | primary text |
| text-secondary | #4A4C47 | #C0C0BB | secondary text |
| text-tertiary | #70706B | #90908B | tertiary text |
| primary | #4A7C1E | #8FD93A | primary actions, FAB |
| on-primary | #FFFFFF | #1C1E1A | text on primary |
| primary-container | #D4F5A0 | #364D0D | primary subtle bg |
| on-primary-container | #1A2E00 | #E8F7C0 | text on primary container |
| secondary | #5A7C3E | #B8D99A | secondary actions |
| on-secondary | #FFFFFF | #1C1E1A | text on secondary |
| tertiary | #3E6B7C | #A0D0E8 | accent highlights |
| on-tertiary | #FFFFFF | #1C1E1A | text on tertiary |
| error | #BA1A1A | #FFB4AB | errors |
| on-error | #FFFFFF | #690005 | text on error |
| error-container | #FFDAD6 | #93000A | error subtle bg |
| on-error-container | #93000A | #FFDAD6 | text on error container |
| success | #2E7D32 | #81C784 | success states |
| warning | #F57F17 | #FFB300 | warnings |
| info | #0277BD | #64B5F6 | info states |

Contrast checks done: text 7:1, muted 4.5:1, primary 4.5:1, focus ring 3:1 - all pass

## 4. Typography
- **Display font:** Google Sans (system on Android) - variable, weights 400-700
- **Body font:** Roboto (system on Android) - variable, weights 400-700
- **Mono:** Roboto Mono (for test timers, scores)
- **Scale (sp):** 12, 14, 16, 20, 24, 30, 38, 48 (ratio 1.25)
- **Line-heights:** headings 1.2 / body 1.5 / small 1.4
- **Weights used:** 400, 500, 600, 700
- **Fallback stack:** system-ui, sans-serif

## 5. Spacing and layout
- **Scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96
- **Page gutters:** phone 16 / tablet 24 / desktop 32
- **Max widths:** page 100% / reading text 65ch
- **Breakpoints:** 480 / 768 / 1024 / 1280
- **Density:** regular (comfortable for study sessions)
- **Grid:** 4-column base, 8px gutter

## 6. Shape and depth
- **Radius scale:** sm 8 / md 12 / lg 20 / xl 28 / full 9999
- **Borders:** 1px, color outline
- **Elevation levels:** flat (border only) / raised (shadow + surface-container-high) / overlay (stronger shadow for modals)
- **Focus ring:** 2px solid primary, offset 2px

## 7. Motion
- **Durations:** fast 150ms / base 250ms / slow 350ms
- **Easing:** enter cubic-bezier(0.22, 1, 0.36, 1) / exit cubic-bezier(0.4, 0, 1, 1)
- **Signature moment:** Test card entrance - stagger 50ms, slide up + fade
- **Reduced-motion behavior:** Disable all transforms, keep opacity fades only

## 8. Components
| Component | Variants | States covered |
|---|---|---|
| Button | filled / tonal / outlined / text / fab | default, hover, focus, pressed, disabled, loading |
| Input | text / password / otp / search | default, focus, filled, error, disabled |
| Card | elevated / outlined / filled | default, pressed, loading, empty |
| TestCard | practice / pyq / aits / mock | default, pressed, disabled, loading |
| Chip | filter / status / action | default, selected, disabled |
| Dialog | alert / confirmation / bottom-sheet | open, closing, closed |
| Snackbar | success / error / info / action | visible, dismissing |
| Progress | linear / circular / indeterminate | active, complete |
| TabBar | primary / secondary | active, inactive, pressed |

## 9. Iconography and imagery
- **Icon set:** Material Symbols (variable font) - filled style
- **Sizes:** 16 inline / 20 buttons / 24 nav / 32 empty states / 48 hero
- **Stroke:** 2.5px equivalent (variable font weight 400)
- **Imagery:** None - clean, typography-first approach

## 10. Voice and copy
- **Tone:** Calm, encouraging, precise. "Start Practice" not "Begin Test Journey"
- **Button style:** verb-first, sentence case ("Enter OTP", "View Analysis", "Retry")
- **Terminology:** AITS Test, PYQ (Previous Year Questions), Practice Set, Mock Test, Topic, Subject

## 11. Platform notes
- **Android:** Material 3 Expressive via react-native-paper, edge-to-edge, predictive back gesture
- **React Native:** SafeAreaView, FlatList for virtualized lists, reanimated for motion
- **Fonts:** System fonts (Roboto/Google Sans) for performance and platform feel

## 12. Open questions and decisions log
- (2026-12-11) Chose Trust & Clarity direction with moss green seed #4A7C1E - fits education domain, calm focus
- (2026-12-11) Using react-native-paper v5 for Material 3 components
- (2026-12-11) OTP login flow: phone → OTP → home (tests list)
- (2026-12-11) Test types: AITS, PYQ, Practice, Mock - each with distinct chip color