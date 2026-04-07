---
name: vue-frontend
description: Vue 3 Composition API, Tailwind CSS, and anti-slop UI design rules
---

# Frontend Engineering: Anti-AI Standards

**Philosophy**: AI models love verbose, outdated Vue patterns (Options API, prop drilling). We reject these.

## 1. Reactivity (The "Ref" Law)
- **Rule**: Use `ref()` exclusively.
- **Ban**: `reactive()` (It loses reactivity when destructured, causing subtle bugs).
- **Ban**: `this.*` (Options API is strictly forbidden).

## 2. Component Logic (Composition)
- **Rule**: Logic > 20 lines? Extract to a Composable (`useUser.ts`).
- **Rule**: Components are for **Presentation** only. They should just bind data from composables to the template.
- **Ban**: Complex `watch` effects inside components. Move them to business logic files.

## 3. Data Flow (Modern Vue)
- **Rule**: Use `defineModel()` (Vue 3.4+) for two-way binding.
  - *Anti-Pattern*: `props.modelValue` + `emit('update:modelValue')`.
- **Rule**: Use **TanStack Query** for all server state.
  - *Anti-Pattern*: `useEffect` / `onMounted` with `fetch`.

## 4. TypeScript
- **Rule**: Strict types for Props/Emits using Generic Syntax.
  ```ts
  defineProps<{ id: string; user: User }>() // GOOD
  defineProps({ id: String }) // BAD
  ```

## 5. Library Discipline
- **Rule**: Import Discipline. No "kitchen sink" libraries (Lodash/Moment) unless tree-shaken. Prefer native JS/TS methods.
- **Rule**: Styling Discipline. Tailwind utility classes ONLY. No `<style scoped>` blocks with custom CSS unless absolute edge case (e.g. complex animations).
- **Rule**: Icon Discipline. Use `lucide-vue-next`. Do not import multiple icon sets.

---

# Design System: "Digital Handcraft" (Anti-Slop)

**Philosophy**: Avoid the "Generic SaaS" look. Aim for tactile, editorial, and intentional design. If it looks like a Bootstrap template, it is wrong.

## 1. Typography (The "Editorial" Stack)
- **Headlines**: Use a distinct **Serif** (e.g., `Playfair Display`, `Fraunces`) or **Grotesque** (`Cabinet Grotesk`).
  - *Rule*: Never use Inter/Roboto for H1-H3.
  - *Tracking*: Tighten headings (`tracking-tight`).
- **Body**: Clean Sans (`Geist`, `Satoshi`).
- **Data/Utility**: Monospace (`JetBrains Mono`, `Geist Mono`).
- **Hierarchy**: Use size and weight extremes. (e.g., Massive H1 vs tiny uppercase kickers).

## 2. Texture & Depth (Tactile)
- **Noise**: Apply subtle grain/noise overlays to solid backgrounds to kill the "digital sheen".
  - *Code*: `bg-[url('/noise.png')] opacity-5` or CSS `filter: contrast(120%) brightness(90%)`.
- **Borders**: Prefer high-contrast 1px borders over soft shadows.
  - *Light Mode*: `border-neutral-200`
  - *Dark Mode*: `border-white/10`
- **Glass**: Use `backdrop-blur-xl` + `bg-white/5` + `border-white/10` (The "Frosted" look), not generic opacity.

## 3. Layout (Broken Grid)
- **Bento Grids**: Use `grid-cols-12` with varying spans (col-span-4, col-span-8). Avoid "Row of 3 cards".
- **Density**: Embrace "Information Density" (The Terminal aesthetic). Don't use excessive whitespace for data-heavy views.
- **Asymmetry**: Allow elements to overlap or break container bounds slightly for visual interest.

## 4. Motion (Physics)
- **Springs**: Avoid `ease-in-out`. Use "Spring" physics (snappy, bouncy).
  - *CSS*: `transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]` (BackOut).
- **Interactions**:
  - Buttons must `active:scale-95`.
  - Inputs must `focus:ring-2 focus:ring-offset-2`.
  - Lists must stagger-fade in.

## 5. Components
- **Buttons**: No "Pill" shapes unless explicitly branded. Use slightly rounded (`rounded-md` or `rounded-sm`).
- **Colors**: Never use pure black (`#000`). Use `#0a0a0a` or `#111`.

## 6. Intentional Minimalism
- **Reduction**: Remove redundant signals. If a card has a border, it does not need a background color difference. Choose one.
- **Signal-to-Noise**: Every pixel must serve a purpose. Decorative elements must support the "Handcraft" vibe, otherwise delete them.
- **Focus**: One primary action per view. Secondary actions must be visually demoted (ghost/link variants).
