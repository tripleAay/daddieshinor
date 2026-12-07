
import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return (
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function makeSubscriberDocId(email: string) {
  return encodeURIComponent(
    email.trim().toLowerCase()
  );
}

export async function POST(req: NextRequest) {
  try {
    // Parse request safely
    const body = await req.json().catch(() => null);

    if (!body || typeof body.email !== "string") {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const email = body.email.trim().toLowerCase();

    const name =
      typeof body.name === "string"
        ? body.name.trim().slice(0, 100)
        : "";

    const source =
      typeof body.source === "string"
        ? body.source.trim().slice(0, 100) ||
          "daddieshinor_modal"
        : "daddieshinor_modal";

    // Validate email
    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Connect to Firebase
    const adminDb = getAdminDb();

    const docId = makeSubscriberDocId(email);

    const subscriberRef = adminDb
      .collection("subscribers")
      .doc(docId);

    // Prevent simultaneous duplicate registrations
    const duplicate = await adminDb.runTransaction(
      async (transaction) => {
        const existingDoc = await transaction.get(
          subscriberRef
        );

        if (existingDoc.exists) {
          return true;
        }

        transaction.create(subscriberRef, {
          email,
          name,
          source,
          status: "pending",
          consent: true,
          verified: false,
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        });

        return false;
      }
    );

    return NextResponse.json(
      {
        ok: true,
        duplicate,
        message: duplicate
          ? "You are already part of our readership."
          : "Thank you for becoming part of our readership.",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Subscription API error:", error);

    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to subscribe. Please try again.",
      },
      { status: 500 }
    );
  }
}