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
| Home 4, With the tide | Ideas from TLC's current website in a new form: their brand film (gold compass on the funnel, TLC flag) behind a very large headline and a clear header; the course of the Thames as a thin line that a boat sails, with ten landmarks and their stories; "from enquiry to the event" with photographs set in the sentence; six occasions as a large index beside one picture; three full-screen boats that cover one another; the dusk photograph that fades out of the white page. Signature: pictures change behind an edge shaped like a bend of the river with a river blue line. Never copy the old layout itself (arched headline, white dome, icon medallions, ribbon cards) | Indigo `#30315d`, river blue `#7dade1`, pale blue `#eaf2fb`, white, bronze buttons |
| Home 5, One sentence | One sentence to complete over a film that changes with the occasion; six photo steps; mixed-size photo grid; boats sized by capacity | Purple header, blush, claret, fireworks |
| Home 6, Porthole | The film in a brass porthole, then an evening on board: porthole fleet, brass pier dial, cabin windows | Night, brass, sunset |
| Home 7, Waterline | The classic order of Home 1 seen from the surface of the river. The headline changes colour where the water crosses it; each boat floats in its own block of river; the map is a layered depth chart | Floating white header, morning sky, river blue, night |
| Home 8, The river | The enquiry form stands on the left bank, the headline on the right, and Tower Bridge joins them. One 3D Thames winds down the whole page through a white model of London, seen from above. The Dixie Queen leads the way with the scroll, the fleet lies moored on the river, the piers stand along it, and it opens into the sea that carries the footer. The course is worked out from where the words and photographs stand, so it never runs under them | Porcelain, river blue, brass, night |

- The Home 2 map is drawn from OpenStreetMap (`build/map/`): real streets, building shapes and heights. The line "Map data © OpenStreetMap contributors" must stay on the map.
- TLC photos on Homes 2 to 5 are resized WebP copies in `site/img/photo/` (`build/photos.py`).
- Boats on Homes 6 to 8 are modelled from TLC's own photographs and keep their real relative sizes.
- Footers (`build/footers.py`) all hold the same text and links. Home 2: dusk violet with a peach river line and piers. Homes 3 to 8 keep the classic order (logo, contact, link columns, closing line) in the colours of their own header and closing scene: 3 night, carrying on from Tower Bridge at night, 4 indigo, which the river at dusk above it fades into, 5 purple, carrying on from the fireworks, 6 night with brass dividers, 7 evening river blue that carries on from the closing scene, 8 the sea the river runs into. Home 1 and all other pages keep the normal footer.
- Words are always real page text, never part of a picture.
- Every moving scene stops with the pause button. Reduced motion shows still scenes.
- Scenes lower their resolution by themselves when a computer is slow.
- From TLC's current home page, Homes 2 to 8 all carry (`build/tlc.py`): the ten landmarks with their stories, the "Your event" links with the brochure, and "Find out why it's wonderful on water". Each design styles them in its own way (Homes 2, 3 and 5 to 8 also have the compass). The Great Gatsby event (1 May 2025) is left out because it has passed.
