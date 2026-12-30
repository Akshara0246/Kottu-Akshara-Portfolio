import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opportunity",
  message: "We would like to talk to you.",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it.each(["fullName", "email", "subject", "message"] as const)(
    "requires %s",
    (field) => {
      expect(contactSchema.safeParse({ ...valid, [field]: "   " }).success).toBe(false);
    },
  );

  it("rejects a badly formatted email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "asha@" }).success).toBe(false);
  });
});
