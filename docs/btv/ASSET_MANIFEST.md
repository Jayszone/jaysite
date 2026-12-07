# Beyond the View: image asset manifest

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
