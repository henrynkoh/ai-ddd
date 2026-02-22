# Tutorial

This tutorial shows how to add a new `delivery` domain using the existing DDD pattern.

## Step 1: Create Domain Skeleton

Create folders:

```text
src/domains/delivery/
  domain/entities/
  domain/value-objects/
  application/services/
  application/use-cases/
  application/dtos/
  infrastructure/repositories/
  index.ts
```

## Step 2: Add Value Object

Create `src/domains/delivery/domain/value-objects/DeliveryStatus.ts`:

```ts
import { ValueObject } from "@/shared/kernel/ValueObject";

type DeliveryStatusValue = "PENDING" | "SHIPPED" | "DELIVERED";

export class DeliveryStatus extends ValueObject<{ value: DeliveryStatusValue }> {
  private constructor(value: DeliveryStatusValue) {
    super({ value });
  }

  public static pending() { return new DeliveryStatus("PENDING"); }
  public static shipped() { return new DeliveryStatus("SHIPPED"); }
  public static delivered() { return new DeliveryStatus("DELIVERED"); }

  public get value() { return this.props.value; }
}
```

## Step 3: Add Entity

Create `src/domains/delivery/domain/entities/Delivery.ts`:

```ts
import { Entity } from "@/shared/kernel/Entity";
import { DeliveryStatus } from "../value-objects/DeliveryStatus";

export class Delivery extends Entity<string> {
  private constructor(
    id: string,
    public readonly orderId: string,
    public status: DeliveryStatus,
  ) {
    super(id);
  }

  public static create(id: string, orderId: string): Delivery {
    return new Delivery(id, orderId, DeliveryStatus.pending());
  }

  public markShipped(): void {
    if (this.status.value !== "PENDING") throw new Error("Delivery must be pending");
    this.status = DeliveryStatus.shipped();
  }
}
```

## Step 4: Add Repository Contract + In-Memory Adapter

Create `src/domains/delivery/infrastructure/repositories/DeliveryRepository.ts`:

```ts
import { Delivery } from "../../domain/entities/Delivery";

export interface DeliveryRepository {
  findById(id: string): Promise<Delivery | null>;
  save(delivery: Delivery): Promise<void>;
}

export class InMemoryDeliveryRepository implements DeliveryRepository {
  private readonly deliveries = new Map<string, Delivery>();
  async findById(id: string): Promise<Delivery | null> { return this.deliveries.get(id) ?? null; }
  async save(delivery: Delivery): Promise<void> { this.deliveries.set(delivery.id, delivery); }
}
```

## Step 5: Add Use Case

Create `src/domains/delivery/application/use-cases/MarkDeliveryShippedUseCase.ts`:

```ts
import { DeliveryRepository } from "../../infrastructure/repositories/DeliveryRepository";

export class MarkDeliveryShippedUseCase {
  constructor(private readonly deliveryRepository: DeliveryRepository) {}

  public async execute(deliveryId: string): Promise<void> {
    const delivery = await this.deliveryRepository.findById(deliveryId);
    if (!delivery) throw new Error("Delivery not found");
    delivery.markShipped();
    await this.deliveryRepository.save(delivery);
  }
}
```

## Step 6: Barrel Exports

Create `src/domains/delivery/index.ts` and export domain/app/infra components.

## Step 7: Lint and Verify

```bash
npm run lint
npm run dev
```

## Step 8: Prompt Pattern for AI

```text
Follow src/domains/user/ pattern exactly.
Create delivery domain with entity, value object, repository, and shipped use-case.
Only edit src/domains/delivery/ and shared/kernel if strictly necessary.
```
