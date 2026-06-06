import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";

/**
 * Clerk webhooks (e.g. waitlistEntry.created / waitlistEntry.updated).
 * Set CLERK_WEBHOOK_SIGNING_SECRET from Dashboard → Webhooks → your endpoint.
 */
export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req);

    if (
      evt.type === "waitlistEntry.created" ||
      evt.type === "waitlistEntry.updated"
    ) {
      // Hook: persist evt.data to your database, send notifications, etc.
    }

    return new Response(null, { status: 200 });
  } catch {
    return new Response("Webhook verification failed", { status: 400 });
  }
}
