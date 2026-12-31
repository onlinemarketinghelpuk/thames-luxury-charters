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

## Home page designs 2 to 8
Same text, links and enquiry fields as Home 1. Homes 2 to 5 use only TLC's own films and photographs. Homes 6 to 8 have 3D scenes.

| Design | Idea | Main colours |
|---|---|---|
| Home 2, London from the air | Aerial photo that fades into a film of the boats on the river, afternoon to night, then a flight over a map of the real Thames with a photo standing at every pier; boats in film rows, events along a river bend | White header, sunset peach, dusk violet |
| Home 3, Three boats | Three films side by side with the guest slider; each boat's own rooms; compare table; pier list with one changing photo | White, pale river blue, night |
| Home 4, With the tide | Ideas from TLC's current website in a new form: their brand film (gold compass on the funnel, TLC flag) behind a very large headline and a clear header; the course of the Thames as a thin line sailed by the Elizabethan, cut out of TLC's own photograph (`build/ship.py`), with ten landmarks and their stories; "from enquiry to the event" with photographs set in the sentence and a film cut like a bend of the river; six occasions as a large index beside a picture with a river bank edge; the three boats, cut out of TLC's photographs, come in on the river one at a time before their own large name, each with three rooms to open; the real map of London (the same map as Home 2, in indigo and river blue, `build/map/blue.py`) that moves to the pier under the pointer; the dusk photograph that fades out of the white page. Signature: pictures change behind an edge shaped like a bend of the river with a river blue line. Never copy the old layout itself (arched headline, white dome, icon medallions, ribbon cards) | Indigo `#30315d`, river blue `#7dade1`, pale blue `#eaf2fb`, white, bronze buttons |
| Home 5, One sentence | One sentence to complete over a film that changes with the occasion; six photo steps; mixed-size photo grid; boats sized by capacity; landmarks in a slider, four at a time; the footer closes the page the way the hero opens it, with one sentence whose phone number and email stand in white boxes, then four lines of links | Purple header, blush, claret, fireworks |
| Home 6, Porthole | The film in a brass porthole, then an evening on board: porthole fleet, brass pier dial, cabin windows | Night, brass, sunset |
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
- The Home 2 map is drawn from OpenStreetMap (`build/map/`): real streets, building shapes and heights. The line "Map data © OpenStreetMap contributors" must stay on the map.
- TLC photos on Homes 2 to 5 are resized WebP copies in `site/img/photo/` (`build/photos.py`).
- Boats on Homes 6 to 8 are modelled from TLC's own photographs and keep their real relative sizes.
- Footers (`build/footers.py`) all hold the same text and links. Home 2: dusk violet with a peach river line and piers. Homes 3 to 9 keep the classic order (logo, contact, link columns, closing line) in the colours of their own header and closing scene: 3 night, carrying on from Tower Bridge at night, 4 indigo, which the river at dusk above it fades into, 5 purple, carrying on from the fireworks, 6 night with brass dividers, 7 evening river blue that carries on from the closing scene, 8 the sea the river runs into, 9 the page's own off-white with navy type, a thin line under each heading and a navy closing line. Home 1 and all other pages keep the normal footer.
- Words are always real page text, never part of a picture.
- Every moving scene stops with the pause button. Reduced motion shows still scenes.
- Scenes lower their resolution by themselves when a computer is slow.
- From TLC's current home page, Homes 2 to 8 all carry (`build/tlc.py`): the ten landmarks with their stories, the "Your event" links with the brochure, and "Find out why it's wonderful on water". Each design styles them in its own way (Homes 2, 3 and 5 to 8 also have the compass). The Great Gatsby event (1 May 2025) is left out because it has passed.
