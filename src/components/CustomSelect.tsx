"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// ── Types ──────────────────────────────────────────────────────────
export type SelectOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type SelectOptionGroup = {
  group: string;
  options: SelectOption[];
};

type OptionItem = SelectOption | SelectOptionGroup;

function isGroup(item: OptionItem): item is SelectOptionGroup {
  return "group" in item;
}

// ── Props ──────────────────────────────────────────────────────────
interface CustomSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: OptionItem[];
  placeholder?: string;
}

// ── Component ──────────────────────────────────────────────────────
export default function CustomSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Select...",
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Flatten all options for keyboard navigation
  const flatOptions = options.flatMap((item) =>
    isGroup(item) ? item.options : [item]
  );

  // Find currently selected label
  const selectedLabel = flatOptions.find((o) => o.value === value)?.label ?? null;
  const isPlaceholder = !selectedLabel;

  // ── Close on click outside ──
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // ── Keyboard handling ──
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (!isOpen) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsOpen(true);
        }
        return;
      }

      const enabledOptions = flatOptions.filter((o) => !o.disabled);
      const currentIdx = enabledOptions.findIndex((o) => o.value === value);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = currentIdx < enabledOptions.length - 1 ? currentIdx + 1 : 0;
        onChange(enabledOptions[nextIdx].value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = currentIdx > 0 ? currentIdx - 1 : enabledOptions.length - 1;
        onChange(enabledOptions[prevIdx].value);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    },
    [isOpen, flatOptions, value, onChange]
  );

  // ── Scroll selected item into view when opening ──
  useEffect(() => {
    if (isOpen && listRef.current && value) {
      const selectedEl = listRef.current.querySelector(
        `[data-value="${value}"]`
      );
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [isOpen, value]);

  // ── Select handler ──
  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  // ── Render an individual item ──
  const renderItem = (option: SelectOption) => {
    const isSelected = value === option.value;
    return (
      <button
        key={option.value}
        type="button"
        role="option"
        aria-selected={isSelected}
        data-value={option.value}
        disabled={option.disabled}
        onClick={() => !option.disabled && handleSelect(option.value)}
        title={option.description}
        className={`group/item outline-hidden relative flex w-full cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${
          isSelected
            ? "bg-black/5 text-black/80"
            : "text-black/55 hover:bg-black/5 hover:text-black/80"
        }`}
      >
        <span className="line-clamp-1 text-left">{option.label}</span>
        {isSelected && (
          <svg
            className="size-4 shrink-0 text-black/80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>
    );
  };

  return (
    <div className="px-5 py-2">
      <label className="mb-1.5 block text-xs font-medium text-black/80">
        {label}
      </label>

      {/* Container for positioning */}
      <div className="relative" ref={containerRef} onKeyDown={handleKeyDown}>
        {/* ── Trigger ── */}
        <button
          ref={triggerRef}
          type="button"
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          onClick={() => setIsOpen((prev) => !prev)}
          data-state={isOpen ? "open" : "closed"}
          data-placeholder={isPlaceholder ? "" : undefined}
          className="focus:outline-hidden inline-flex w-full items-center justify-between rounded-xl px-3 py-1 text-sm font-medium text-black/55 ring-1 ring-black/10 transition-[color,background-color,ring-color,box-shadow] hover:not-disabled:ring-black/30 data-[state=open]:ring-black/30 data-placeholder:text-black/30"
        >
          <span className="line-clamp-1 text-left">
            {selectedLabel || placeholder}
          </span>
          <svg
            className={`size-4 shrink-0 text-black/30 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* ── Dropdown Content ── */}
        {isOpen && (
          <div
            ref={listRef}
            role="listbox"
            className="absolute left-0 top-full z-50 mt-1 max-h-72 w-full overflow-y-auto rounded-2xl border border-black/10 bg-white p-1 shadow-md animate-dropdown-in"
          >
            {options.map((item, idx) => {
              if (isGroup(item)) {
                return (
                  <div key={item.group} role="group" aria-label={item.group}>
                    {/* Group label */}
                    <div
                      className={`px-2 py-1.5 text-xs font-semibold text-black/30 ${
                        idx > 0 ? "mt-1" : ""
                      }`}
                    >
                      {item.group}
                    </div>
                    {item.options.map(renderItem)}
                  </div>
                );
              }
              return renderItem(item);
            })}
          </div>
        )}
      </div>
    </div>
  );
}
