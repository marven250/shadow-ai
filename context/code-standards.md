# Code Standards

## General

    - Keep modules small and single-purpose. 
    - Fixed root causes - do not layer workarounds.
    - Do not mix unrelated concerns in one component or route. 
    - Respect the system boundaries defined in architecture-context.md. 

## TypeScript 

    - Strict mode is required throughout the project. 
    - Avoid type any; use explicit interfaces or narrowly scoped types.
    - Validate unknown external input at system boundaries before trusting it. 
    - Use interface for object contracts. 

## Next.js 

    - Default to React Server Components. 
    - Add "use client" only when the component needs browser interactivity, hooks, or real-time state. 
    - Keep route handlers focused on a single responsibility. 
    - Long-running work belongs in background tasks, not in request handlers. 

## Styling 

    - Use CSS Custom Property Tokens defined in globals.css - No raw tailwind color classes like zinc-* or hard-coded hex values. 
    - Reference tokens through their Tailwind utility names: bg-canvas, text-copy-primary, border-surface-border, text-brand, etc.
    - Maintain the border radius scale: rounded-xl for small elements, rounded-2xl for cards, rounded-3xl for modals. 

## API Routes

    - Validate and parse request input before any logic runs. 
    - Enforce auth and project ownership checks before any mutation. 
    - Return consistent, predictable response shapes. 
    - Keep Route handlers thin - Push complexity into shared modules or background tasks. 

## Data and Storage

    - Project metadata and relationships belong in Postgres SQL via Prisma. 
    - Canvas snapshots and generated specs belong in Vercel blob. Prisma stores only the blob URL reference. 
    - Do not store large generated content directly in the database. 
    - Task run records are first-class relational data -  treat ownership and run IDs as verified before any token issuance. 

## File Organization

    - lib/ - Shared infrastructure: Prisma client, auth helpers, utilities 
    - trigger/ - All durable background tasks and AI workflows 
    - components/ - UI composition only; no business logic. 
    - app/api/ - Route handlers for auth, triggering, and persistence. 
    - Name files after the responsibility they contain, not the technology. 