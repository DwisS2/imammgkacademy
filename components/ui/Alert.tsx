"use client";

import React, { useState, useEffect } from "react";

export type AlertVariant = "neutral" | "info" | "success" | "warning" | "error";
export type AlertStyleType = "flat" | "bordered" | "accent-left" | "glass";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  styleType?: AlertStyleType;
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  showIcon?: boolean;
  onClose?: () => void;
  action?: React.ReactNode;
  animateIn?: boolean;
}

export default function Alert({
  variant = "neutral",
  styleType = "flat",
  title,
  description,
  icon,
  showIcon = true,
  onClose,
  action,
  className = "",
  animateIn = true,
  children,
  ...props
}: AlertProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isRendered, setIsRendered] = useState(true);

  // Sync state if controlled externally
  useEffect(() => {
    setIsVisible(true);
    setIsRendered(true);
  }, [variant, title, description]);

  const handleClose = () => {
    setIsVisible(false);
    // Wait for the exit animation to complete before removing from DOM
    const timer = setTimeout(() => {
      setIsRendered(false);
      if (onClose) onClose();
    }, 200);
    return () => clearTimeout(timer);
  };

  if (!isRendered) return null;

  // Icon mappings
  const defaultIcons: Record<AlertVariant, React.ReactNode> = {
    neutral: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    info: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" strokeLinecap="round" />
        <path d="M12 8h.01" strokeLinecap="round" strokeWidth={2.5} />
      </svg>
    ),
    success: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
    warning: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    error: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" d="M15 9l-6 6m0-6l6 6" />
      </svg>
    ),
  };

  // Base styling configurations
  const variantStyles: Record<AlertVariant, {
    flatBg: string;
    borderBg: string;
    glassBg: string;
    borderCol: string;
    accentCol: string;
    textCol: string;
    titleCol: string;
    iconCol: string;
    iconBg: string;
    closeHover: string;
  }> = {
    neutral: {
      flatBg: "bg-[#fffaf5]",
      borderBg: "bg-[#fffaf5]",
      glassBg: "bg-[#fffaf5]/70 backdrop-blur-md",
      borderCol: "border-orange-100/60",
      accentCol: "bg-orange-500",
      textCol: "text-slate-600",
      titleCol: "text-slate-900",
      iconCol: "text-orange-600",
      iconBg: "bg-orange-100/50",
      closeHover: "hover:bg-orange-100/40 hover:text-orange-700",
    },
    info: {
      flatBg: "bg-[#f0f6ff]",
      borderBg: "bg-[#f0f6ff]",
      glassBg: "bg-sky-50/70 backdrop-blur-md",
      borderCol: "border-sky-100/70",
      accentCol: "bg-sky-500",
      textCol: "text-slate-600",
      titleCol: "text-slate-900",
      iconCol: "text-sky-600",
      iconBg: "bg-sky-100/50",
      closeHover: "hover:bg-sky-100/40 hover:text-sky-700",
    },
    success: {
      flatBg: "bg-[#f1faf5]",
      borderBg: "bg-[#f1faf5]",
      glassBg: "bg-emerald-50/70 backdrop-blur-md",
      borderCol: "border-emerald-100/70",
      accentCol: "bg-emerald-500",
      textCol: "text-slate-600",
      titleCol: "text-slate-900",
      iconCol: "text-emerald-600",
      iconBg: "bg-emerald-100/50",
      closeHover: "hover:bg-emerald-100/40 hover:text-emerald-700",
    },
    warning: {
      flatBg: "bg-[#fffbf0]",
      borderBg: "bg-[#fffbf0]",
      glassBg: "bg-amber-50/70 backdrop-blur-md",
      borderCol: "border-amber-100/70",
      accentCol: "bg-amber-500",
      textCol: "text-slate-600",
      titleCol: "text-slate-900",
      iconCol: "text-amber-600",
      iconBg: "bg-amber-100/50",
      closeHover: "hover:bg-amber-100/40 hover:text-amber-700",
    },
    error: {
      flatBg: "bg-[#fef2f2]",
      borderBg: "bg-[#fef2f2]",
      glassBg: "bg-rose-50/70 backdrop-blur-md",
      borderCol: "border-rose-100/70",
      accentCol: "bg-rose-500",
      textCol: "text-slate-600",
      titleCol: "text-slate-900",
      iconCol: "text-rose-600",
      iconBg: "bg-rose-100/50",
      closeHover: "hover:bg-rose-100/40 hover:text-rose-700",
    },
  };

  const style = variantStyles[variant];

  // Resolve layout wrapper styling classes
  let containerClasses = "relative flex w-full gap-3.5 p-4.5 rounded-2xl transition-all duration-300 ";

  if (styleType === "flat") {
    containerClasses += style.flatBg;
  } else if (styleType === "bordered") {
    containerClasses += `${style.borderBg} border ${style.borderCol}`;
  } else if (styleType === "accent-left") {
    containerClasses += `${style.flatBg} overflow-hidden pl-5`;
  } else if (styleType === "glass") {
    containerClasses += `${style.glassBg} border ${style.borderCol} shadow-sm`;
  }

  // Handle CSS class transitions
  const animationClass = animateIn
    ? isVisible
      ? "animate-alert-in"
      : "opacity-0 translate-y-1 scale-95 transition-all duration-200"
    : "";

  return (
    <div
      role="alert"
      className={`${containerClasses} ${animationClass} ${className}`}
      {...props}
    >
      {/* Accent strip for accent-left style */}
      {styleType === "accent-left" && (
        <span className={`absolute left-0 top-0 bottom-0 w-[4.5px] ${style.accentCol}`} />
      )}

      {/* Styled Icon wrapper */}
      {showIcon && (
        <div className="flex-shrink-0">
          <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${style.iconBg} ${style.iconCol}`}>
            {icon || defaultIcons[variant]}
          </div>
        </div>
      )}

      {/* Alert Content area */}
      <div className="flex-1 min-w-0 pt-0.5">
        {title && (
          <h5 className={`text-sm font-extrabold tracking-tight leading-none ${style.titleCol}`}>
            {title}
          </h5>
        )}
        {(description || children) && (
          <div className={`text-[13px] font-medium leading-relaxed ${title ? "mt-1.5" : ""} ${style.textCol}`}>
            {description || children}
          </div>
        )}

        {/* Action button rendering (below content) */}
        {action && (
          <div className="mt-3 flex items-center gap-3">
            {action}
          </div>
        )}
      </div>

      {/* Close button */}
      {onClose && (
        <div className="flex-shrink-0 pl-1">
          <button
            type="button"
            onClick={handleClose}
            className={`flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-500 ${style.closeHover}`}
            aria-label="Dismiss alert"
          >
            <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
