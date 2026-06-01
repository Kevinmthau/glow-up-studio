# Glow Up Studio Game Design Spec

## One-Paragraph Pitch

Glow Up Studio is a Board-native magical makeover toy where kids use the real Mushka Brush, Blow dryer, and Wand pieces to style a girl character directly on the tabletop. The brush softly blends makeup onto cheeks, eyelids, lips, and face-paint areas; the dryer pushes and shapes animated hair; and the wand adds dramatic sparkles, accessories, transformations, and a final reveal. The play is expressive rather than competitive: every look is accepted, messy choices become funny or fashionable, and the delight comes from tactile transformation.

## Target Audience

Primary audience: kids ages 4 to 10 who enjoy pretend play, dress-up, drawing, character care, and magical toys. Younger players should understand the game by watching the pieces touch the character; older players should find enough palettes, themes, and styling combinations to keep experimenting. Secondary audience: parents, siblings, and caregivers who can help choose themes, celebrate reveals, and take turns with the physical tools.

## Core Gameplay Loop

1. The girl appears in the center of the Board with fresh face, soft messy hair, and a prompt bubble.
2. The player chooses Free Play Salon or Makeover Challenge, then picks a theme such as Princess party, Pop star concert, Unicorn makeover, School picture day, Mermaid ball, Superhero glam, or Silly monster salon.
3. The player styles directly on the character with the three Mushka pieces.
4. The character reacts with smiles, giggles, surprise, and silly faces as the look changes.
5. The player can undo, reset, or use Magic Clean Up at any time.
6. The player taps or waves the wand for Magic Reveal: the character poses, dances, sparkles, and the game shows a before-and-after snapshot.
7. The player starts another theme, keeps adding details, or cleans up for a new look.

## Physical Piece Interactions

Brush:
The brush behaves like a soft cosmetic brush, not a hard paint marker. Passing over cheeks adds blended blush, eyelids add eyeshadow, lips add lipstick, and the broader face area can add glitter, stickers, freckles, and face-paint strokes. Marks are forgiving, semi-transparent, and clipped to the face so a child can sweep naturally.

Blow dryer:
The dryer influences the hair when held or moved near the head. Horizontal sweeps straighten, upward movement adds lift and volume, rotation or energetic waving increases curl, and stationary holding adds drying/shine. The hair should visibly react while the piece is nearby through wind streaks, lock movement, and character surprise.

Wand:
The wand is a magic styling finisher. Tapping or waving near the head adds sparkles, accessories, hair tint, tiaras, bows, clips, masks, shells, horns, pearls, and theme-specific details. Tapping the reveal hotspot or choosing Magic Reveal starts the final reveal sequence.

## Game Modes

Free Play Salon:
Open-ended styling with no score and no failure. The player can change themes, colors, brush style, hair shape, accessories, and cleanup as often as they want.

Makeover Challenge:
The game gives a friendly requested vibe such as "Make her ready for a rainbow concert" or "Give her a winter princess style." The game does not grade harshly; the reveal celebrates the result and nudges toward the theme through palette, accessory, and prompt choices.

Magic Reveal:
The wand triggers a reveal sequence with sparkles, confetti, dancing, and a before-and-after view. This is the toy payoff, not a win screen.

## Progression And Unlocks

Prototype progression is session-local: all themes and brush styles are available immediately. Full game progression should unlock new cosmetics through play milestones:

- Theme packs: royal, stage, ocean, classroom, hero, spooky, holiday.
- Brush materials: shimmer powder, stamp blush, rainbow face paint, freckles, gem stickers.
- Hair reactions: curls, braids, puffs, sleek shine, floating magic hair, color streaks.
- Wand surprises: animated tiaras, pet clips, earrings, capes, halos, silly hats.
- Reveal poses: twirl, wave, runway pose, superhero stance, monster roar, mermaid splash.

Unlocks should be deterministic and generous: finish a reveal, try all three tools, play a challenge, or help clean up.

## Art Direction

The visual style is warm, polished, soft, and toy-like. The character should feel expressive and friendly, with readable facial zones and large hair shapes designed for tabletop interaction. Makeup uses transparent layered color rather than opaque paint. Hair is drawn as flexible locks that can visibly lift, wave, curl, and settle. Themes should vary color families so the game does not become one-note: princess gold/pink, concert teal/red/yellow, unicorn pastels, school natural colors, mermaid sea tones, superhero primary colors, and silly monster greens/purples/oranges.

## Sound Direction

Sound should make the physical pieces feel real and magical:

- Brush: soft powdery swishes and tiny shimmer taps.
- Dryer: low warm airflow with short whooshes when moved.
- Wand: bright arpeggios, twinkles, and satisfying magic pops.
- Hair: subtle flutter and lift sounds layered into the dryer.
- Reveal: musical flourish, confetti shimmer, and character giggle.
- Cleanup: reverse sparkle sweep that feels like a magical eraser.

Voice/text prompts should use short kid-readable lines: "Make a party look," "Magic touch," "All clean," and "Ta-da."

## Character Reactions

The character reacts continuously so the player feels seen:

- Brush on cheeks: smiles and soft giggles.
- Brush near lips: silly face or playful grin.
- Dryer near hair: surprised eyes, lifted hair, wind motion.
- Wand near head: excitement, sparkle eyes, big smile.
- Messy or unusual combinations: funny face, never punishment.
- Reveal: pose, dance bob, confetti, and celebratory expression.

The emotional direction is affirming. There are no negative reactions for "wrong" looks.

## Example Makeover Challenges

- Make her ready for a rainbow concert.
- Give her a winter princess style.
- Create a magical unicorn makeover.
- Make a neat school picture day look.
- Give her a mermaid ball glow.
- Make her superhero glam.
- Create a silly monster salon style.
- Give her sparkly cheeks and big bouncy hair.
- Make a look with blue eyeshadow and a bow.
- Make a funny face-paint party look.
- Use the dryer to make the biggest hair you can.
- Add magic accessories with the wand.

## First Playable Prototype Scope

Implemented prototype scope:

- Generated Board Web SDK game at `games/glow-up-studio`.
- Android identity: `com.harrishill.glowupstudio`.
- Android glyph detector model switched to `mushka_v1.3.1.tflite`.
- Canvas character with fresh face, hair, body, facial expressions, and theme backgrounds.
- Free Play and Challenge mode selection.
- Seven themes from the requested list.
- Brush painting over face zones with soft makeup, glitter, stickers, and face paint.
- Dryer-driven hair state for volume, lift, curl, straightening, wave, shine, and wind particles.
- Wand-driven accessories, hair tint, sparkles, and Magic Reveal.
- Undo, reset, and Magic Clean Up.
- Before-and-after snapshot display.
- Simple WebAudio sound effects.
- Browser preview simulation for Brush, Blow dryer, and Wand without faking `Board.isOnDevice`.
- Board glyph binding UI for Brush/Dryer/Wand, with defaults Brush 1, Dryer 2, Wand 3.

Not in prototype:

- Persistent saved gallery.
- Multi-character selection.
- Full voice acting.
- Production-grade hair physics solver.
- Final Mushka glyph ID certification beyond configurable binding.

## Technical Implementation Notes For Board Piece Detection

The prototype uses `@harrishill/board-sdk` and follows the Board input model:

- All Board APIs are guarded by `Board.isOnDevice`.
- `Board.input.subscribe` is treated as a live frame stream.
- Physical pieces are filtered with `BoardContactType.Glyph`.
- Live pieces are tracked by `contactId`, not `glyphId`.
- `glyphId` is treated only as the piece class/type and can be rebound in the UI.
- `Ended` and `Canceled` phases remove live contacts and clear per-contact stroke/wand/dryer state.
- Board contact coordinates are converted from viewport coordinates into canvas-local play coordinates.
- Browser preview uses app-level simulated contacts from pointer input; it does not create fake bridge globals.
- The Android wrapper uses the Mushka model file so Brush/Nozzle/Wand pieces can be detected on hardware.

Default glyph assumptions are:

- Brush: glyph 1
- Blow dryer/Nozzle: glyph 2
- Wand: glyph 3

If hardware reports different IDs, the player or tester can press Bind next to a tool and place the corresponding physical piece on the Board.

## Edge Cases

Overlapping pieces:
Each physical contact is tracked independently. Brush only affects face zones, dryer only affects hair influence zones, and wand only casts near the head or reveal hotspot. If two pieces overlap visually, their effects can both apply, but zone gating prevents most accidental cross-effects.

Duplicate glyph mappings:
Binding a glyph to one tool moves any other tool off that glyph to the next available fallback ID. This keeps one glyph from controlling multiple tools.

Missed detections:
Because Board input is a frame stream, a piece that remains detected keeps acting smoothly. If a detection drops, the last live contact is removed on `Ended`/`Canceled`, brush strokes stop, dryer wind decays, and hair settles gradually rather than snapping.

Accidental touches:
Finger contacts are ignored for tool effects. In browser preview, pointer input is only used as simulation because the Board bridge is absent. Brush marks are rate-limited by distance/time so jitter does not create harsh blobs.

Off-canvas contacts:
Contacts outside the canvas are ignored for styling effects, which prevents pieces over the side control panel from changing the character.

Accidental reset:
Reset pushes the current look onto the undo stack, so the player can undo a reset during the session. Magic Clean Up also pushes undo history.

Messy looks:
There is no failure state. Dense makeup, unusual colors, or mismatched accessories still produce smiles, sparkle reactions, and reveal celebration.

Save/reveal behavior:
The prototype shows before-and-after snapshots in the UI. A production gallery should save snapshots through Board save APIs with a small JSON payload plus cover image metadata.
