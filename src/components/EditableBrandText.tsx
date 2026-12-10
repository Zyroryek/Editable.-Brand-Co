import React from "react";

interface EditableBrandTextProps {
  className?: string;
}

/**
 * Editable Creative Studio Wordmark
 * Clean architectural sans-serif with signature refined accent dot over the dotless ı.
 */
export const EditableBrandText: React.FC<EditableBrandTextProps> = ({
  className = "text-2xl",
}) => {
  return (
    <span
      className={`font-display font-semibold tracking-[-0.035em] leading-none inline-flex items-baseline select-none whitespace-nowrap shrink-0 text-ink ${className}`}
    >
      Ed
      <span className="relative inline-block">
        ı
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[0.06em] w-[0.17em] h-[0.17em] rounded-full bg-[#0071e3] dark:bg-[#2997ff] pointer-events-none"
        />
      </span>
      table
    </span>
  );
};

export default EditableBrandText;
