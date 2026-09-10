import React from "react";
import { cn } from "../lib/utils";

interface EditableBrandTextProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

/**
 * EditableBrandText
 * Renders the clean typographic wordmark 'Editable' where ONLY the circular dot on the letter 'i'
 * is in vibrant orange (#ff5500), matching the exact brand logotype specification.
 */
export const EditableBrandText: React.FC<EditableBrandTextProps> = ({
  className,
  size = "md",
}) => {
  const sizeClasses = {
    sm: "text-[18px] sm:text-[20px]",
    md: "text-[22px] sm:text-[25px]",
    lg: "text-[26px] sm:text-[30px]",
    xl: "text-[34px] sm:text-[40px]",
  };

  return (
    <span
      className={cn(
        "font-bold tracking-[-0.035em] text-neutral-950 dark:text-white font-sans select-none inline-flex items-baseline leading-none group-hover:opacity-95 transition-opacity",
        sizeClasses[size],
        className
      )}
      role="text"
      aria-label="Editable"
    >
      <span className="sr-only">Editable</span>
      <span aria-hidden="true" className="inline-flex items-baseline leading-none whitespace-nowrap">
        Ed<span className="relative inline-block leading-none">ı<span
          className="w-[0.22em] h-[0.22em] rounded-full bg-[#ff5500] absolute pointer-events-none"
          style={{
            top: "0.13em",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#ff5500",
          }}
          aria-hidden="true"
        /></span>table
      </span>
    </span>
  );
};

export default EditableBrandText;
