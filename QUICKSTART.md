# Quickstart

## 1) Install and Run

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 2) Validate Setup

```bash
npm run lint
```

Health endpoint:

```bash
curl http://localhost:3000/api/health
```

Expected response:

```json
{"status":"ok","timestamp":"..."}
```

## 3) Key Folders

- `src/domains/user/` - reference domain pattern
- `src/domains/payment/` - replicated domain pattern
- `src/shared/kernel/` - cross-domain primitives
- `SKILL.md` - AI behavior contract for DDD structure

## 4) Fast AI Prompt

Use this exact prompt when adding features:

```text
Follow src/domains/user/ exactly.
Create or update only src/domains/<target-domain>/ and src/shared/kernel/ if needed.
Keep business rules inside domain entities/value objects.
```

## 5) Next Action

Add one new use case in `payment`, such as `ConfirmPaymentUseCase`, by mirroring the existing `RequestPaymentRefundUseCase` pattern.
