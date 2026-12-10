import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { contactInfo } from "@/lib/contact";

export async function saveContactMessage(input: {
  firstName: string;
  lastName: string;
  email: string;
  subject?: string;
  message: string;
}): Promise<{ id: number }> {
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  const email = input.email.trim().toLowerCase();
  const subject = input.subject?.trim() || null;
  const message = input.message.trim();

  const [row] = await db
    .insert(contactMessages)
    .values({
      firstName,
      lastName,
      email,
      subject,
      message,
      status: "new",
    })
    .returning({ id: contactMessages.id });

  // Best-effort notify via Resend when configured — never block the save.
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo =
    process.env.CONTACT_NOTIFY_EMAIL?.trim() || contactInfo.email;

  if (apiKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL?.trim() ||
            "Semzi Studio <onboarding@resend.dev>",
          to: [notifyTo],
          reply_to: email,
          subject: subject
            ? `[Semzi contact] ${subject}`
            : `[Semzi contact] Message from ${firstName} ${lastName}`,
          text: [
            `From: ${firstName} ${lastName} <${email}>`,
            subject ? `Subject: ${subject}` : null,
            "",
            message,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
    } catch (err) {
      console.error("Contact notify email failed:", err);
    }
  }

  return { id: row.id };
}
