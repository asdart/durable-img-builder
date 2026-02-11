import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { BUSINESS_TYPES, IMAGE_STYLES, IMAGE_MOODS, PHOTO_CATEGORIES, CAMERA_COMPOSITIONS, buildPrompt } from "@/lib/business-types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ── Nano Banana Pro helpers ─────────────────────────────────────────
const NANO_API_BASE = "https://nanobananapro.cloud";

async function generateWithNanoBanana(prompt: string, aspectRatio: string) {
  const apiKey = process.env.NANO_BANANA_API_KEY;
  if (!apiKey) {
    throw new Error("Nano Banana API key is not configured. Please add NANO_BANANA_API_KEY to your .env.local file.");
  }

  // 1. Submit generation task
  const submitRes = await fetch(`${NANO_API_BASE}/api/v1/image/nano-banana`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt,
      model: "nano-banana-pro",
      mode: "text-to-image",
      aspectRatio,
      imageSize: "1K",
    }),
  });

  if (!submitRes.ok) {
    const errBody = await submitRes.json().catch(() => ({}));
    throw new Error(errBody.error || `Nano Banana API error (${submitRes.status})`);
  }

  const submitData = await submitRes.json();
  const taskId = submitData?.data?.id;

  if (!taskId) {
    throw new Error("Failed to start Nano Banana image generation.");
  }

  // 2. Poll for results (max ~60 seconds)
  const maxAttempts = 30;
  const pollInterval = 2000; // 2 seconds

  for (let i = 0; i < maxAttempts; i++) {
    await new Promise((resolve) => setTimeout(resolve, pollInterval));

    const resultRes = await fetch(`${NANO_API_BASE}/api/v1/image/nano-banana/result`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ taskId }),
    });

    if (!resultRes.ok) continue;

    const resultData = await resultRes.json();
    const status = resultData?.data?.status;

    if (status === "succeeded") {
      const imageUrl = resultData?.data?.results?.[0]?.url;
      if (!imageUrl) {
        throw new Error("Nano Banana returned no image URL.");
      }
      return imageUrl;
    }

    if (status === "failed") {
      throw new Error(resultData?.data?.failure_reason || "Nano Banana image generation failed.");
    }

    // Still running — continue polling
  }

  throw new Error("Nano Banana image generation timed out. Please try again.");
}

// ── Size → aspect ratio mapping for Nano Banana ─────────────────────
function sizeToAspectRatio(size: string): string {
  switch (size) {
    case "1536x1024": return "16:9";
    case "1024x1536": return "9:16";
    case "1024x1024":
    default: return "1:1";
  }
}

// ── Main handler ────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { businessTypeId, styleId, moodId, categoryId, compositionId, subject, personCount, customDetails, size, quality, model } = body;

    // Validate business type
    const businessType = BUSINESS_TYPES.find((bt) => bt.id === businessTypeId);
    if (!businessType) {
      return NextResponse.json(
        { error: "Invalid business type selected." },
        { status: 400 }
      );
    }

    // Validate style
    const style = IMAGE_STYLES.find((s) => s.id === styleId);
    if (!style) {
      return NextResponse.json(
        { error: "Invalid style selected." },
        { status: 400 }
      );
    }

    // Validate mood
    const mood = IMAGE_MOODS.find((m) => m.id === moodId);
    if (!mood) {
      return NextResponse.json(
        { error: "Invalid mood selected." },
        { status: 400 }
      );
    }

    // Validate photo category
    const category = PHOTO_CATEGORIES.find((c) => c.id === categoryId);
    if (!category) {
      return NextResponse.json(
        { error: "Invalid photo category selected." },
        { status: 400 }
      );
    }

    // Validate subject
    const validSubjects = ["male", "female", "mixed"];
    const selectedSubject = validSubjects.includes(subject) ? subject : "male";

    // Validate person count
    const validPersonCounts = ["1", "2", "3", "4+"];
    const selectedPersonCount = validPersonCounts.includes(personCount) ? personCount : "1";

    // Validate camera composition
    const composition = CAMERA_COMPOSITIONS.find((c) => c.id === compositionId);
    const compositionModifier = composition?.promptModifier || "";

    // Build the prompt (shared across models)
    const prompt = buildPrompt(businessType, style.name, mood.name, category.promptModifier, compositionModifier, selectedSubject, selectedPersonCount, customDetails);

    // ── Nano Banana Pro ──
    if (model === "nano-banana-pro") {
      const aspectRatio = sizeToAspectRatio(size);
      const imageUrl = await generateWithNanoBanana(prompt, aspectRatio);

      return NextResponse.json({
        imageUrl,
        revisedPrompt: prompt,
        prompt,
        businessType: businessType.name,
      });
    }

    // ── GPT Image 1 (default) ──
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured. Please add OPENAI_API_KEY to your .env.local file." },
        { status: 500 }
      );
    }

    // Validate size for gpt-image-1
    const validSizes = ["1024x1024", "1536x1024", "1024x1536", "auto"];
    const imageSize = validSizes.includes(size) ? size : "1024x1024";

    // Validate quality for gpt-image-1
    const validQualities = ["low", "medium", "high", "auto"];
    const imageQuality = validQualities.includes(quality) ? quality : "high";

    // Generate image with gpt-image-1
    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      n: 1,
      size: imageSize as "1024x1024" | "1536x1024" | "1024x1536" | "auto",
      quality: imageQuality as "low" | "medium" | "high" | "auto",
    });

    const b64Json = response.data?.[0]?.b64_json;

    if (!b64Json) {
      return NextResponse.json(
        { error: "Failed to generate image. Please try again." },
        { status: 500 }
      );
    }

    const imageUrl = `data:image/png;base64,${b64Json}`;

    return NextResponse.json({
      imageUrl,
      revisedPrompt: prompt,
      prompt,
      businessType: businessType.name,
    });
  } catch (error: unknown) {
    console.error("Image generation error:", error);

    if (error && typeof error === "object" && "status" in error) {
      const apiError = error as { status: number; message?: string };
      if (apiError.status === 429) {
        return NextResponse.json(
          { error: "Rate limit exceeded. Please wait a moment and try again." },
          { status: 429 }
        );
      }
      if (apiError.status === 400 || apiError.status === 401) {
        return NextResponse.json(
          { error: apiError.message || "Invalid request. Please check your API key and try again." },
          { status: apiError.status }
        );
      }
      return NextResponse.json(
        { error: apiError.message || "API error occurred. Please try again." },
        { status: apiError.status || 500 }
      );
    }

    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
