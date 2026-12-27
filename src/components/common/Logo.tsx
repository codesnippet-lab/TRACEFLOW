import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          className="fill-slate-900 dark:fill-[#141B2D] stroke-violet-500/40"
          strokeWidth="1.25"
        />
        <motion.path
          d="M7 22L13 10L19.5 19L25 9.5"
          stroke="url(#traceflow-grad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.25, opacity: 0.7 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <circle cx="7" cy="22" r="2.3" fill="#8B5CF6" />
        <circle cx="13" cy="10" r="2.3" fill="#22D3EE" />
        <circle cx="19.5" cy="19" r="2.3" fill="#8B5CF6" />
        <circle cx="25" cy="9.5" r="2.3" fill="#34D399" />
        <defs>
          <linearGradient id="traceflow-grad" x1="7" y1="22" x2="25" y2="9.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="0.55" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#34D399" />
          </linearGradient>
        </defs>
      </svg>
      {!compact && (
        <span className="font-display font-bold tracking-tight text-base text-[var(--text-primary)]">
          TRACEFLOW
        </span>
      )}
    </span>
  );
};
