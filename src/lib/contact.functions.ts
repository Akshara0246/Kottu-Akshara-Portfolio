import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabasePublic } = await import("@/integrations/supabase/client.server");
    const { error } = await supabasePublic.from("contact_submissions").insert({
      full_name: data.fullName,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
