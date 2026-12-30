# TLC template design system

Source of truth for the eight templates. Values live in `site/css/brand.css`, layout in `site/css/site.css`.
Brand values are placeholders taken from the current TLC website until the final brand is approved.

## Colour
| Name | Value | Use |
|---|---|---|
| Night | `#2b1351` | Header, headings, river map |
| Night deep | `#1c0b38` | Top strip, footer, button text |
| Tide | `#7dade1` | The river, capacity bars, link underlines |
| Tide pale | `#eaf2fb` | Alternate sections, side panels |
| Brass | `#c39a6d` | Main buttons only |
| Claret | `#87223c` | Focus ring, "too many guests" notice |

Body text on white 13.2:1, on Tide pale 11.7:1, button text 7.1:1.

## Type
- Headings and large quotes: Libre Caslon Display
- Smaller quotes: Libre Caslon Text
- Everything else: Cabin, 17px body, 1.65 line height, 42rem maximum line length

## Shape and spacing
- Corner radius 6px everywhere (`--r`)
- Content width 90rem (1440px), side margins 1.25rem on phones up to 2.25rem
- Section padding 3.5rem on phones up to 6.5rem on desktop

## Components
| Component | Templates | Purpose |
|---|---|---|
| Enquiry starter | All except Contact (a button on Home's closing section) | Occasion, date and guests, carried into the contact form. One white bar: a purple title panel on Home, three cells split by hairlines with values in the display face, and a brass button. Depth comes from soft shadow only |
| Guest finder | Home, Hub (Fleet) | Shows which boats suit a guest number and style of event |
| River map | Home, Hub (Piers), Service (piers) | The real course of the Thames with 18 linked piers |
| Capacity panel | Boat | Four capacities on one scale |
| Photo mosaic | Service, Boat, Hub, General | Five photos, the rest open full screen |
| Guest reviews | Home and any page with reviews | One lead review, two beside it, the rest on request |
| Call and Enquire bar | Phones, all except Contact | Always within thumb reach |
| Back-to-top arrow | Every page, bottom right | Appears once the banner has scrolled away, hides when the banner is back or when it would cover a form |
| Banner film | 33 pages: every page with a film on the current site, plus banners that had no photo | TLC's own film behind the heading. Pause button always there; no autoplay with reduced motion, data saver or a 2G connection. The photo stays until the film is ready |
| Bridge opening | Home only | Two bridge leaves lift in 3D to show the film. Once per visit, and again on refresh |
| Swaying photo | Every other photo banner | The photo swings gently in 3D, like a boat at its mooring, with a pause button |
| Turning photo | News post | The photo turns into place once, then leans towards the pointer |

## Rules
- Touch targets 44px or larger. Form fields 16px text or larger.
- Real TLC photos only. No stock, no emoji icons. Icons are Lucide, 1.75 stroke.
- One brass button per group. Second actions use the outline button.
- Motion: banners move, the river draws once on load, photos ease on hover. All of it stops with reduced motion. Legal pages stay still.
- Colour never carries meaning alone: the guest finder also says "Holds up to 90 guests".

## Home page designs 2 to 5, 7 and 8
Each has one 3D idea that runs through every section. Same text, links and enquiry fields as Home 1.

| Design | Idea | Main colours |
|---|---|---|
| Home 2, River voyage | One journey through a 3D London, day to night | Sky, sunset, night |
| Home 3, Model fleet | The boats as models at sunset: boats that fit light up, lifting decks, line drawings, walnut river table with brass landmarks, enamel nameplates | White header, sunset over night, walnut, brass |
| Home 4, Pop-up book | Paper that pops up, folds, turns and tears; a toy theatre for the fleet; lined envelopes | Dawn sky, cream paper, claret, night |
| Home 5, Your guests | One small figure for every guest typed; crowds form 620, 235 and 90 | Blush, claret, apricot |
| Home 7, Waterline | The classic order of Home 1 seen from the surface of the river. The headline changes colour where the water crosses it; each boat floats in its own block of river; the map is a layered depth chart | Floating white header, morning sky, river blue, night |
| Home 8, The river | The enquiry form stands on the left bank, the headline on the right, and Tower Bridge joins them. One 3D Thames winds down the whole page through a white model of London, seen from above. The Dixie Queen leads the way with the scroll, the fleet lies moored on the river, the piers stand along it, and it opens into the sea that carries the footer. The course is worked out from where the words and photographs stand, so it never runs under them | Porcelain, river blue, brass, night |

## Home 9, Calm water
Home 1 made calmer, with no 3D. Same links and enquiry fields; the text is the same apart from the landmark stories and the closing line, which come from the main website. Its colours are set on `body.h9` in `homes.css`, so no other page changes.

| Name | Value | Use |
|---|---|---|
| Navy | `#14304f` | Headings, outline buttons, closing line of the footer |
| Navy deep | `#0b1f36` | Top strip, button text |
| Paper | `#f8f5ef` | Page, header and footer background |
| River | `#86abc8` | Waterline, link underlines |
| Pale water | `#dfe7ec` | Background of the boarding map only |
| Brass | `#c39a6d` | Main buttons only |

- First screen: navy headline on the paper, beside a sharp photo of the Elizabethan in its natural colours. The left edge of the photo fades into the paper before the boat begins. No film behind the words, no dark tint. On phones the photo stands below the words.
- The enquiry bar is a flat strip below the first screen. No card, no shadow.
- Boarding map: the landmark river of the main website, as a chart on pale water. Ten landmarks carry a line icon on a white disc and TLC's own words (`build/landmarks.json`). Only these ten are shown, as on the main website. Pointing at one, or reaching it with the keyboard, opens its photo, text and link below; up to 62rem wide the river and the photos are two rows to swipe, and each follows the other. Large photos come from the pier pages or TLC's library, because the main website's landmark photos are only 300px wide.
- Reviews: TLC's Google rating beside the heading, linked to the listing and dated (`GOOGLE` in `build/homes.py`, read by hand on 30 December 2026: 4.8 from 133). Below it four reviews, all in view with nothing to click, each beside one of TLC's photos of that kind of event: two published by TLC (top row) and one short line each from two Google reviews (bottom row), with stars. All four have a round initial avatar. Guests' own Google photos are not copied; `FACE` in `build/homes.py` takes a photo once a guest has agreed. Whole sentences exactly as published; the build stops if a word of TLC's own differs. Stars appear only where Google shows them. Longer Google reviews belong in a live Google feed, not copied into the page. The photos show the kind of event, not that client's own day.
- Button icons: one rule. An action has its own icon in front (envelope for Enquire, phone for Call, lines for Menu, play for the film); a link to another page has an arrow behind that moves a little on hover. Added by `icons9` in `build/homes.py`.
- "Excellence every step of the way": all of the text on the left, the two dining photos beside it at the same height and running to the right edge. Below 62rem the photos sit in a row under the words.
- "What are you planning?": kept short on purpose. Four square photos in one row, title and line below; two by two under 48rem.
- Tower Bridge photo: a slim banner, about a third as tall as it is wide, cropped so the whole Dixie Queen and both raised sides of the bridge stay in view.
- News: the three newest articles only, kept short on purpose: three equal cards in one row with a wide photo, date, reading time and title. Below 48rem they become a list with small photos. Photos over 1 MB on TLC's server get a compressed copy in `build/photos`, copied to `/img` by the build; check the size of each new article's photo.
- Closing scene: the main website's line "Find out why it's wonderful on water", on navy beside a photo of the Elizabethan at dusk that fades in from the left. Kept short on purpose (about 420px on desktop). Below 48rem the photo sits under the words. The photo itself is not tinted.
- Photos stand on the page without boxes. Corner radius 2px.
- Fleet: the guest slider stands beside the heading. The smallest boat that holds the guests opens wide and the other two narrow; pointing at a boat opens that one.

## Notes for all home designs
- Boats are modelled from TLC's own photographs and keep their real relative sizes.
- Footers (`build/footers.py`) all hold the same text and links. Home 2: river line with piers. Homes 3 to 9 keep the classic order (logo, contact, link columns, closing line) in the colours and shapes of their own header: 3 dusk purple with a brass line, 4 cream with a centred logo and claret bar, 5 river blue that carries on from the closing scene, with a contact line and purple bar (dusk purple when 3D is off and the scene is a photo), 6 night with brass dividers, 7 evening river blue that carries on from the closing scene, 8 the sea the river runs into, 9 the page's own off-white with navy type, a thin line under each heading and a navy closing line. Home 1 and all other pages keep the normal footer.
- Words are always real page text, never part of a picture.
- Every moving scene stops with the pause button. Reduced motion shows still scenes.
- Scenes lower their resolution by themselves when a computer is slow.
