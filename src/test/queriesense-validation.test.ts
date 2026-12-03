import { describe, expect, it } from "vitest";

import { validateQuerySubmission } from "@/features/queriesense/query-validation";

describe("customer query submission validation", () => {
  it("requires a subject", () => {
    expect(validateQuerySubmission("", "My payment is missing.").subject).toBe(
      "Subject is required.",
    );
  });

  it("requires a query description", () => {
    expect(validateQuerySubmission("Payment issue", "   ").description).toBe(
      "A query description is required.",
    );
  });

  it("accepts a subject and description with non-whitespace content", () => {
    expect(validateQuerySubmission("Payment issue", "My payment is missing.")).toEqual({
      subject: "",
      description: "",
    });
  });
});