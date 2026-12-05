import React from "react";

const Logo = ({
  className = "",
  markClassName = "h-10 w-10",
  wordmarkClassName = "text-2xl font-bold tracking-tighter text-accent",
  showWordmark = true,
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className={markClassName}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="64" height="64" rx="15" fill="#d97745" />
        <path
          d="M43.8 19.4A16 16 0 1 0 43.8 44.6"
          fill="none"
          stroke="#faf9f7"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="49.5" cy="32" r="3.4" fill="#2c2926" />
      </svg>
      {showWordmark && (
        <span className={wordmarkClassName}>
          CraftConnect<span className="text-accent">.</span>
        </span>
      )}
    </span>
  );
};

export default Logo;
