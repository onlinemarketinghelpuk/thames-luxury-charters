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

- Boats are modelled from TLC's own photographs and keep their real relative sizes.
- Footers (`build/footers.py`) all hold the same text and links. Home 2: river line with piers. Homes 3 to 8 keep the classic order (logo, contact, link columns, closing line) in the colours and shapes of their own header: 3 dusk purple with a brass line, 4 cream with a centred logo and claret bar, 5 river blue that carries on from the closing scene, with a contact line and purple bar (dusk purple when 3D is off and the scene is a photo), 6 night with brass dividers, 7 evening river blue that carries on from the closing scene, 8 the sea the river runs into. Home 1 and all other pages keep the normal footer.
- Words are always real page text, never part of a picture.
- Every moving scene stops with the pause button. Reduced motion shows still scenes.
- Scenes lower their resolution by themselves when a computer is slow.
