"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { GeneratedImage } from "@/app/page";

interface ImageModalProps {
  image: GeneratedImage;
  onClose: () => void;
  onRegenerateSimilar: (image: GeneratedImage) => void;
  onEditPrompt: (image: GeneratedImage, newPrompt: string) => void;
}

export default function ImageModal({
  image,
  onClose,
  onRegenerateSimilar,
  onEditPrompt,
}: ImageModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editPrompt, setEditPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Close animation then actual close
  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => onClose(), 200);
  }, [onClose]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Focus textarea when editing
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  // Click on overlay (not content) to close
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) handleClose();
  };

  // Download
  const handleDownload = async () => {
    setDownloading(true);
    try {
      if (image.imageUrl.startsWith("data:")) {
        const [header, base64Data] = image.imageUrl.split(",");
        const mimeMatch = header.match(/data:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : "image/png";
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mime });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${image.businessType.toLowerCase().replace(/\s+/g, "-")}-image.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } else {
        const response = await fetch(image.imageUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${image.businessType.toLowerCase().replace(/\s+/g, "-")}-image.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch {
      window.open(image.imageUrl, "_blank");
    } finally {
      setDownloading(false);
    }
  };

  // Copy image to clipboard
  const handleCopy = async () => {
    try {
      if (image.imageUrl.startsWith("data:")) {
        const [header, base64Data] = image.imageUrl.split(",");
        const mimeMatch = header.match(/data:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : "image/png";
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mime });
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
      } else {
        const response = await fetch(image.imageUrl);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: copy the prompt text
      await navigator.clipboard.writeText(image.revisedPrompt || image.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Edit with prompt
  const handleStartEdit = () => {
    setEditPrompt(image.revisedPrompt || image.prompt);
    setIsEditing(true);
  };

  const handleSubmitEdit = () => {
    if (editPrompt.trim()) {
      onEditPrompt(image, editPrompt.trim());
    }
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6 ${
        isClosing ? "animate-modal-overlay-out" : "animate-modal-overlay-in"
      }`}
    >
      <div
        className={`relative flex max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl ${
          isClosing ? "animate-modal-out" : "animate-modal-in"
        }`}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-xl bg-black/5 text-black/40 transition-colors hover:bg-black/10 hover:text-black/70"
        >
          <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left: Image */}
        <div className="flex flex-1 items-center justify-center bg-black/3 p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.imageUrl}
            alt={`Generated image for ${image.businessType}`}
            className="max-h-[78vh] w-full rounded-2xl object-contain"
          />
        </div>

        {/* Right: Details panel */}
        <div className="flex w-80 shrink-0 flex-col border-l border-black/5">
          {/* Header */}
          <div className="border-b border-black/5 px-5 py-4">
            <span className="inline-block rounded-lg bg-black/5 px-2.5 py-1 text-xs font-semibold text-black/60">
              {image.businessType}
            </span>
            <h3 className="mt-2 text-sm font-semibold text-black/80">Image Details</h3>
          </div>

          {/* Scrollable content */}
          <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-4">
            {/* Prompt */}
            <div className="mb-4">
              <label className="mb-1 block text-xs font-medium text-black/40">Prompt</label>
              <p className="text-xs leading-relaxed text-black/60">
                {image.revisedPrompt || image.prompt}
              </p>
            </div>

            {/* Generation params */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-medium text-black/40">Parameters</label>
              <div className="space-y-1">
                {[
                  ["Model", image.params.model === "nano-banana-pro" ? "Nano Banana Pro" : "GPT Image 1"],
                  ["Size", image.params.size],
                  ["Quality", image.params.quality],
                  ["Subject", image.params.subject],
                  ["Persons", image.params.personCount || "1"],
                ].map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between text-xs">
                    <span className="text-black/40">{key}</span>
                    <span className="font-medium capitalize text-black/60">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Edit with prompt */}
            {isEditing ? (
              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-medium text-black/40">
                  Edit Prompt
                </label>
                <textarea
                  ref={textareaRef}
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  rows={5}
                  className="w-full resize-none rounded-xl bg-white px-3 py-2 text-xs leading-relaxed text-black/60 ring-1 ring-black/10 transition-all placeholder:text-black/30 hover:ring-black/30 focus:ring-black/30 focus:outline-hidden"
                />
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={handleSubmitEdit}
                    className="flex-1 rounded-xl bg-black/80 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-black"
                  >
                    Generate
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="rounded-xl px-3 py-2 text-xs font-medium text-black/50 ring-1 ring-black/10 transition-colors hover:bg-black/5"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Action buttons (pinned bottom) */}
          <div className="border-t border-black/5 p-4">
            <div className="grid grid-cols-2 gap-2">
              {/* Edit with Prompt */}
              {!isEditing && (
                <button
                  onClick={handleStartEdit}
                  className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-black/60 ring-1 ring-black/10 transition-colors hover:bg-black/5 hover:text-black/80"
                >
                  <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                  Edit
                </button>
              )}

              {/* Download */}
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-black/60 ring-1 ring-black/10 transition-colors hover:bg-black/5 hover:text-black/80 disabled:opacity-50"
              >
                {downloading ? (
                  <svg className="size-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                )}
                Download
              </button>

              {/* Copy */}
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-black/60 ring-1 ring-black/10 transition-colors hover:bg-black/5 hover:text-black/80"
              >
                {copied ? (
                  <>
                    <svg className="size-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                    </svg>
                    Copy
                  </>
                )}
              </button>

              {/* Regenerate Similar */}
              <button
                onClick={() => onRegenerateSimilar(image)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-black/60 ring-1 ring-black/10 transition-colors hover:bg-black/5 hover:text-black/80 ${
                  isEditing ? "col-span-2" : ""
                }`}
              >
                <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                </svg>
                Regenerate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
