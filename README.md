## Job Notification App – Design System Foundation

This project defines the **visual and interaction foundation** for the Job Notification App. It is intentionally limited to layout, tokens, and reusable UI patterns. No product features or data workflows are implemented here.

### Philosophy

- **Calm and intentional**: restrained color, typography, and motion.
- **Coherent and confident**: shared tokens for color, spacing, radius, and type.
- **SaaS-grade, not experimental**: no gradients, glassmorphism, or playful effects.

### Stack

- Static HTML (`index.html`)
- Global CSS design tokens and components (`styles.css`)
- Minimal, unobtrusive JavaScript for UX helpers (`app.js`)

You can open `index.html` directly in a browser, or run a simple static server.

### Running locally

With Node.js installed:

```bash
npm install
npm run start
```

This uses `serve` to host the folder and lets you iterate without touching the design system constraints.

### Layout structure

Every page follows the same structure:

1. **Top Bar** – app name, progress indicator, status badge.
2. **Context Header** – serif headline and one-line subtext defining the page purpose.
3. **Primary Workspace (70%)** – cards for tokens and components.
4. **Secondary Panel (30%)** – step overview, copyable prompt, supporting actions.
5. **Proof Footer** – checklist for UI built / logic working / test passed / deployed.

### Design tokens

- **Colors**
  - Background: `#F7F6F3`
  - Text: `#111111`
  - Accent: `#8B0000`
  - Success: muted green
  - Warning: muted amber
- **Typography**
  - Headings: serif (`Georgia`, `Times New Roman`, fallback `serif`)
  - Body: sans-serif (`system-ui`, `Segoe UI`, fallback `sans-serif`)
  - Body size: 16px, line-height between 1.6 and 1.8
- **Spacing scale**
  - `8px`, `16px`, `24px`, `40px`, `64px` only, exposed as CSS variables.
- **Radius**
  - Single shared radius (`8px`) for cards, buttons, inputs, and banners.

### Core components

- **Buttons**
  - Primary: solid deep red, white text.
  - Secondary: outlined, quiet hover.
  - Subtle: text-like button with minimal chrome.
- **Inputs**
  - Clear label, hint, and error messaging.
  - Quiet focus ring; no heavy shadows.
- **Cards**
  - Subtle border, no drop shadows, consistent padding from the spacing scale.
- **States**
  - Error, success, and empty state banners explain what happened and what to do next.

### Interaction rules

- Transition duration: **150–200ms**, always `ease-in-out`.
- No bounce, parallax, or decorative animation.
- Copy-to-clipboard, status badge progression, and checklist toggling are implemented as quiet, utilitarian enhancements.

This foundation is intended to stay stable while product teams layer real flows and data on top. Any new screens should reuse the same tokens, layout structure, and component patterns before introducing additional variants.

