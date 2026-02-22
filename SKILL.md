---
name: ddd-backend-patterns
description: >-
  Enforces DDD folder-per-domain backend architecture for AI-assisted development.
  Use when creating, extending, refactoring, or debugging business domains such as
  user, payment, order, delivery, booking, subscription, or inventory. Trigger on
  terms like DDD, bounded context, ubiquitous language, entity, value object,
  aggregate, repository, domain event, or when paths include /domains/ or /domain/.
---

# DDD Backend Patterns

## Goal
Build and evolve backend code in a way that AI can reliably continue:
- consistent folder-per-domain structure
- ubiquitous language in names
- isolated context per domain
- explicit domain rules and invariants

## Why This Works for AI
- AI is strongest at pattern continuation, not ad-hoc architecture invention.
- Repeating one domain pattern (`user`) across others (`payment`, `order`) improves consistency.
- Narrow context ("only this domain folder") lowers hallucination risk.
- Business terms aligned with code terms reduce ambiguity.

## Mandatory Structure
Use this pattern for every business domain:

```text
src/
  domains/
    <domain>/
      domain/
        entities/
        value-objects/
        aggregates/        # optional
        domain-services/   # optional
        events/            # optional
      application/
        services/
        use-cases/
        dtos/
      infrastructure/
        repositories/
        persistence/       # optional
      index.ts
  shared/
    kernel/
    exceptions/            # optional
```

## Ubiquitous Language Rules
- Use exact business words from product/domain experts.
- No abbreviations unless the business uses them.
- Type/class names in PascalCase; variables/functions in camelCase.
- Folder names should reflect business concepts (`payment`, `delivery-address`).
- File names should mirror domain concepts (`PaymentStatus.ts`, `OrderPlacedEvent.ts`).

## Layer Responsibilities
- `domain/`: entities, value objects, invariants, domain behavior.
- `application/`: use-case orchestration, transactions, DTO mapping.
- `infrastructure/`: persistence implementations, external adapters.
- `shared/`: cross-cutting primitives only; never place business rules here.

## Hard Constraints
- Never place business rules in controllers, route handlers, or persistence classes.
- Never flatten all logic into `services/` at root.
- Never create anemic models (data-only entities with all behavior elsewhere).
- When term meaning is unclear, ask for clarification before coding.

## New Domain Workflow
When asked to create a new domain:
1. Inspect the best existing reference domain (usually `src/domains/user/`).
2. Replicate folder structure 1:1.
3. Reuse naming and file conventions.
4. Create:
   - entity (identity + behavior)
   - value object(s) (immutable, equality by value)
   - repository contract + implementation
   - application service/use-case
   - domain events where relevant
5. Add `index.ts` barrel for safe exports.
6. Keep invariants in domain methods.

## Editing Workflow
When asked to change behavior:
1. Determine target domain from business language.
2. Read only:
   - `src/domains/<domain>/`
   - minimal `src/shared/kernel/` dependencies
3. Apply change in `domain/` first (rule/invariant), then `application/`, then `infrastructure/`.
4. Avoid touching unrelated domains.

## Context Minimization Prompt Pattern
Recommend this phrasing to users:

```text
Only inspect src/domains/payment/ and src/shared/kernel/.
Follow the same pattern as src/domains/user/.
Do not modify other domains.
```

## Next.js Integration Guidance
- Route handlers and server actions call `application` use-cases/services.
- They should not contain domain rules directly.
- Map request/response data at boundary; keep domain types internal.

## Definition of Done (DDD Quality Gate)
- Domain folder exists and matches template.
- Terms are consistent with business language.
- Invariants enforced by entity/value object behavior.
- Use-cases orchestrate domain behavior cleanly.
- Repository contract is clear and testable.
- Changes are domain-local unless explicitly cross-domain.

## Starter Domain Template

```ts
// domain/entities/Payment.ts
export class Payment extends Entity<string> {
  public confirm(): void {
    // enforce invariant
  }
}
```

```ts
// infrastructure/repositories/PaymentRepository.ts
export interface PaymentRepository {
  findById(id: string): Promise<Payment | null>;
  save(payment: Payment): Promise<void>;
}
```

```ts
// application/use-cases/RequestPaymentRefundUseCase.ts
export class RequestPaymentRefundUseCase {
  async execute(input: { paymentId: string; reason: string }) {
    // orchestrate domain behavior
  }
}
```
