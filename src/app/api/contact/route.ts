import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { saveContactMessage } from "@/lib/contact-messages";
import {
  validateEmail,
  validateMessage,
  validateName,
} from "@/lib/form-validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const firstName =
      typeof body.firstName === "string"
        ? body.firstName
        : typeof body.name === "string"
          ? String(body.name).split(/\s+/)[0] ?? ""
          : "";
    const lastName =
      typeof body.lastName === "string"
        ? body.lastName
        : typeof body.name === "string"
          ? String(body.name).split(/\s+/).slice(1).join(" ") || firstName
          : "";
    const email = typeof body.email === "string" ? body.email : "";
    const subject = typeof body.subject === "string" ? body.subject : "";
    const message = typeof body.message === "string" ? body.message : "";

    const nameError =
      validateName(firstName, "First name") ??
      validateName(lastName, "Last name");
    const emailError = validateEmail(email);
    const messageError = validateMessage(message);

    if (nameError || emailError || messageError) {
      return NextResponse.json(
        {
          success: false,
          error: nameError || emailError || messageError || "Invalid form",
        },
        { status: 400 }
      );
    }

    const saved = await saveContactMessage({
      firstName,
      lastName,
      email,
      subject,
      message,
    });

    return NextResponse.json({ success: true, id: saved.id });
  } catch (e: unknown) {
    console.error("Contact API error:", e);
    const message = e instanceof Error ? e.message : "Failed to send message";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
