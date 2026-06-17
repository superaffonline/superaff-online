import { NextResponse } from "next/server";

type LeadPayload = {
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  website?: string;
  currentPlatform?: string;
  affiliateVolume?: string;
  mainChallenge?: string;
};

function sanitize(value?: string) {
  return value?.trim() || "";
}

export async function POST(request: Request) {
  try {
    const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

    if (!appsScriptUrl) {
      return NextResponse.json(
        { error: "Missing GOOGLE_APPS_SCRIPT_URL environment variable." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as LeadPayload;

    const payload = {
      fullName: sanitize(body.fullName),
      companyName: sanitize(body.companyName),
      businessEmail: sanitize(body.businessEmail),
      website: sanitize(body.website),
      currentPlatform: sanitize(body.currentPlatform),
      affiliateVolume: sanitize(body.affiliateVolume),
      mainChallenge: sanitize(body.mainChallenge),
    };

    if (!payload.fullName || !payload.companyName || !payload.businessEmail) {
      return NextResponse.json(
        { error: "Full name, company name and business email are required." },
        { status: 400 }
      );
    }

    const response = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();

    if (!response.ok) {
      console.error("Apps Script request failed", text);
      return NextResponse.json(
        { error: "Unable to submit lead." },
        { status: 500 }
      );
    }

    let result: unknown;
    try {
      result = JSON.parse(text);
    } catch {
      result = { ok: true };
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Lead submission failed", error);
    return NextResponse.json(
      { error: "Unable to submit lead." },
      { status: 500 }
    );
  }
}