import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isAdminPage = createRouteMatcher(["/admin(.*)"]);
const isAdminApi = createRouteMatcher(["/api/admin(.*)"]);

function getAdminUserIds(): string[] {
  const raw =
    process.env.ADMIN_USER_IDS?.trim() ||
    process.env.NEXT_PUBLIC_ADMIN_USER_IDS?.trim() ||
    "";
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

function isAdminUserId(userId: string | null | undefined): boolean {
  if (!userId) return false;
  const ids = getAdminUserIds();
  if (ids.length === 0) return false;
  return ids.includes(userId);
}

export default clerkMiddleware(async (auth, req) => {
  if (!isAdminPage(req) && !isAdminApi(req)) return;

  const { userId } = await auth();

  if (!userId) {
    if (isAdminApi(req)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await auth.protect();
    return;
  }

  if (!isAdminUserId(userId)) {
    if (isAdminApi(req)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.redirect(new URL("/", req.url));
  }
});

export const config = {
  runtime: "nodejs",
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
