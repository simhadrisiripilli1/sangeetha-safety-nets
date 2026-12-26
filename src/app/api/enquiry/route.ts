import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  service?: string;
  propertyType?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as EnquiryPayload;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!phone && !email) {
      return NextResponse.json(
        { error: "Please provide a phone number or email address so we can reach you." },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { error: "Please select a safety-net solution." },
        { status: 400 }
      );
    }

    // Generate a transparent reference ID for local testing.
    // Connect this handler to your preferred email/CRM/database provider in production.
    const referenceId = `SSN-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    console.info("[Enquiry received — local demo handler]", {
      referenceId,
      name,
      hasPhone: Boolean(phone),
      hasEmail: Boolean(email),
      city: body.city?.trim() || "Not specified",
      propertyType: body.propertyType?.trim() || "Not specified",
      service,
      messageLength: message.length,
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Your enquiry has been recorded in preview mode. Connect your email/CRM endpoint in src/app/api/enquiry/route.ts before going live.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request format. Please try again." },
      { status: 400 }
    );
  }
}
