# SiteAlly

![SiteAlly visual identity](docs/portfolio/banner.svg)

**An independent digital agency portfolio concept built around editorial design, purposeful motion and accessible web experiences.**

> Status: recovered project specification. Original application source is unavailable in this repository. The architecture and features described below document the intended experience rather than a verified running release.

## Overview

SiteAlly was conceived as a portfolio and enquiry platform for a digital agency offering business websites, animated experiences and ongoing website management. Its purpose is to communicate the agency's capabilities through the experience of visiting the website itself. Instead of relying exclusively on service descriptions, the portfolio uses visual composition, selected projects and thoughtful interactions to demonstrate how a business can present its identity online.

The design combines a restrained editorial aesthetic with modern frontend engineering. Large typography, carefully aligned content, generous spacing and controlled motion establish a distinctive visual identity. The experience should nevertheless remain straightforward for a prospective customer who simply wants to understand the services, inspect examples and make an enquiry.

A successful agency portfolio must serve both visitors who appreciate expressive design and visitors who prioritize speed and clarity. SiteAlly therefore treats animation as an enhancement to a functional website, not a prerequisite for accessing information.

## Product scope

| Area | Intended experience |
| --- | --- |
| Home | Introduce the agency and guide visitors towards relevant work |
| Services | Explain website development, animation and maintenance offerings |
| Portfolio | Present selected projects with meaningful context |
| Contact | Provide a clear route for prospective client enquiries |
| Shared navigation | Maintain orientation across pages and screen sizes |

The home page should establish a concise value proposition and provide direct access to selected projects. Services should explain what a customer receives rather than relying on technical terminology alone. The portfolio should describe the problem addressed by each project, the design approach and the available demonstration. Contact information should remain easy to find from every major page.

Project entries should distinguish completed work, prototypes and conceptual studies. A portfolio is more credible when it accurately explains the scope of each example rather than presenting every experiment as a deployed client engagement.

## Visual direction

![SiteAlly palette](docs/portfolio/palette.svg)

The original visual direction uses a dark editorial foundation, light typography and restrained cool accents. The design emphasizes alignment and contrast rather than filling every surface with decorative effects. Large headlines should be balanced by smaller explanatory text, allowing visitors to scan information before exploring individual sections.

A consistent spacing system is important because the site includes multiple layouts and animated transitions. Desktop compositions should align to a shared content grid, while mobile layouts should prioritize readable line lengths and clear ordering of information. A responsive design should not merely shrink a desktop composition until its controls become difficult to use.

Images should be selected to communicate the actual character of each project. Where original screenshots are unavailable, concept artwork must be identified as such. This distinction allows visual presentation to remain expressive without misleading prospective customers.

## Proposed technical architecture

![SiteAlly workflow](docs/portfolio/workflow.svg)

| Technology | Intended role |
| --- | --- |
| Next.js App Router | Routing, layouts and application structure |
| TypeScript | Typed components, project records and configuration |
| GSAP | Coordinated animation sequences |
| ScrollTrigger | Scroll-linked animation lifecycle |
| Lenis | Optional smooth scrolling |
| CSS | Responsive layout, typography and visual tokens |

The application should organize common interface elements independently of individual pages. Navigation, footer, buttons and reusable project cards can share consistent styling and interaction behaviour. Page components should consume structured project and service records rather than embedding duplicated information throughout the application.

TypeScript can help maintain clear contracts between content records and components. A project record might contain a stable identifier, title, summary, category, status, image references and optional demonstration link. The interface should handle missing optional fields without creating broken links or empty visual elements.

Server-rendered content and client-side animation should be separated where practical. This keeps essential information available without requiring every component to participate in the animation system. Client-side boundaries should be introduced for interactions that genuinely need browser APIs.

## Motion and navigation

Motion is a central part of the original creative direction, but its implementation requires careful coordination. GSAP timelines can sequence entrances, transitions and scroll-linked effects. ScrollTrigger can associate animation progress with the visitor's position on a page. Lenis can provide smoother scrolling when enabled.

These systems must share a coherent lifecycle. A reconstructed application should avoid competing animation loops, duplicate listeners and stale scroll measurements. Scroll-linked effects need to be refreshed when relevant layout dimensions change, such as after image loading or responsive resizing. Route changes should dispose of page-specific timelines and triggers.

Navigation should remain functional while animations run. Visitors should be able to follow links, use browser history and return to a page without encountering an invisible overlay or an interrupted transition. A reduced-motion mode should preserve the same navigation and content while removing unnecessary movement.

Earlier project notes identified a missing Home-to-Services transition and a desktop hero alignment issue. These observations provide concrete regression cases for future restoration. Their current resolution cannot be independently verified because the original source and build artifacts are unavailable.

## Portfolio content and project presentation

A useful project entry explains what was built, why particular design decisions were made and which parts of the implementation are available for review. Images can communicate visual quality, but supporting descriptions should explain interaction patterns, technical constraints and the intended audience.

The portfolio should accommodate different project types without forcing them into an identical format. A static educational website may require a concise explanation of layout and navigation, while an interactive visualization may benefit from a discussion of rendering and performance. A concept project should explicitly describe its proposed scope and remaining implementation work.

External demonstration links should be checked before publication. If a project is no longer deployed, the portfolio can provide documentation or a clearly labelled visual reference instead of directing visitors to a broken destination.

## Contact and enquiry workflow

The contact experience should ask for enough information to understand a potential project without making the visitor complete an unnecessarily complicated form. A future implementation could collect a name, contact method, project category and brief description of the desired work.

Input validation should provide useful messages and preserve entered information when an error occurs. A successful frontend validation does not establish that an enquiry has been delivered. Any future delivery integration must return a confirmed result before the interface displays a submission success message.

Contact details and form submissions should be handled with appropriate privacy safeguards. Public repositories should not contain private customer information, service credentials or personal enquiry records. The website should explain how submitted information is used if a real collection mechanism is introduced.

## Accessibility and performance

The site should support keyboard navigation, visible focus indicators and meaningful link labels. Heading levels should communicate the structure of each page. Decorative imagery and motion should not interfere with assistive technology or obscure essential information.

Reduced-motion preferences should be respected across route transitions, scroll effects and interactive components. Content should remain visible when animation is disabled. Mobile navigation should provide predictable focus and dismissal behaviour.

Performance is especially important for a portfolio that uses large imagery and animation. A future implementation should reserve image dimensions, select appropriate image sizes and defer nonessential visual effects. Animation should avoid unnecessary layout recalculation and should not continue consuming resources when its associated page is no longer active.

## Verification and restoration

The original project history included work on image loading, route transitions, desktop alignment and smooth scrolling. The current repository preserves the recovered requirements but does not contain a runnable implementation. Consequently, no new production build, accessibility audit or browser test is claimed.

A reconstructed application should be checked against representative desktop and mobile viewport sizes. Navigation should be exercised in both directions between every major route. Project images should load correctly, contact interactions should handle errors and the browser console should be inspected for unexpected failures.

TypeScript checks, linting and a production build should be reproducible. Testing should also include keyboard-only navigation and reduced-motion preferences. Any reported results should identify the actual version tested rather than relying on historical project notes.

## Development roadmap

1. Restore the application structure and shared visual tokens.
2. Reconstruct the home, services, portfolio and contact pages.
3. Establish consistent responsive alignment and navigation.
4. Restore authorized project imagery and verify external links.
5. Integrate motion with appropriate lifecycle cleanup.
6. Validate accessibility, performance and enquiry behaviour.
7. Document installation and deployment after a runnable version exists.

## Limitations and provenance

This repository documents the original SiteAlly design and engineering direction. It does not currently establish a deployed agency platform, functioning contact backend or independently verified production build. The existing visual assets are concept illustrations rather than authenticated application screenshots. No client results or commercial achievements are claimed.

---

Project by Chaital Srivastava.

## Reconstructed reference code

[`reference/projects.ts`](reference/projects.ts) is a newly reconstructed, standalone typescript example illustrating one part of the proposed architecture. It is not recovered original source or a complete application. It has not been independently tested.
