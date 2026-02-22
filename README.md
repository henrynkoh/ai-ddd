# DDD AI Next Starter

AI-friendly Next.js starter designed to enforce Domain-Driven Design (DDD) so coding assistants can produce consistent backend code with lower hallucination risk.

## What This Project Implements

- Domain-first architecture under `src/domains/`
- Clear separation of `domain/`, `application/`, and `infrastructure/`
- Shared kernel primitives under `src/shared/kernel/`
- Next.js App Router with route groups and route handlers
- A dedicated `SKILL.md` that teaches AI agents how to continue the same DDD pattern

## Project Structure

```text
src/
  app/
    (marketing)/
    (app)/
    api/
  domains/
    user/
    payment/
    order/
  shared/
    kernel/
    lib/
  lib/
  types/
SKILL.md
```

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - start local dev server
- `npm run lint` - run ESLint
- `npm run build` - production build
- `npm run start` - run production server

## Documentation Pack

- `QUICKSTART.md` - fastest path to run and use the project
- `MANUAL.md` - operational manual and maintenance guide
- `TUTORIAL.md` - hands-on walkthrough for adding a new domain
- `MARKETING.md` - social/blog/newsletter/email ad copy templates

## AI Workflow Tip

For highest-quality outputs, prompt your coding assistant like this:

```text
Only inspect src/domains/payment/ and src/shared/kernel/.
Follow the same structure and naming used in src/domains/user/.
Do not modify unrelated domains.
```
