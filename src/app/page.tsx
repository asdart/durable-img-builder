"use client";

import { useState, useCallback } from "react";
import ImageResult from "@/components/ImageResult";
import ImageModal from "@/components/ImageModal";
import CustomSelect from "@/components/CustomSelect";
import {
  BUSINESS_TYPES,
  IMAGE_STYLES,
  IMAGE_MOODS,
  PHOTO_CATEGORIES,
  CAMERA_COMPOSITIONS,
  IMAGE_MODELS,
  SUBJECT_TYPES,
  PERSON_COUNTS,
} from "@/lib/business-types";
import type { SubjectType, PersonCount, ImageModel } from "@/lib/business-types";

export interface GeneratedImage {
  imageUrl: string;
  businessType: string;
  revisedPrompt?: string;
  prompt: string;
  // Store generation params so we can regenerate similar
  params: {
    model: string;
    businessTypeId: string;
    categoryId: string;
    compositionId: string;
    styleId: string;
    moodId: string;
    subject: string;
    personCount: string;
    customDetails: string;
    size: string;
    quality: string;
  };
}

export default function Home() {
  const [selectedModel, setSelectedModel] = useState<ImageModel>("gpt-image-1");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState("headshot");
  const [selectedComposition, setSelectedComposition] = useState("auto");
  const [selectedStyle, setSelectedStyle] = useState("photorealistic");
  const [selectedMood, setSelectedMood] = useState("professional");
  const [selectedSize, setSelectedSize] = useState("1024x1024");
  const [selectedQuality, setSelectedQuality] = useState("high");
  const [selectedSubject, setSelectedSubject] = useState<SubjectType>("male");
  const [selectedPersonCount, setSelectedPersonCount] = useState<PersonCount>("1");
  const [customDetails, setCustomDetails] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const handleGenerate = async () => {
    if (!selectedType) {
      setError("Please select a business type first.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    const params = {
      model: selectedModel,
      businessTypeId: selectedType,
      categoryId: selectedCategory,
      compositionId: selectedComposition,
      styleId: selectedStyle,
      moodId: selectedMood,
      subject: selectedSubject,
      personCount: selectedPersonCount,
      customDetails,
      size: selectedSize,
      quality: selectedQuality,
    };

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image.");
      }

      setGeneratedImages((prev) => [{ ...data, params }, ...prev]);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerateSimilar = useCallback(async (image: GeneratedImage) => {
    setSelectedImage(null);
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(image.params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image.");
      }

      setGeneratedImages((prev) => [{ ...data, params: image.params }, ...prev]);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleEditPrompt = useCallback(async (image: GeneratedImage, newPrompt: string) => {
    setSelectedImage(null);
    setIsGenerating(true);
    setError(null);

    const params = {
      ...image.params,
      customDetails: newPrompt,
    };

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image.");
      }

      setGeneratedImages((prev) => [{ ...data, params }, ...prev]);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* ===================== LEFT SIDEBAR ===================== */}
      <aside className="no-scrollbar flex w-60 shrink-0 flex-col border-r border-black/5 bg-white">
        {/* Sidebar Header */}
        <div className="flex items-center gap-3 border-b border-black/5 px-5 py-4">
          <div className="flex size-9 items-center justify-center rounded-xl bg-black/80 text-sm font-bold text-white">
            BI
          </div>
          <div>
            <h1 className="text-sm font-semibold text-black/80">Biz Image Builder</h1>
            <p className="text-[11px] text-black/30">AI Image Generator</p>
          </div>
        </div>

        {/* Scrollable Controls */}
        <div className="no-scrollbar flex-1 overflow-y-auto">
          {/* Model */}
          <div className="px-5 py-2">
            <label className="mb-1.5 block text-xs font-medium text-black/80">Model</label>
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-black/5 p-0.5">
              {IMAGE_MODELS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedModel(m.id)}
                  className={`rounded-[10px] px-2 py-1 text-xs font-medium transition-colors ${
                    selectedModel === m.id
                      ? "bg-white text-black/80 shadow-sm"
                      : "text-black/55 hover:text-black/80"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Business Type */}
          <CustomSelect
            label="Business Type"
            value={selectedType}
            onChange={setSelectedType}
            placeholder="Select a business type..."
            options={BUSINESS_TYPES.map((bt) => ({
              value: bt.id,
              label: bt.name,
            }))}
          />

          {/* Subject */}
          <div className="px-5 py-1.5">
            <label className="mb-1.5 block text-xs font-medium text-black/80">Subject</label>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-0.5">
              {SUBJECT_TYPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSubject(s.id)}
                  className={`rounded-[10px] px-2 py-1 text-xs font-medium transition-colors ${
                    selectedSubject === s.id
                      ? "bg-white text-black/80 shadow-sm"
                      : "text-black/55 hover:text-black/80"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Number of Persons */}
          <div className="px-5 py-1.5">
            <label className="mb-1.5 block text-xs font-medium text-black/80">Number of Persons</label>
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/5 p-0.5">
              {PERSON_COUNTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPersonCount(p.id)}
                  className={`rounded-[10px] px-2 py-1 text-xs font-medium transition-colors ${
                    selectedPersonCount === p.id
                      ? "bg-white text-black/80 shadow-sm"
                      : "text-black/55 hover:text-black/80"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Type */}
          <CustomSelect
            label="Photo Type"
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={PHOTO_CATEGORIES.map((cat) => ({
              value: cat.id,
              label: cat.name,
              description: cat.description,
            }))}
          />

          {/* Camera & Composition */}
          <CustomSelect
            label="Camera & Composition"
            value={selectedComposition}
            onChange={setSelectedComposition}
            options={CAMERA_COMPOSITIONS.map((c) => ({
              value: c.id,
              label: c.name,
              description: c.description,
            }))}
          />

          {/* Style */}
          <CustomSelect
            label="Image Style"
            value={selectedStyle}
            onChange={setSelectedStyle}
            options={IMAGE_STYLES.map((style) => ({
              value: style.id,
              label: style.name,
            }))}
          />

          {/* Mood */}
          <CustomSelect
            label="Mood"
            value={selectedMood}
            onChange={setSelectedMood}
            options={IMAGE_MOODS.map((mood) => ({
              value: mood.id,
              label: mood.name,
            }))}
          />

          {/* Size */}
          <CustomSelect
            label="Image Size"
            value={selectedSize}
            onChange={setSelectedSize}
            options={[
              { value: "1024x1024", label: "Square (1024 x 1024)" },
              { value: "1536x1024", label: "Landscape (1536 x 1024)" },
              { value: "1024x1536", label: "Portrait (1024 x 1536)" },
            ]}
          />

          {/* Quality */}
          <CustomSelect
            label="Quality"
            value={selectedQuality}
            onChange={setSelectedQuality}
            options={[
              { value: "low", label: "Low" },
              { value: "medium", label: "Medium" },
              { value: "high", label: "High" },
            ]}
          />

          {/* Custom Details */}
          <div className="px-5 py-3">
            <label className="mb-1.5 block text-xs font-medium text-black/80">
              Custom Details <span className="text-black/30">(optional)</span>
            </label>
            <textarea
              value={customDetails}
              onChange={(e) => setCustomDetails(e.target.value)}
              placeholder="Add specific details..."
              rows={3}
              className="w-full resize-none rounded-xl bg-white px-3 py-2 text-sm font-medium text-black/55 ring-1 ring-black/10 transition-all placeholder:text-black/30 hover:ring-black/30 focus:ring-black/30 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Generate Button (pinned to bottom) */}
        <div className="border-t border-black/5 p-4">
          {error && (
            <div className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </div>
          )}
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !selectedType}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black/80 px-4 py-3 text-sm font-medium text-white shadow-button-dark transition-all hover:bg-black hover:shadow-button-dark disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
          >
            {isGenerating ? (
              <>
                <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generate Image
              </>
            )}
          </button>
          <p className="mt-2 text-center text-[10px] text-black/30">
            ~10-30 seconds per image
          </p>
        </div>
      </aside>

      {/* ===================== MAIN CANVAS ===================== */}
      <main className="flex-1 overflow-y-auto bg-black/3">
        <div className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-black/80">
              Generated Images
            </h2>
            {generatedImages.length > 0 && (
              <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-black/55">
                {generatedImages.length} image{generatedImages.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          {generatedImages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-black/5">
                <svg className="size-8 text-black/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              <p className="mt-4 text-sm text-black/30">
                No images yet. Generate one to get started.
              </p>
            </div>
          ) : (
            <div className="columns-2 gap-4 md:columns-3 lg:columns-4 xl:columns-5">
              {generatedImages.map((img, index) => (
                <ImageResult
                  key={index}
                  imageUrl={img.imageUrl}
                  businessType={img.businessType}
                  revisedPrompt={img.revisedPrompt}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Image Detail Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onRegenerateSimilar={handleRegenerateSimilar}
          onEditPrompt={handleEditPrompt}
        />
      )}
    </div>
  );
}
