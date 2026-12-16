![SiteAlly — editorial cover](docs/portfolio/cover.svg)

# SiteAlly

**Digital experiences, built with intention.**

## Product overview
SiteAlly was conceived as a digital agency portfolio for presenting web design and development services through an editorial, motion-led experience. The emphasis is on communicating the value of the work before asking a visitor to make contact.

## Experience design
| Area | Intended behaviour |
|---|---|
| Home | Clear positioning, restrained hero motion and a direct route to selected work |
| Services | Explain business websites, animated experiences and ongoing support |
| Portfolio | Present projects with visual context and meaningful descriptions |
| Contact | Provide a straightforward enquiry workflow |

## Proposed technical architecture
Next.js App Router and TypeScript provide the application foundation. GSAP and ScrollTrigger coordinate scroll-linked animation; Lenis handles smooth scrolling. A shared layout should keep navigation and spacing consistent across routes. Motion must remain optional through reduced-motion preferences.

## Engineering priorities
- Keep the desktop hero within a consistent content grid.
- Synchronize scroll and animation lifecycles; clean up listeners on navigation.
- Prevent layout shifts by reserving image dimensions.
- Verify keyboard navigation, focus visibility and mobile layouts.
- Keep contact validation separate from any future delivery integration.

## Recovery and verification
The original application source is unavailable. This repository documents the recovered design and engineering scope, not a runnable release. Earlier project notes identified hero alignment and route-transition issues; their current resolution cannot be verified here.

## Rebuild acceptance criteria
A reconstructed application should pass TypeScript checks and a production build, display all project assets, support reduced motion, and allow visitors to navigate every page without console errors. These are proposed checks, not completed tests.

---

Project by Chaital Srivastava. Cover is editorial concept artwork, not an application screenshot.
