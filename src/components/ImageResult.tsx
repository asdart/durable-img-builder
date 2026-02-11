"use client";

import { useState } from "react";

interface ImageResultProps {
  imageUrl: string;
  businessType: string;
  revisedPrompt?: string;
  onClick?: () => void;
}

export default function ImageResult({
  imageUrl,
  businessType,
  revisedPrompt,
  onClick,
}: ImageResultProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      if (imageUrl.startsWith("data:")) {
        const [header, base64Data] = imageUrl.split(",");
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
        a.download = `${businessType.toLowerCase().replace(/\s+/g, "-")}-image.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } else {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${businessType.toLowerCase().replace(/\s+/g, "-")}-image.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch {
      window.open(imageUrl, "_blank");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="group relative mb-4 w-full cursor-pointer overflow-hidden rounded-2xl bg-black/3 shadow-xs ring-1 ring-black/5 transition-shadow break-inside-avoid hover:shadow-md"
      onClick={onClick}
    >
      {/* Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={`Generated image for ${businessType}`}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/70 via-black/20 to-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {/* Top: Name + Download */}
        <div className="flex items-start justify-between p-3">
          <span className="rounded-xl bg-black/30 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {businessType}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); handleDownload(); }}
            disabled={downloading}
            className="flex size-8 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 disabled:opacity-50"
            title="Download"
          >
            {downloading ? (
              <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
          </button>
        </div>

        {/* Bottom: Prompt */}
        {revisedPrompt && (
          <div className="p-3">
            <p className="line-clamp-3 text-xs leading-relaxed text-white/90 drop-shadow">
              <span className="font-semibold">Prompt: </span>
              {revisedPrompt}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
