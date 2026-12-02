import { NextResponse } from "next/server";

const apiUrl = process.env.API_URL?.trim() || "http://127.0.0.1:3001";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "The consultation request could not be read." }, { status: 400 });
  }

  try {
    const response = await fetch(`${apiUrl}/consultation-requests`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const text = await response.text();

    return new NextResponse(text, {
      status: response.status,
      headers: {
        "content-type": response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "The consultation service is unavailable. Please try again shortly." },
      { status: 503 },
    );
  }
}
