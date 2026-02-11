"use client";

import { BusinessType } from "@/lib/business-types";

interface BusinessTypeCardProps {
  businessType: BusinessType;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function BusinessTypeCard({
  businessType,
  isSelected,
  onSelect,
}: BusinessTypeCardProps) {
  return (
    <button
      onClick={() => onSelect(businessType.id)}
      className={`group relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer ${
        isSelected
          ? "border-indigo-500 bg-indigo-50 shadow-md shadow-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-400 dark:shadow-indigo-900/20"
          : "border-zinc-200 bg-white hover:border-indigo-300 dark:border-zinc-700 dark:bg-zinc-800/50 dark:hover:border-indigo-600"
      }`}
    >
      <span className="text-3xl">{businessType.icon}</span>
      <span
        className={`text-sm font-semibold text-center leading-tight ${
          isSelected
            ? "text-indigo-700 dark:text-indigo-300"
            : "text-zinc-700 dark:text-zinc-300"
        }`}
      >
        {businessType.name}
      </span>
      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center leading-snug">
        {businessType.category}
      </span>
      {isSelected && (
        <div className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-white">
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
}
