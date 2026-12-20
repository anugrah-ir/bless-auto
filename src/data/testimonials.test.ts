import { describe, it, expect } from "vitest";
import { testimonials } from "./testimonials";

describe("testimonials data", () => {
  it("provides 3 to 6 customer reviews with valid ratings", () => {
    expect(testimonials.length).toBeGreaterThanOrEqual(3);
    expect(testimonials.length).toBeLessThanOrEqual(6);
    for (const review of testimonials) {
      expect(review.id.length).toBeGreaterThan(0);
      expect(review.name.length).toBeGreaterThan(2);
      expect(review.carModel.length).toBeGreaterThan(3);
      expect(review.quote.length).toBeGreaterThan(20);
      expect(review.rating).toBeGreaterThanOrEqual(1);
      expect(review.rating).toBeLessThanOrEqual(5);
    }
  });
});
