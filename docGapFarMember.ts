/**
 * Read-only view over a collection of catalog items.
 *
 * Provides simple lookup and enumeration helpers. Members are intentionally
 * spaced out so that the trailing accessor sits well below this enclosing
 * declaration comment, exercising the far-member documentation behavior.
 */
export class CatalogView {
  private readonly items: ReadonlyArray<{ id: string; label: string; price: number }>;

  constructor(items: ReadonlyArray<{ id: string; label: string; price: number }>) {
    this.items = items;
  }

  get size(): number {
    return this.items.length;
  }

  ids(): string[] {
    return this.items.map((item) => item.id);
  }

  labels(): string[] {
    return this.items.map((item) => item.label);
  }

  has(id: string): boolean {
    return this.items.some((item) => item.id === id);
  }

  find(id: string): { id: string; label: string; price: number } | undefined {
    return this.items.find((item) => item.id === id);
  }

  totalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  priceOf(id: string, currency: string): string | undefined {
    const price = this.find(id)?.price;
    return price === undefined ? undefined : `${price} ${currency}`;
  }
}
