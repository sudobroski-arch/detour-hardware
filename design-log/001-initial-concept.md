# Design Log 001: Detour Hardware Store Initial Concept

## Background
The user requires an intuitive e-commerce platform for a construction hardware store under the "Detour" brand. The platform targets both DIY enthusiasts (millennials/Gen Z) and professional contractors. It should mirror the "innovative approach" of the Micro-Retirement Simulator (CareerCompass).

## Problem
Traditional hardware stores lack a digital experience that resonates with the modern, strategic "Detour" ethos. The platform needs to bridge the gap between "utilitarian tools" and "career-enhancing DIY side quests".

## Questions and Answers
- **Q:** What defines the "Industrial-Premium" aesthetic for this project?
  - **A:** A dark-mode first interface with high-contrast accents (Industrial Gold), glassmorphism for UI elements, and a clean, grid-based layout that mimics blueprints or industrial shelving.
- **Q:** How will "Side Quests" be implemented?
  - **A:** Products will be categorized not just by type (Tools, Materials) but also by "Quest" (e.g., "The Backyard Deck Upgrade", "The Smart Home Overhaul").
- **Q:** Which e-commerce framework should be simulated?
  - **A:** While the user mentioned Shopify/WooCommerce, we will build a custom, high-performance Vite-based prototype that demonstrates the "scalable" nature through clean architecture and modular components.

## Design
### Color Palette
- **Background:** `#0A0A0A` (Deep Black)
- **Primary:** `#FFB800` (Safety Gold)
- **Secondary:** `#1F1F1F` (Iron Grey)
- **Accent:** `#00E5FF` (Laser Blue - for "Detour" innovation highlights)
- **Text:** `#F5F5F5` (Off-white) / `#A0A0A0` (Muted Grey)

### Typography
- **Headings:** `Inter` (Bold/Black), uppercase for industrial feel.
- **Body:** `Inter` (Regular).

### Key Features
1. **Side Quest Catalog:** Grouping items into project-based bundles.
2. **Real-time Inventory:** Synchronized stock levels (simulated).
3. **Pro-Portal:** Bulk pricing and financing options.
4. **Search:** Algolia-style instant search.

## Implementation Plan
### Phase 1: Foundation
- [ ] Initialize Vite + React + TypeScript project.
- [ ] Setup `index.css` with CSS variables for the design system.
- [ ] Create basic Layout components (Navbar, Main, Footer).

### Phase 2: Catalog & Storefront
- [ ] Implement Product Card component with high-res image support.
- [ ] Build the "Side Quest" filter system.
- [ ] Create the Product Detail view.

### Phase 3: Functionality
- [ ] Implement Cart logic.
- [ ] Mock Payment/Checkout flow with financing options.
- [ ] Add Loyalty/Quest tracking UI.

## Examples
- **Hero Title:** "EQUIP YOUR SIDE QUESTS"
- **CTA:** "Explore Projects" / "Contractor Login"

## Trade-offs
- **Vanilla CSS vs Tailwind:** Using Vanilla CSS for "maximum flexibility and control" as per project rules, ensuring a unique, pixel-perfect industrial design.
- **Simulated Backend:** We will use local state and mock data to demonstrate functionality without needing complex server setup, ensuring the prototype is immediate and responsive.

## Implementation Results
- [x] Project directory and structure initialized.
- [x] Vite project scaffolded with React and TypeScript.
