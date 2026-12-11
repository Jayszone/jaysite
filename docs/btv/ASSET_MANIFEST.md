# Views That Don’t Sell: image asset manifest

The page currently uses seven **licensed stand-in photographs** from Wikimedia Commons (`public/btv-*.jpg`, credited on the notes page). They show places and objects, never people, and are not frames from the original advertisement. No image-generation tool was available, so none of the assets below exist yet. Nothing in the code references them.

When these are produced (or supplied as the author's own screenshots), drop them in `public/` under the filenames below, export WebP or AVIF at 1280×720 plus a 640×360 variant, and update `components/btv/Art.tsx` to read from this list. Label every reconstruction asset "Illustrative reconstruction".

## Visual direction (all film frames)
16:9, natural light, muted warm colour, subtle grain, human-scale, one consistent grade and camera height across the set. No stereotyped depictions of race or illness. No on-screen medical claims.

## A. Original-ad reconstruction (6)
| File | Scene | Content |
|---|---|---|
| `btv-recon-01-family-photograph.webp` | 0:00 | Family arranging for a photograph in a living room |
| `btv-recon-02-child-apart.webp` | 0:40 | One child standing apart from the group |
| `btv-recon-03-years-pass.webp` | 1:15 | Passage of time, estrangement (empty chairs, distance) |
| `btv-recon-04-hospital-waiting.webp` | 2:00 | Hospital waiting area |
| `btv-recon-05-supplement-bottle.webp` | 3:00 | Supplement bottle enters the story |
| `btv-recon-06-reconciliation-offer.webp` | 3:25 | Reconciliation at a table, product messaging |

## B. Product-led alternative (5)
`btv-alt-product-01-name.webp`, `-02-value.webp`, `-03-context.webp`, `-04-info.webp`, `-05-cta.webp`. Product named on screen in the first three seconds. Only substantiated statements.

## C. Lifestyle-led alternative (5)
`btv-alt-lifestyle-01-morning.webp`, `-02-routine.webp`, `-03-product.webp`, `-04-info.webp`, `-05-cta.webp`. Product part of an ordinary routine, never next to a medical event.

## D. Research participants (4)
`btv-participant-category-shopper.webp`, `-curious-newcomer.webp`, `-value-conscious.webp`, `-low-relevance.webp`. Square, 512px, one illustration or portrait style. No sensitive attributes. Currently simple original avatars (`components/btv/Rooms.tsx`).

## E. Viewing contexts (2)
`btv-context-a-sofa-phone.webp`, `btv-context-b-laptop.webp`. Currently original SVG illustrations in `Rooms.tsx`.

## F. Product photography (1+)
`btv-product-bottle.webp`. Needs rights to show the real product and its label. Do not invent label text or benefits.

## Section 02 ("What went wrong"), current state and gaps
Four tiles. Tiles 1 and 2 are **original flat SVG illustrations** (`components/btv/Illus.tsx`): a family of four gathered with a fifth child standing apart, and an adult man embracing an older couple outside a family home. Tiles 3 and 4 are the licensed stand-in photographs (hospital corridor, garlic). The two styles do not match yet. Ideal replacement set, one consistent cinematic look, no on-screen text except the "~3:00" overlay:
- `btv-wrong-01-family-photograph.webp`: white mother, father and two children close together; one Black child standing slightly apart. Exclusion through distance and posture, neutral expressions.
- `btv-wrong-02-reunion-home.webp`: adult Black man reconnecting with his parents at a family home in an African setting. Dignified, warm, no stereotyped props.
- `btv-wrong-03-medical-conversation.webp`: cinematic medical environment or a conversation about healthcare.
- `btv-wrong-04-supplement-bottle.webp`: supplement bottle against a cinematic background, no real label text.
Section 03 viewers (`Rooms.tsx`) are also illustrations. Realistic replacements: `btv-viewer-a-interested.webp`, `btv-viewer-b-curious.webp`.

## Update: images now in use (supplied by the author)
The four "What went wrong" images, the three AdTube direction thumbnails and the three storyboard frames (`public/btv-wrong-*.webp`, `btv-dir-*.webp`, `btv-sb-*.webp`, `btv-product-thumb.webp`) were cropped from the author's screenshots of AI-generated images, so they are about 1000 px wide at best. Provide the original files for sharper versions. The direction thumbnails and storyboard frames contain generated label and body text (for example "LUMIÈRE", "Premium Aged Garlic Formula") that is placeholder only and must not be read as real product claims. Two small interface overlays were removed from the lifestyle and kitchen frames.

## Update: Section 02 layout
Section 02 is now a list of four concerns beside one large image that follows the selection. Tile 1 is the author's family photograph (cropped from a layout mock; the baked-in tag and caption bar were removed). Tiles 2 to 4 are the earlier ChatGPT crops. All are AI-generated and labelled "Representative image". Replace with full-size originals when available.

## Update: AdTube start screen
`public/btv-ex-product.webp`, `btv-ex-lifestyle.webp`, `btv-ex-story.webp` are cropped from the author's ChatGPT mock (about 750 px wide). Two small logo marks were softened out of the lifestyle image. The lifestyle frame still shows a sportswear brand mark on the waistband; replace it with a clean original before wide sharing.

## Update: studio visuals
Understand now uses the four "What went wrong" images for scenes 1, 4, 5 and 6 and a crop of the first image for scene 2 (`btv-scene-apart.webp`). Scene 3 still uses a stand-in road photograph. Create and Improve use the curated direction and storyboard frames (`btv-dir-*.webp`, `btv-sb-*.webp`) as example frames, not generated for the brief. All are AI-generated or stand-ins and are labelled as such in the page.
