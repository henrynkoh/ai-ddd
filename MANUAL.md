# Manual

## Purpose

This project is a DDD-first Next.js starter optimized for AI-assisted backend development. It keeps domain logic explicit and localized so AI tools can safely pattern-match and extend features.

## Architecture Rules

- Each business concept gets its own folder in `src/domains/`.
- Keep domain invariants in `domain/entities` and `domain/value-objects`.
- Keep orchestration in `application/services` and `application/use-cases`.
- Keep persistence and adapters in `infrastructure/repositories` and `infrastructure/persistence`.
- Never place business rules in route handlers or shared utilities.

## Operating Guide

### Local Development

```bash
npm install
npm run dev
```

### Quality Checks

```bash
npm run lint
npm run build
```

### Production Start

```bash
npm run start
```

## Folder Ownership

- `src/app/`: UI, route groups, and HTTP boundaries
- `src/domains/`: core business behavior
- `src/shared/kernel/`: base abstractions (`Entity`, `ValueObject`, `Guard`, etc.)
- `src/shared/lib/`: non-domain shared helpers
- `SKILL.md`: AI instructions and constraints

## Change Policy

When adding a new feature:
1. Identify target domain by business term.
2. Implement or update domain rule first.
3. Add/adjust use case in application layer.
4. Update repository interface/implementation only if required.
5. Expose only safe APIs through `index.ts`.

## Troubleshooting

- **Problem:** AI edits unrelated files.  
  **Fix:** Restrict prompt scope to one domain folder.

- **Problem:** Duplicate logic appears in services.  
  **Fix:** Move invariants and behavior to entities/value objects.

- **Problem:** Naming mismatch with business terms.  
  **Fix:** Rename to ubiquitous language used by product/stakeholders.

## Maintenance Checklist

- Keep domain folder structure consistent across all domains.
- Keep `SKILL.md` aligned with actual project conventions.
- Ensure every new domain has:
  - at least one entity
  - at least one value object (if applicable)
  - repository contract + implementation
  - use case and/or application service
  - `index.ts` barrel exports
